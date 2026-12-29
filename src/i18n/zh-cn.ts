import type { Messages } from "./en";
import { joinFolders } from "./join-folders";

export const zhCN: Messages = {
  pathNull: "路径不能包含空字符。",
  pathAbsolute: "不能使用绝对路径。",
  pathTraversal: "路径不能包含“..”。",
  pathEmpty: "请输入仓库内的文件夹。",

  attachmentUnavailable: "无法从 Obsidian 读取附件文件夹设置。",
  attachmentDynamic: "附件文件夹的位置会随当前笔记改变。",
  onlyFolder: (reason, folder) => `${reason}目前只保护“${folder}”。`,
  needsMediaFolders: (reason) =>
    `${reason}Gallery Excluder 的这个模式无法保护它，请改为保护所有含图片或视频的文件夹。`,
  ignoredFolder: (folder, reason) => `已忽略自定义文件夹“${folder}”：${reason}`,

  vaultRoot: "仓库根目录",
  folderList: (folders) =>
    joinFolders(folders, "、", (count) => `，以及另外 ${count} 个`),

  created: (count) =>
    `Gallery Excluder 创建了 ${count} 个 .nomedia 文件，避免 Android 相册显示这个仓库的图片。`,
  applyFailed: "Gallery Excluder 无法保护部分位置，详细信息请查看开发者控制台。",
  applyMissing: (folders) =>
    `Gallery Excluder 找不到：${folders}。请先创建文件夹，再重新应用。`,
  alreadyProtected: "Gallery Excluder 的保护已经生效。",
  enableFirst: "请先开启 Gallery Excluder 的自动保护，再应用。",
  cleanupFailed:
    "Gallery Excluder 无法删除部分不再需要的 .nomedia 文件，详细信息请查看开发者控制台。",
  cleanedUp: (count) =>
    `Gallery Excluder 删除了 ${count} 个不再需要的 .nomedia 文件。`,
  keptMissing: (folders) =>
    `Gallery Excluder 找不到：${folders}，因此先保留原来的保护。请创建文件夹，再重新应用保护。`,
  keptFailed:
    "Gallery Excluder 无法保护所有选择的文件夹，因此先保留原来的保护。详细信息请查看开发者控制台。",
  keptEmpty: "目前没有可保护的文件夹，因此 Gallery Excluder 先保留原来的保护。",
  androidOnly:
    "只有在 Android 版 Obsidian 中，Gallery Excluder 才能停用保护并删除 .nomedia 文件。",
  disableFailed:
    "Gallery Excluder 无法停用保护并删除 .nomedia 文件，详细信息请查看开发者控制台。",
  disabledWithErrors:
    "自动保护已关闭，但 Gallery Excluder 无法删除或更新部分 .nomedia 文件，详细信息请查看开发者控制台。",
  disabledRemoved: (count) =>
    `自动保护已关闭，Gallery Excluder 删除了自己创建的 ${count} 个 .nomedia 文件。`,
  disabled: "自动保护已关闭。",
  hiddenElsewhere: (folder) =>
    `Android 版 Obsidian 加载这份设置后，相册就不会显示“${folder}”。`,
  shownElsewhere: (folder) =>
    `已取消选择“${folder}”。请在 Android 上应用保护，相册才会重新显示它。`,
  stillHidden: (folder) =>
    `“${folder}”里还有一个不是由 Gallery Excluder 创建的 .nomedia 文件。删除该文件后，相册才会显示这个文件夹。`,

  hideFolder: "在相册中隐藏",
  showFolder: "在相册中显示",
  commandApply: "立即应用保护",
  commandToggleFolder: "在相册中隐藏或显示当前文件所在的文件夹",

  protectionHeading: "保护",
  automaticName: "自动保护",
  automaticDesc:
    "创建并维护 .nomedia 文件。关闭时会删除 Gallery Excluder 创建的 .nomedia 文件。",
  automaticDescElsewhere: "只有 Android 版 Obsidian 能操作 .nomedia 文件。",
  modeName: "保护模式",
  modeDesc: "选择哪些文件夹不要出现在 Android 相册中。",
  modeEntireVault: "整个仓库",
  modeAttachmentFolder: "仅附件文件夹",
  modeMediaFolders: "含有图片或视频的文件夹",
  modeCustomFolders: "自定义文件夹",
  attachmentName: "附件文件夹",
  attachmentCurrent: (folder) => `当前的附件文件夹：${folder}`,
  useMediaFolders: "改为保护所有含图片或视频的文件夹",
  customHeading: "自定义文件夹",
  customFolderDesc: "仓库内的文件夹",
  removeFolder: (folder) => `从列表中移除 ${folder}（不会删除文件夹）`,
  addFolderName: "添加自定义文件夹",
  addFolderDesc: "选择文件夹，或输入之后才会创建的文件夹路径。",
  addFolderPlaceholder: "附件/图片",
  add: "添加",
  manualHeading: "手动检查",
  applyDesc: "立即检查选择的位置。",
  applyDescElsewhere: "只有 Android 版 Obsidian 能操作 .nomedia 文件。",

  statusHeading: "保护状态",
  statusName: "当前状态",
  statusChecking: "正在检查 .nomedia 文件…",
  statusFailed: "无法检查 .nomedia 文件，详细信息请查看开发者控制台。",
  statusEmpty: "目前没有可保护的文件夹。",
  statusProtected: "已保护",
  statusUnprotected: "尚未保护",
  statusUnprotectedHelp: "请立即应用保护，以创建 .nomedia 文件。",
  statusMissing: "找不到文件夹",
  statusMissingHelp: "创建文件夹后就会开始保护。",
  statusUntracked: "由其他 .nomedia 文件保护",
  statusUntrackedHelp:
    "这些文件不是由 Gallery Excluder 创建，因此不会自动删除。接管后就能在这里管理。",
  statusOutdated: "已不在保护范围",
  statusOutdatedHelp:
    "所有选择的文件夹都受到保护后，应用保护就会删除这些 .nomedia 文件。",
  statusUntrackedOutside: "同时被其他 .nomedia 文件隐藏",
  statusUntrackedOutsideHelp:
    "这些 .nomedia 文件不是由 Gallery Excluder 创建，隐藏的范围也比你选择的文件夹更大。删除后，文件夹和图片都会保留，但图片可能会重新出现在相册中。",
  takeOver: "接管",
  deleteOtherNomedia: "删除其他 .nomedia 文件",

  cacheTitle: "相册中仍看得到旧图片？",
  cacheIntroduction:
    "通常是相册还留着旧的缓存，清除后就不会再显示。清除缓存不会删除图片，点开查看步骤。",
  cacheSteps: [
    "打开“设置 → 应用 → 相册”。",
    "点按“强行停止”。",
    "前往“存储 → 清除缓存”。",
    "不要点按“清除数据”，否则会重置相册的设置。",
    "重启手机，再打开相册。"
  ]
};
