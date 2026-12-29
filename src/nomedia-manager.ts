import {
  followRename,
  normalizeVaultFolderPath,
  parentFolder,
  parseManagedNomediaPath,
  toNomediaPath
} from "./path-policy";

export interface AdapterStat {
  type: "file" | "folder";
}

export interface NomediaAdapter {
  exists(path: string, sensitive?: boolean): Promise<boolean>;
  stat(path: string): Promise<AdapterStat | null>;
  write(path: string, data: string): Promise<void>;
  remove(path: string): Promise<void>;
}

export interface ManagedPathsStore {
  getManagedPaths(): readonly string[];
  saveManagedPaths(paths: string[]): void | Promise<void>;
}

export interface OperationIssue {
  path: string;
  message: string;
}

export interface ApplyResult {
  created: string[];
  existing: string[];
  missingFolders: string[];
  errors: OperationIssue[];
}

export interface RemoveResult {
  removed: string[];
  missing: string[];
  invalid: string[];
  errors: OperationIssue[];
}

export interface ReconcileResult {
  applied: ApplyResult;
  removed: RemoveResult;
  /** Outdated tracked files kept because the new folders are not all protected. */
  held: string[];
}

/** Folders grouped by what their .nomedia file means for the current settings. */
export interface ProtectionStatus {
  /** Selected, with a tracked file. */
  protected: string[];
  /** Selected, but the folder has no file yet. */
  unprotected: string[];
  /** Selected, but the folder does not exist. */
  missing: string[];
  /** Selected, with a file that something else created. */
  untracked: string[];
  /** Not selected, with a tracked file. */
  outdated: string[];
  /** Not selected, but an untracked file here also hides selected folders. */
  untrackedOutside: string[];
}

export class NomediaManager {
  private operation: Promise<void> = Promise.resolve();

  constructor(
    private readonly adapter: NomediaAdapter,
    private readonly store: ManagedPathsStore
  ) {}

  applyToFolders(folderPaths: readonly string[]): Promise<ApplyResult> {
    return this.enqueue(() => this.applyInternal(folderPaths));
  }

  removeManaged(): Promise<RemoveResult> {
    return this.enqueue(() => this.removeInternal(() => true));
  }

  /**
   * Protects the given folders, then removes tracked files that belong to no
   * given folder. Outdated files are held until every given folder is
   * protected, so a failed or mistyped folder never exposes the previous scope.
   * Files in released folders are removed regardless.
   */
  reconcileFolders(
    folderPaths: readonly string[],
    releasedFolders: readonly string[] = []
  ): Promise<ReconcileResult> {
    return this.enqueue(async () => {
      const applied = await this.applyInternal(folderPaths);
      const allProtected =
        folderPaths.length > 0 &&
        applied.missingFolders.length === 0 &&
        applied.errors.length === 0;
      const wanted = nomediaPathKeys(folderPaths);
      const released = nomediaPathKeys(releasedFolders);
      const held: string[] = [];

      const removed = await this.removeInternal((path) => {
        const key = pathKey(path);
        if (wanted.has(key)) {
          return false;
        }
        if (allProtected || released.has(key)) {
          return true;
        }
        held.push(path);
        return false;
      });

      return { applied, removed, held };
    });
  }

  /** Tracks files that something else created, so that they can be cleaned up. */
  takeOver(folderPaths: readonly string[]): Promise<void> {
    return this.enqueue(async () => {
      const paths = new Set(this.store.getManagedPaths());
      for (const folder of folderPaths) {
        const path = toNomediaPath(folder);
        if (await this.adapter.exists(path, true)) {
          paths.add(path);
        }
      }
      await this.store.saveManagedPaths([...paths]);
    });
  }

  /** Follows files that moved together with a renamed folder. */
  followFolderRename(from: string, to: string): Promise<void> {
    return this.enqueue(async () => {
      const paths = this.store.getManagedPaths();
      const renamed = paths.map((path) => followRename(path, from, to));
      if (renamed.some((path, index) => path !== paths[index])) {
        await this.store.saveManagedPaths([...new Set(renamed)]);
      }
    });
  }

  /** Reads the status of the selected folders. Changes nothing. */
  inspect(folderPaths: readonly string[]): Promise<ProtectionStatus> {
    return this.enqueue(async () => {
      const status: ProtectionStatus = {
        protected: [],
        unprotected: [],
        missing: [],
        untracked: [],
        outdated: [],
        untrackedOutside: []
      };
      const tracked = new Map<string, string>();
      for (const configuredPath of this.store.getManagedPaths()) {
        const path = parseManagedNomediaPath(configuredPath);
        if (path !== null) {
          tracked.set(pathKey(path), path);
        }
      }

      const selected = new Set(
        folderPaths.map((folder) => pathKey(toNomediaPath(folder)))
      );
      const others = new Map(tracked);
      for (const folder of folderPaths) {
        for (let parent = folder; parent !== ""; ) {
          parent = parentFolder(parent);
          const path = toNomediaPath(parent);
          others.set(pathKey(path), path);
        }
      }
      others.set(".nomedia", ".nomedia");

      const hasFile = async (path: string) => this.adapter.exists(path, true);
      const states = await Promise.all([
        ...folderPaths.map(async (folder) => {
          const path = toNomediaPath(folder);
          if (await hasFile(path)) {
            return [
              tracked.has(pathKey(path)) ? "protected" : "untracked",
              folder
            ] as const;
          }
          const exists =
            folder === "" ||
            (await this.adapter.stat(folder))?.type === "folder";
          return [exists ? "unprotected" : "missing", folder] as const;
        }),
        ...[...others]
          .filter(([key]) => !selected.has(key))
          .map(async ([key, path]) =>
            (await hasFile(path))
              ? ([
                  tracked.has(key) ? "outdated" : "untrackedOutside",
                  parentFolder(path)
                ] as const)
              : null
          )
      ]);

      for (const state of states) {
        if (state !== null) {
          status[state[0]].push(state[1]);
        }
      }
      return status;
    });
  }

