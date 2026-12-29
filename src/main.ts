import {
  type Menu,
  Notice,
  Platform,
  Plugin,
  type TAbstractFile,
  TFolder
} from "obsidian";

import {
  readAttachmentFolderPath,
  type AttachmentFolderResolution
} from "./attachment-folder";
import { messages } from "./i18n";
import { isMediaFile } from "./media-folders";
import {
  NomediaManager,
  type ManagedPathsStore,
  type ProtectionStatus
} from "./nomedia-manager";
import { reportApply, reportCleanup, reportDisabled } from "./notices";
import {
  followRename,
  isInsideFolder,
  parentFolder,
  toNomediaPath
} from "./path-policy";
import { disableProtectionAndRemoveManaged } from "./protection-removal";
import { cloneSettings, coerceSettings, stringArray } from "./settings-data";
import { GalleryExcluderSettingTab } from "./settings-tab";
import { resolveTargetFolders, type TargetResolution } from "./target-resolver";
import { type GalleryExcluderSettings, ProtectionMode } from "./types";

type ProtectionOrigin = "background" | "manual" | "settings-change";

const MANAGED_PATHS_KEY = "gallery-excluder-managed-paths";

export default class GalleryExcluderPlugin
  extends Plugin
  implements ManagedPathsStore
{
  settings!: GalleryExcluderSettings;

  private manager!: NomediaManager;
  private settingsTab!: GalleryExcluderSettingTab;
  private managedPaths: string[] = [];
  private saveQueue: Promise<void> = Promise.resolve();

  async onload(): Promise<void> {
    await this.loadSettings();
    this.managedPaths = this.loadManagedPaths();
    this.manager = new NomediaManager(this.app.vault.adapter, this);

    this.settingsTab = new GalleryExcluderSettingTab(this.app, this);
    this.addSettingTab(this.settingsTab);
    this.addCommands();
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (file instanceof TFolder) {
          this.addFolderMenuItem(menu, file.path);
        }
      })
    );

    // Obsidian emits "create" for every existing file while the vault loads,
    // so these events matter only after the layout is ready.
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(
        this.app.vault.on("create", (file) => {
          void this.protectNewLocation(file);
        })
      );
      this.registerEvent(
        this.app.vault.on("rename", (file, oldPath) => {
          void this.handleRename(file, oldPath);
        })
      );
      void this.runProtection("background");
    });
  }

  /** Obsidian calls this when a sync tool replaces data.json. */
  async onExternalSettingsChange(): Promise<void> {
    await this.saveQueue;
    try {
      this.settings = coerceSettings(await this.loadData());
    } catch (error) {
      // A sync tool may still be writing the file. Keep the working settings.
      console.error("Gallery Excluder could not reload its settings.", error);
      return;
    }
    this.settingsTab.update();
    await this.runProtection("background");
  }

  getManagedPaths(): readonly string[] {
    return this.managedPaths;
  }

  /**
   * Stores the record on this device only. In data.json, a sync tool could
   * replace it with the record of a device that has different files.
   */
  saveManagedPaths(paths: string[]): void {
    this.app.saveLocalStorage(MANAGED_PATHS_KEY, paths);
    this.managedPaths = [...paths];
  }

  async saveSettings(): Promise<void> {
    const snapshot = cloneSettings(this.settings);
    const operation = this.saveQueue.then(() => this.saveData(snapshot));
    this.saveQueue = operation.then(
      () => undefined,
      () => undefined
    );
    return operation;
  }

  getAttachmentFolderResolution(): AttachmentFolderResolution {
    return readAttachmentFolderPath(this.app.vault);
  }

  async applyProtectionNow(): Promise<void> {
    await this.runProtection("manual");
  }

  async applyAfterSettingsChange(
    releasedFolders: readonly string[] = []
  ): Promise<void> {
    await this.runProtection("settings-change", releasedFolders);
  }

  async addCustomFolder(folder: string): Promise<void> {
    if (this.settings.customFolders.includes(folder)) {
      return;
    }
    this.settings.customFolders.push(folder);
    await this.saveSettings();
    await this.applyAfterSettingsChange();
  }

  async removeCustomFolder(folder: string): Promise<void> {
    this.settings.customFolders = this.settings.customFolders.filter(
      (configured) => configured !== folder
    );
    await this.saveSettings();
    await this.applyAfterSettingsChange([folder]);
    if (this.canProtect() && (await this.hasUntrackedFile(folder))) {
      new Notice(messages().stillHidden(folder), 8000);
    }
  }

  getProtectionStatus(): Promise<ProtectionStatus> {
    return this.manager.inspect(this.resolveCurrentTargets().folders);
  }

  /**
   * Manages files that something else created. Applying the settings afterwards
   * removes the ones outside the selected folders, with the usual safeguards.
   */
  async takeOver(folders: readonly string[]): Promise<void> {
    await this.manager.takeOver(folders);
    await this.applyAfterSettingsChange();
  }

  async disableProtectionAndRemovePluginCreatedNomedia(): Promise<void> {
    if (!Platform.isAndroidApp) {
      new Notice(messages().androidOnly);
      return;
    }

    try {
      const result = await disableProtectionAndRemoveManaged({
        isProtectionEnabled: () => this.settings.enableProtection,
        setProtectionEnabled: (value) => {
          this.settings.enableProtection = value;
        },
        saveSettings: () => this.saveSettings(),
        removeManaged: () => this.manager.removeManaged()
      });
      reportDisabled(result);
    } catch (error) {
      console.error(
        "Gallery Excluder could not disable protection and remove its managed files.",
        error
      );
      new Notice(messages().disableFailed, 8000);
    }
  }

  private async loadSettings(): Promise<void> {
    try {
      const data: unknown = await this.loadData();
      this.settings = coerceSettings(data);
    } catch (error) {
      console.error("Gallery Excluder could not load its settings.", error);
      this.settings = coerceSettings(null);
    }
  }

  private loadManagedPaths(): string[] {
    const stored: unknown = this.app.loadLocalStorage(MANAGED_PATHS_KEY);
    return Array.isArray(stored)
      ? stringArray(stored)
      : [...this.settings.managedNomediaPaths];
  }

  private addCommands(): void {
    this.addCommand({
      id: "apply-protection",
      name: messages().commandApply,
      checkCallback: (checking) => {
        if (!this.canProtect()) {
          return false;
        }
        if (!checking) {
          void this.applyProtectionNow();
        }
        return true;
      }
    });
    this.addCommand({
      id: "toggle-current-folder",
      name: messages().commandToggleFolder,
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        const folder = file === null ? "" : parentFolder(file.path);
        if (!this.canToggleFolder(folder)) {
          return false;
        }
        if (!checking) {
          void this.toggleCustomFolder(folder);
        }
        return true;
      }
    });
  }

  private addFolderMenuItem(menu: Menu, folder: string): void {
    if (!this.canToggleFolder(folder)) {
      return;
    }
    const selected = this.settings.customFolders.includes(folder);
    menu.addItem((item) =>
      item
        .setTitle(selected ? messages().showFolder : messages().hideFolder)
        .setIcon(selected ? "eye" : "eye-off")
        .onClick(() => void this.toggleCustomFolder(folder))
    );
  }

  /** Other modes choose the folders themselves, so only custom folders toggle. */
  private canToggleFolder(folder: string): boolean {
    const { customFolders, enableProtection, protectionMode } = this.settings;
    return (
      enableProtection &&
      protectionMode === ProtectionMode.CustomFolders &&
      folder !== "" &&
      folder !== "/" &&
      (customFolders.includes(folder) ||
        !customFolders.some((configured) => isInsideFolder(folder, configured)))
    );
  }

  private async toggleCustomFolder(folder: string): Promise<void> {
    const wasSelected = this.settings.customFolders.includes(folder);
    if (wasSelected) {
      await this.removeCustomFolder(folder);
    } else {
      await this.addCustomFolder(folder);
    }

    if (!Platform.isAndroidApp) {
      new Notice(
        wasSelected
          ? messages().shownElsewhere(folder)
          : messages().hiddenElsewhere(folder)
      );
    }
  }

  private async hasUntrackedFile(folder: string): Promise<boolean> {
    const path = toNomediaPath(folder);
    return (
      !this.managedPaths.includes(path) &&
      (await this.app.vault.adapter.exists(path, true))
    );
  }

  private canProtect(): boolean {
    return Platform.isAndroidApp && this.settings.enableProtection;
  }

  private resolveCurrentTargets(): TargetResolution {
    return resolveTargetFolders(
      this.settings,
      this.getAttachmentFolderResolution(),
      () => this.app.vault.getFiles().map((file) => file.path)
    );
  }

  private async runProtection(
    origin: ProtectionOrigin,
    releasedFolders: readonly string[] = []
  ): Promise<void> {
    if (!this.canProtect()) {
      if (Platform.isAndroidApp && origin === "manual") {
        new Notice(messages().enableFirst);
      }
      return;
    }

    const targets = this.resolveCurrentTargets();
    for (const issue of targets.issues) {
      console.warn(`Gallery Excluder: ${issue}`);
    }
    if (targets.folders.length === 0 && targets.issues[0]) {
      new Notice(targets.issues[0], 8000);
    }

    // Cleanup waits for an explicit action. In the background the targets may
    // differ only because the attachment folder setting changed or a sync tool
    // replaced the settings, and removing a file then would silently expose
    // the images still stored there.
    if (origin === "background") {
      reportApply(await this.manager.applyToFolders(targets.folders), false);
      return;
    }

    const result = await this.manager.reconcileFolders(
      targets.folders,
      releasedFolders
    );
    if (targets.folders.length > 0) {
      // The notice about held files already covers what a manual check reports.
      reportApply(
        result.applied,
        origin === "manual" && result.held.length === 0
      );
    }
    reportCleanup(result);
  }

  private async protectNewLocation(file: TAbstractFile): Promise<void> {
    if (!this.canProtect()) {
      return;
    }

    let folder: string;
    if (this.settings.protectionMode === ProtectionMode.MediaFolders) {
      folder = parentFolder(file.path);
      if (
        file instanceof TFolder ||
        !isMediaFile(file.path) ||
        this.isCoveredByManagedFile(folder)
      ) {
        return;
      }
    } else {
      folder = file.path;
      if (
        !(file instanceof TFolder) ||
        !this.resolveCurrentTargets().folders.includes(folder)
      ) {
        return;
      }
    }

    reportApply(await this.manager.applyToFolders([folder]), false);
  }

  private isCoveredByManagedFile(folder: string): boolean {
    return this.managedPaths.some((path) =>
      isInsideFolder(folder, parentFolder(path))
    );
  }

  private async handleRename(
    file: TAbstractFile,
    oldPath: string
  ): Promise<void> {
    if (!(file instanceof TFolder)) {
      await this.protectNewLocation(file);
      return;
    }

    await this.manager.followFolderRename(oldPath, file.path);

    const { customFolders, attachmentFallbackFolder } = this.settings;
    const renamedFolders = customFolders.map((folder) =>
      followRename(folder, oldPath, file.path)
    );
    const renamedFallback = followRename(
      attachmentFallbackFolder,
      oldPath,
      file.path
    );
    if (
      renamedFallback !== attachmentFallbackFolder ||
      renamedFolders.some((folder, index) => folder !== customFolders[index])
    ) {
      this.settings.customFolders = [...new Set(renamedFolders)];
      this.settings.attachmentFallbackFolder = renamedFallback;
      await this.saveSettings();
    }

    // A selected folder may have moved out of the folder that covered it.
    if (this.canProtect()) {
      const { folders } = this.resolveCurrentTargets();
      reportApply(await this.manager.applyToFolders(folders), false);
    }
  }
}
