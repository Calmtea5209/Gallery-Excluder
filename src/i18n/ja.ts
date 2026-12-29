import type { Messages } from "./en";
import { joinFolders } from "./join-folders";

export const ja: Messages = {
  pathNull: "パスに NULL 文字は使用できません。",
  pathAbsolute: "絶対パスは使用できません。",
  pathTraversal: "パスに「..」は使用できません。",
  pathEmpty: "保管庫内のフォルダを入力してください。",

  attachmentUnavailable:
    "Obsidian から添付ファイルフォルダの設定を取得できませんでした。",
  attachmentDynamic: "添付ファイルフォルダの場所は、現在のノートによって変わります。",
  onlyFolder: (reason, folder) =>
    `${reason}現在保護されているのは「${folder}」だけです。`,
  needsMediaFolders: (reason) =>
    `${reason}Gallery Excluder のこのモードでは保護できません。画像や動画を含むすべてのフォルダを保護するモードに変更してください。`,
  ignoredFolder: (folder, reason) =>
    `カスタムフォルダ「${folder}」を無視しました：${reason}`,

  vaultRoot: "保管庫直下",
  folderList: (folders) =>
    joinFolders(folders, "、", (count) => `、ほか ${count} 件`),

  created: (count) =>
    `Gallery Excluder が .nomedia ファイルを ${count} 件作成しました。この保管庫の画像が Android のギャラリーアプリに表示されないようにします。`,
  applyFailed:
    "Gallery Excluder は一部の場所を保護できませんでした。詳細は開発者コンソールを確認してください。",
  applyMissing: (folders) =>
    `Gallery Excluder は次のフォルダを見つけられませんでした：${folders}。フォルダを作成してから、もう一度適用してください。`,
  alreadyProtected: "Gallery Excluder の保護はすでに有効です。",
  enableFirst:
    "保護を適用する前に、Gallery Excluder の自動保護をオンにしてください。",
  cleanupFailed:
    "Gallery Excluder は不要になった .nomedia ファイルの一部を削除できませんでした。詳細は開発者コンソールを確認してください。",
  cleanedUp: (count) =>
    `Gallery Excluder が不要になった .nomedia ファイルを ${count} 件削除しました。`,
  keptMissing: (folders) =>
    `Gallery Excluder は次のフォルダが見つからないため、以前の保護を維持しました：${folders}。フォルダを作成してから、もう一度保護を適用してください。`,
  keptFailed:
    "Gallery Excluder は選択したフォルダの一部を保護できないため、以前の保護を維持しました。詳細は開発者コンソールを確認してください。",
  keptEmpty:
    "保護できるフォルダがまだないため、Gallery Excluder は以前の保護を維持しました。",
  androidOnly:
    "Gallery Excluder で保護を無効にして .nomedia ファイルを削除できるのは、Android 版アプリだけです。",
  disableFailed:
    "Gallery Excluder は保護を無効にして .nomedia ファイルを削除できませんでした。詳細は開発者コンソールを確認してください。",
  disabledWithErrors:
    "自動保護はオフになりましたが、Gallery Excluder は一部の .nomedia ファイルを削除または更新できませんでした。詳細は開発者コンソールを確認してください。",
  disabledRemoved: (count) =>
    `自動保護をオフにしました。Gallery Excluder が作成した .nomedia ファイルを ${count} 件削除しました。`,
  disabled: "自動保護をオフにしました。",
  hiddenElsewhere: (folder) =>
    `Android 版 Obsidian がこの設定を読み込むと、「${folder}」はギャラリーアプリに表示されなくなります。`,
  shownElsewhere: (folder) =>
    `「${folder}」の選択を解除しました。ギャラリーアプリに再び表示するには、Android で保護を適用してください。`,
  stillHidden: (folder) =>
    `「${folder}」には、Gallery Excluder が作成していない .nomedia ファイルが残っています。このフォルダをギャラリーアプリに表示するには、そのファイルを削除してください。`,

  hideFolder: "ギャラリーアプリで非表示にする",
  showFolder: "ギャラリーアプリに表示する",
  commandApply: "今すぐ保護を適用",
  commandToggleFolder:
    "現在のファイルのフォルダをギャラリーアプリで表示／非表示にする",

  protectionHeading: "保護",
  automaticName: "自動保護",
  automaticDesc:
    ".nomedia ファイルを作成して維持します。オフにすると、Gallery Excluder が作成した .nomedia ファイルも削除されます。",
  automaticDescElsewhere:
    ".nomedia ファイルを操作できるのは Android 版アプリだけです。",
  modeName: "保護モード",
  modeDesc: "Android のギャラリーアプリに表示しないフォルダを選択します。",
  modeEntireVault: "保管庫全体",
  modeAttachmentFolder: "添付ファイルフォルダのみ",
  modeMediaFolders: "画像や動画を含むフォルダ",
  modeCustomFolders: "カスタムフォルダ",
  attachmentName: "添付ファイルフォルダ",
  attachmentCurrent: (folder) => `現在の添付ファイルフォルダ：${folder}`,
  useMediaFolders: "画像や動画を含むフォルダをすべて保護",
  customHeading: "カスタムフォルダ",
  customFolderDesc: "保管庫内のフォルダ",
  removeFolder: (folder) =>
    `${folder} をリストから外す（フォルダは削除されません）`,
  addFolderName: "カスタムフォルダを追加",
  addFolderDesc:
    "フォルダを選択するか、あとで作成するフォルダのパスを入力してください。",
  addFolderPlaceholder: "添付ファイル/画像",
  add: "追加",
  manualHeading: "手動チェック",
  applyDesc: "選択した場所を今すぐ確認します。",
  applyDescElsewhere:
    ".nomedia ファイルを操作できるのは Android 版アプリだけです。",

  statusHeading: "保護の状態",
  statusName: "現在の状態",
  statusChecking: ".nomedia ファイルを確認しています…",
  statusFailed:
    ".nomedia ファイルを確認できませんでした。詳細は開発者コンソールを確認してください。",
  statusEmpty: "保護できるフォルダはまだありません。",
  statusProtected: "保護済み",
  statusUnprotected: "未保護",
  statusUnprotectedHelp:
    "今すぐ保護を適用すると、.nomedia ファイルが作成されます。",
  statusMissing: "フォルダが見つかりません",
  statusMissingHelp: "フォルダを作成すると保護が始まります。",
  statusUntracked: "ほかの .nomedia ファイルで保護",
  statusUntrackedHelp:
    "これらのファイルは Gallery Excluder が作成したものではないため、自動では削除されません。引き継ぐと、ここで管理できます。",
  statusOutdated: "選択対象外",
  statusOutdatedHelp:
    "選択したすべてのフォルダが保護されたあとに保護を適用すると、これらの .nomedia ファイルは削除されます。",
  statusUntrackedOutside: "ほかの .nomedia ファイルでも非表示",
  statusUntrackedOutsideHelp:
    "これらの .nomedia ファイルは Gallery Excluder が作成したものではなく、選択したフォルダより広い範囲を非表示にしています。削除してもフォルダと画像は残りますが、画像がギャラリーアプリに再び表示されることがあります。",
  takeOver: "引き継ぐ",
  deleteOtherNomedia: "ほかの .nomedia ファイルを削除",

  cacheTitle: "ギャラリーに古い画像が残っていますか？",
  cacheIntroduction:
    "多くの場合、ギャラリーに古いキャッシュが残っています。キャッシュを削除すると表示されなくなります。画像は削除されません。タップして手順を確認してください。",
  cacheSteps: [
    "「設定 → アプリ → ギャラリー」を開きます。",
    "「強制停止」をタップします。",
    "「ストレージ → キャッシュを削除」に進みます。",
    "「データを削除」はタップしないでください。ギャラリーの設定がリセットされます。",
    "スマートフォンを再起動してから、ギャラリーを開き直します。"
  ]
};