  private enqueue<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.operation.then(operation, operation);
    this.operation = result.then(
      () => undefined,
      () => undefined
    );
    return result;
  }

  private async applyInternal(
    folderPaths: readonly string[]
  ): Promise<ApplyResult> {
    const result: ApplyResult = {
      created: [],
      existing: [],
      missingFolders: [],
      errors: []
    };
    const folders = new Set<string>();

    for (const input of folderPaths) {
      const validation = normalizeVaultFolderPath(input, { allowRoot: true });
      if (!validation.ok) {
        result.errors.push({ path: input, message: validation.reason });
      } else {
        folders.add(validation.path);
      }
    }

    const newlyCreated: string[] = [];
    for (const folder of folders) {
      if (folder !== "" && !(await this.isFolder(folder, result))) {
        continue;
      }

      const nomediaPath = toNomediaPath(folder);
      try {
        if (await this.adapter.exists(nomediaPath, true)) {
          result.existing.push(nomediaPath);
          continue;
        }

        await this.adapter.write(nomediaPath, "");
        newlyCreated.push(nomediaPath);
      } catch (error) {
        result.errors.push({
          path: nomediaPath,
          message: `Could not create .nomedia: ${errorMessage(error)}`
        });
      }
    }

    if (newlyCreated.length === 0) {
      return result;
    }

    const managedPaths = new Set(this.store.getManagedPaths());
    for (const path of newlyCreated) {
      managedPaths.add(path);
    }

    try {
      await this.store.saveManagedPaths([...managedPaths]);
      result.created.push(...newlyCreated);
    } catch (error) {
      await this.rollbackCreatedFiles(newlyCreated, result);
      result.errors.push({
        path: "managedNomediaPaths",
        message: `Could not save managed path tracking: ${errorMessage(error)}`
      });
    }

    return result;
  }

  private async isFolder(folder: string, result: ApplyResult): Promise<boolean> {
    try {
      const stat = await this.adapter.stat(folder);
      if (stat?.type === "folder") {
        return true;
      }
      result.missingFolders.push(folder);
    } catch (error) {
      result.errors.push({
        path: folder,
        message: `Could not inspect folder: ${errorMessage(error)}`
      });
    }
    return false;
  }

  private async rollbackCreatedFiles(
    paths: readonly string[],
    result: ApplyResult
  ): Promise<void> {
    for (const path of paths) {
      try {
        await this.adapter.remove(path);
      } catch (error) {
        result.errors.push({
          path,
          message: `Tracking failed and rollback could not remove the file: ${errorMessage(error)}`
        });
      }
    }
  }

  private async removeInternal(
    shouldRemove: (path: string) => boolean
  ): Promise<RemoveResult> {
    const result: RemoveResult = {
      removed: [],
      missing: [],
      invalid: [],
      errors: []
    };
    const retained = new Set<string>();
    const processed = new Set<string>();

    for (const configuredPath of this.store.getManagedPaths()) {
      const path = parseManagedNomediaPath(configuredPath);
      if (path === null) {
        result.invalid.push(configuredPath);
        continue;
      }
      if (processed.has(path)) {
        continue;
      }
      processed.add(path);

      if (!shouldRemove(path)) {
        retained.add(path);
        continue;
      }

      try {
        if (!(await this.adapter.exists(path, true))) {
          result.missing.push(path);
          continue;
        }
        await this.adapter.remove(path);
        result.removed.push(path);
      } catch (error) {
        retained.add(path);
        result.errors.push({
          path,
          message: `Could not remove managed .nomedia: ${errorMessage(error)}`
        });
      }
    }

    try {
      await this.store.saveManagedPaths([...retained]);
    } catch (error) {
      result.errors.push({
        path: "managedNomediaPaths",
        message: `Could not update managed path tracking: ${errorMessage(error)}`
      });
    }

    return result;
  }
}

function nomediaPathKeys(folderPaths: readonly string[]): Set<string> {
  const keys = new Set<string>();
  for (const input of folderPaths) {
    const validation = normalizeVaultFolderPath(input, { allowRoot: true });
    if (validation.ok) {
      keys.add(pathKey(toNomediaPath(validation.path)));
    }
  }
  return keys;
}

// Android shared storage ignores letter case, so "Assets" and "assets" can be
// the same folder. Treating them as equal avoids deleting a file still in use.
function pathKey(path: string): string {
  return path.toLowerCase();
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
