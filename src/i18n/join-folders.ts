const LISTED_FOLDERS = 5;

/** Joins folder names and replaces the rest of a long list with a short note. */
export function joinFolders(
  folders: readonly string[],
  separator: string,
  andMore: (count: number) => string
): string {
  const listed = folders.slice(0, LISTED_FOLDERS).join(separator);
  const hidden = folders.length - LISTED_FOLDERS;
  return hidden > 0 ? listed + andMore(hidden) : listed;
}
