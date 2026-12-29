import type { Messages } from "./en";
import { joinFolders } from "./join-folders";

export const zhTW: Messages = {
  pathNull: "路徑不能包含空字元。",
  pathAbsolute: "不能使用絕對路徑。",
  pathTraversal: "路徑不能包含「..」。",
  pathEmpty: "請輸入儲存庫內的資料夾。",

  attachmentUnavailable: "無法從 Obsidian 讀取附件資料夾設定。",
  attachmentDynamic: "附件資料夾的位置會隨目前的筆記改變。",
  onlyFolder: (reason, folder) => `${reason}目前只保護「${folder}」。`,
  needsMediaFolders: (reason) =>
    `${reason}Gallery Excluder 的這個模式無法保護它，請改為保護所有含圖片或影片的資料夾。`,
  ignoredFolder: (folder, reason) => `已略過自訂資料夾「${folder}」：${reason}`,

  vaultRoot: "儲存庫根目錄",
  folderList: (folders) =>
    joinFolders(folders, "、", (count) => `，以及另外 ${count} 個`),

  created: (count) =>
    `Gallery Excluder 建立了 ${count} 個 .nomedia 檔案，避免 Android 相簿顯示這個儲存庫的圖片。`,
  applyFailed:
    "Gallery Excluder 無法保護部分位置，詳細資訊請查看開發者主控台。",
  applyMissing: (folders) =>
    `Gallery Excluder 找不到：${folders}。請先建立資料夾，再重新套用。`,
  alreadyProtected: "Gallery Excluder 的保護已經生效。",
  enableFirst: "請先開啟 Gallery Excluder 的自動保護，再套用。",
  cleanupFailed:
    "Gallery Excluder 無法刪除部分不再需要的 .nomedia 檔案，詳細資訊請查看開發者主控台。",
  cleanedUp: (count) =>
    `Gallery Excluder 刪除了 ${count} 個不再需要的 .nomedia 檔案。`,
  keptMissing: (folders) =>
    `Gallery Excluder 找不到：${folders}，因此先保留原本的保護。請建立資料夾，再重新套用保護。`,
  keptFailed:
    "Gallery Excluder 無法保護所有選擇的資料夾，因此先保留原本的保護。詳細資訊請查看開發者主控台。",
  keptEmpty: "目前沒有可保護的資料夾，因此 Gallery Excluder 先保留原本的保護。",
  androidOnly:
    "只有在 Android 版 Obsidian 中，Gallery Excluder 才能停用保護並刪除 .nomedia 檔案。",
  disableFailed:
    "Gallery Excluder 無法停用保護並刪除 .nomedia 檔案，詳細資訊請查看開發者主控台。",
  disabledWithErrors:
    "自動保護已關閉，但 Gallery Excluder 無法刪除或更新部分 .nomedia 檔案，詳細資訊請查看開發者主控台。",
  disabledRemoved: (count) =>
    `自動保護已關閉，Gallery Excluder 刪除了自己建立的 ${count} 個 .nomedia 檔案。`,
  disabled: "自動保護已關閉。",
  hiddenElsewhere: (folder) =>
    `Android 版 Obsidian 載入這份設定後，相簿就不會顯示「${folder}」。`,
  shownElsewhere: (folder) =>
    `已取消選擇「${folder}」。請在 Android 上套用保護，相簿才會重新顯示它。`,
  stillHidden: (folder) =>
    `「${folder}」裡還有一個不是由 Gallery Excluder 建立的 .nomedia 檔案。刪除該檔案後，相簿才會顯示這個資料夾。`,

  hideFolder: "在相簿中隱藏",
  showFolder: "在相簿中顯示",
  commandApply: "立即套用保護",
  commandToggleFolder: "在相簿中隱藏或顯示目前檔案的資料夾",

  protectionHeading: "保護",
  automaticName: "自動保護",
  automaticDesc:
    "建立並維護 .nomedia 檔案。關閉時會刪除 Gallery Excluder 建立的 .nomedia 檔案。",
  automaticDescElsewhere: "只有 Android 版 Obsidian 能操作 .nomedia 檔案。",
  modeName: "保護模式",
  modeDesc: "選擇哪些資料夾不要出現在 Android 相簿中。",
  modeEntireVault: "整個儲存庫",
  modeAttachmentFolder: "只有附件資料夾",
  modeMediaFolders: "含有圖片或影片的資料夾",
  modeCustomFolders: "自訂資料夾",
  attachmentName: "附件資料夾",
  attachmentCurrent: (folder) => `目前的附件資料夾：${folder}`,
  useMediaFolders: "改為保護所有含圖片或影片的資料夾",
  customHeading: "自訂資料夾",
  customFolderDesc: "儲存庫內的資料夾",
  removeFolder: (folder) => `從清單中移除 ${folder}（不會刪除資料夾）`,
  addFolderName: "新增自訂資料夾",
  addFolderDesc: "選擇資料夾，或輸入之後才會建立的資料夾路徑。",
  addFolderPlaceholder: "附件/圖片",
  add: "新增",
  manualHeading: "手動檢查",
  applyDesc: "立即檢查選擇的位置。",
  applyDescElsewhere: "只有 Android 版 Obsidian 能操作 .nomedia 檔案。",

  statusHeading: "保護狀態",
  statusName: "目前狀態",
  statusChecking: "正在檢查 .nomedia 檔案…",
  statusFailed: "無法檢查 .nomedia 檔案，詳細資訊請查看開發者主控台。",
  statusEmpty: "目前沒有可保護的資料夾。",
  statusProtected: "已保護",
  statusUnprotected: "尚未保護",
  statusUnprotectedHelp: "請立即套用保護，以建立 .nomedia 檔案。",
  statusMissing: "找不到資料夾",
  statusMissingHelp: "建立資料夾後就會開始保護。",
  statusUntracked: "由其他 .nomedia 檔案保護",
  statusUntrackedHelp:
    "這些檔案不是由 Gallery Excluder 建立，因此不會自動刪除。接管後就能在這裡管理。",
  statusOutdated: "已不在保護範圍",
  statusOutdatedHelp:
    "所有選擇的資料夾都受到保護後，套用保護就會刪除這些 .nomedia 檔案。",
  statusUntrackedOutside: "同時被其他 .nomedia 檔案隱藏",
  statusUntrackedOutsideHelp:
    "這些 .nomedia 檔案不是由 Gallery Excluder 建立，隱藏的範圍也比你選擇的資料夾更大。刪除後，資料夾和圖片都會保留，但圖片可能會重新出現在相簿中。",
  takeOver: "接管",
  deleteOtherNomedia: "刪除其他 .nomedia 檔案",

  cacheTitle: "相簿中仍看得到舊圖片？",
  cacheIntroduction:
    "通常是相簿還留著舊的快取，清除後就不會再顯示。清除快取不會刪除圖片，點開查看步驟。",
  cacheSteps: [
    "開啟「設定 → 應用程式 → 相簿」。",
    "點選「強制停止」。",
    "前往「儲存空間 → 清除快取」。",
    "不要點選「清除資料」，否則會重設相簿的設定。",
    "重新啟動手機，再開啟相簿。"
  ]
};
