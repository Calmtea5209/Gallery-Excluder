import { Notice } from "obsidian";

import { messages } from "./i18n";
import type {
  ApplyResult,
  OperationIssue,
  ReconcileResult,
  RemoveResult
} from "./nomedia-manager";

const LONG_NOTICE = 8000;

/**
 * Reports new files. Problems reach the user only when `detailed` is set, for
 * example after a manual check, because background runs repeat often.
 */
export function reportApply(result: ApplyResult, detailed: boolean): void {
  logIssues(result.errors);

  if (result.created.length > 0) {
    new Notice(messages().created(result.created.length));
  } else if (!detailed) {
    return;
  } else if (result.errors.length > 0) {
    new Notice(messages().applyFailed, LONG_NOTICE);
  } else if (result.missingFolders.length > 0) {
    const folders = messages().folderList(result.missingFolders);
    new Notice(messages().applyMissing(folders), LONG_NOTICE);
  } else {
    new Notice(messages().alreadyProtected);
  }
}

export function reportCleanup({
  applied,
  removed,
  held
}: ReconcileResult): void {
  logIssues(removed.errors);

  if (removed.errors.length > 0) {
    new Notice(messages().cleanupFailed, LONG_NOTICE);
  } else if (removed.removed.length > 0) {
    new Notice(messages().cleanedUp(removed.removed.length));
  }

  if (held.length === 0) {
    return;
  }
  if (applied.missingFolders.length > 0) {
    const folders = messages().folderList(applied.missingFolders);
    new Notice(messages().keptMissing(folders), LONG_NOTICE);
  } else if (applied.errors.length > 0) {
    new Notice(messages().keptFailed, LONG_NOTICE);
  } else {
    new Notice(messages().keptEmpty, LONG_NOTICE);
  }
}

export function reportDisabled(result: RemoveResult): void {
  logIssues(result.errors);

  if (result.errors.length > 0) {
    new Notice(messages().disabledWithErrors, LONG_NOTICE);
  } else if (result.removed.length > 0) {
    new Notice(messages().disabledRemoved(result.removed.length));
  } else {
    new Notice(messages().disabled);
  }
}

function logIssues(issues: readonly OperationIssue[]): void {
  for (const issue of issues) {
    console.error(`Gallery Excluder: ${issue.path}: ${issue.message}`);
  }
}
