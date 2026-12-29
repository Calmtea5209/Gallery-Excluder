import { joinFolders } from "./join-folders";

export const en = {
  pathNull: "Paths cannot contain a null character.",
  pathAbsolute: "Absolute paths are not allowed.",
  pathTraversal: "Parent path traversal is not allowed.",
  pathEmpty: "Enter a folder inside the vault.",

  attachmentUnavailable: "Obsidian did not provide an attachment folder setting.",
  attachmentDynamic: "The attachment folder is relative to the current note.",
  onlyFolder: (reason: string, folder: string) =>
    `${reason} Only "${folder}" is protected.`,
  needsMediaFolders: (reason: string) =>
    `${reason} Gallery Excluder cannot protect it in this mode. Protect all folders with images or videos instead.`,
  ignoredFolder: (folder: string, reason: string) =>
    `Ignored custom folder "${folder}": ${reason}`,

  vaultRoot: "Vault root",
  folderList: (folders: readonly string[]) =>
    joinFolders(folders, ", ", (count) => `, and ${count} more`),

  created: (count: number) =>
    `Gallery Excluder created ${count === 1 ? "a .nomedia file" : `${count} .nomedia files`} to prevent Android gallery apps from indexing images in this vault.`,
  applyFailed:
    "Gallery Excluder could not apply protection to one or more locations. Check the developer console for details.",
  applyMissing: (folders: string) =>
    `Gallery Excluder could not find: ${folders}. Create the folder, then apply again.`,
  alreadyProtected: "Gallery Excluder protection is already in place.",
  enableFirst: "Enable Gallery Excluder automatic protection before applying it.",
  cleanupFailed:
    "Gallery Excluder could not finish removing outdated .nomedia files. Check the developer console for details.",
  cleanedUp: (count: number) =>
    `Gallery Excluder removed ${count} outdated .nomedia file${count === 1 ? "" : "s"}.`,
  keptMissing: (folders: string) =>
    `Gallery Excluder kept the previous protection because it could not find: ${folders}. Create the folder, then apply protection again.`,
  keptFailed:
    "Gallery Excluder kept the previous protection because it could not protect every selected folder. Check the developer console for details.",
  keptEmpty:
    "Gallery Excluder kept the previous protection because there is no folder to protect yet.",
  androidOnly:
    "Gallery Excluder can disable protection and remove .nomedia files only in the Android app.",
  disableFailed:
    "Gallery Excluder could not disable protection and remove its .nomedia files. Check the developer console for details.",
  disabledWithErrors:
    "Automatic protection is disabled, but Gallery Excluder could not finish removing or updating one or more .nomedia files. Check the developer console for details.",
  disabledRemoved: (count: number) =>
    `Automatic protection is disabled. Gallery Excluder removed ${count} plugin-created .nomedia file${count === 1 ? "" : "s"}.`,
  disabled: "Automatic protection is disabled.",
  hiddenElsewhere: (folder: string) =>
    `"${folder}" will be hidden from gallery apps when Obsidian for Android loads these settings.`,
  shownElsewhere: (folder: string) =>
    `"${folder}" is no longer selected. On Android, apply protection to show it in gallery apps again.`,
  stillHidden: (folder: string) =>
    `"${folder}" still contains a .nomedia file that Gallery Excluder did not create. Delete that file to show the folder in gallery apps.`,

  hideFolder: "Hide from gallery apps",
  showFolder: "Show in gallery apps",
  commandApply: "Apply protection now",
  commandToggleFolder: "Hide or show the current file's folder in gallery apps",

  protectionHeading: "Protection",
  automaticName: "Automatic protection",
  automaticDesc:
    "Creates and maintains .nomedia files. Turning this off also removes the .nomedia files created by Gallery Excluder.",
  automaticDescElsewhere:
    ".nomedia operations are available only in the Android app.",
  modeName: "Protection mode",
  modeDesc: "Choose which folders stay hidden from Android gallery apps.",
  modeEntireVault: "Entire vault",
  modeAttachmentFolder: "Attachment folder only",
  modeMediaFolders: "Folders with images or videos",
  modeCustomFolders: "Custom folders",
  attachmentName: "Attachment folder",
  attachmentCurrent: (folder: string) => `Current attachment folder: ${folder}`,
  useMediaFolders: "Protect all image and video folders",
  customHeading: "Custom folders",
  customFolderDesc: "Vault-relative folder",
  removeFolder: (folder: string) => `Remove ${folder} from this list. The folder is not deleted.`,
  addFolderName: "Add custom folder",
  addFolderDesc:
    "Choose a folder, or enter the path of a folder that you will create later.",
  addFolderPlaceholder: "Assets/images",
  add: "Add",
  manualHeading: "Manual check",
  applyDesc: "Check the selected locations immediately.",
  applyDescElsewhere: ".nomedia operations run only in the Android app.",

  statusHeading: "Protection status",
  statusName: "Current status",
  statusChecking: "Checking .nomedia files…",
  statusFailed:
    "Could not check .nomedia files. Check the developer console for details.",
  statusEmpty: "There is no folder to protect yet.",
  statusProtected: "Protected",
  statusUnprotected: "Not protected yet",
  statusUnprotectedHelp: "Apply protection now to create the .nomedia files.",
  statusMissing: "Folder not found",
  statusMissingHelp: "Protection starts when the folder is created.",
  statusUntracked: "Protected by another .nomedia file",
  statusUntrackedHelp:
    "Gallery Excluder did not create these files, so it will not remove them. Take over to manage them here.",
  statusOutdated: "No longer selected",
  statusOutdatedHelp:
    "Applying protection removes these .nomedia files once every selected folder is protected.",
  statusUntrackedOutside: "Also hidden by another .nomedia file",
  statusUntrackedOutsideHelp:
    "Gallery Excluder did not create these .nomedia files, and they hide more than the selected folders. Deleting them keeps your folders and images, but the images can appear in gallery apps again.",
  takeOver: "Take over",
  deleteOtherNomedia: "Delete other .nomedia files",

  cacheTitle: "Still seeing old images in Gallery?",
  cacheIntroduction:
    "Your gallery probably still has an old cache. Clear it, and these images no longer appear. This does not delete your images. Tap to see the steps.",
  cacheSteps: [
    "Open “Settings → Apps → Gallery”.",
    "Tap “Force stop”.",
    "Go to “Storage → Clear cache”.",
    "Do not tap “Clear data”; it resets Gallery settings.",
    "Restart your phone, then open Gallery again."
  ]
};

export type Messages = typeof en;
