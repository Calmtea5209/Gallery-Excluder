export enum ProtectionMode {
  EntireVault = "entire-vault",
  AttachmentFolder = "attachment-folder",
  MediaFolders = "media-folders",
  CustomFolders = "custom-folders"
}

export interface GalleryExcluderSettings {
  enableProtection: boolean;
  protectionMode: ProtectionMode;
  customFolders: string[];
  /**
   * Protected when the attachment folder is relative to the current note. The
   * settings page no longer offers this, but existing values stay in effect.
   */
  attachmentFallbackFolder: string;
  /**
   * Written by versions up to 0.1.3. Each device now tracks its own files, so
   * this list only seeds a device that has no record yet and is never updated.
   */
  managedNomediaPaths: string[];
}

export const DEFAULT_SETTINGS: GalleryExcluderSettings = {
  enableProtection: true,
  protectionMode: ProtectionMode.EntireVault,
  customFolders: [],
  attachmentFallbackFolder: "",
  managedNomediaPaths: []
};
