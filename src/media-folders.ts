import { isInsideFolder, parentFolder } from "./path-policy";

const MEDIA_FILE =
  /\.(3gp|avi|avif|bmp|gif|heic|heif|jpe?g|m4v|mkv|mov|mp4|ogv|png|svg|tiff?|webm|webp)$/i;

export function isMediaFile(path: string): boolean {
  return MEDIA_FILE.test(path);
}

/**
 * Lists the folders that directly contain images or videos. A folder inside
 * another listed folder is left out, because .nomedia also covers subfolders.
 */
export function findMediaFolders(filePaths: readonly string[]): string[] {
  const covering: string[] = [];
  const folders = [...new Set(filePaths.filter(isMediaFile).map(parentFolder))];

  for (const folder of folders.sort()) {
    if (!covering.some((parent) => isInsideFolder(folder, parent))) {
      covering.push(folder);
    }
  }
  return covering;
}
