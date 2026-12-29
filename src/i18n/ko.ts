import type { Messages } from "./en";
import { joinFolders } from "./join-folders";

export const ko: Messages = {
  pathNull: "경로에 널 문자를 사용할 수 없습니다.",
  pathAbsolute: "절대 경로는 사용할 수 없습니다.",
  pathTraversal: "경로에 '..'을 사용할 수 없습니다.",
  pathEmpty: "보관함 안의 폴더를 입력하세요.",

  attachmentUnavailable:
    "Obsidian에서 첨부 파일 폴더 설정을 가져오지 못했습니다.",
  attachmentDynamic: "첨부 파일 폴더의 위치가 현재 노트에 따라 달라집니다.",
  onlyFolder: (reason, folder) =>
    `${reason} 현재는 '${folder}' 폴더만 보호됩니다.`,
  needsMediaFolders: (reason) =>
    `${reason} Gallery Excluder의 이 모드로는 보호할 수 없습니다. 이미지나 동영상이 있는 모든 폴더를 보호하도록 변경하세요.`,
  ignoredFolder: (folder, reason) =>
    `사용자 지정 폴더 '${folder}'을(를) 건너뛰었습니다: ${reason}`,

  vaultRoot: "보관함 최상위 폴더",
  folderList: (folders) =>
    joinFolders(folders, ", ", (count) => ` 외 ${count}개`),

  created: (count) =>
    `Gallery Excluder가 .nomedia 파일 ${count}개를 만들었습니다. 이제 이 보관함의 이미지가 Android 갤러리 앱에 표시되지 않습니다.`,
  applyFailed:
    "Gallery Excluder가 일부 위치를 보호하지 못했습니다. 자세한 내용은 개발자 콘솔을 확인하세요.",
  applyMissing: (folders) =>
    `Gallery Excluder가 다음 폴더를 찾지 못했습니다: ${folders}. 폴더를 만든 후 다시 적용하세요.`,
  alreadyProtected: "Gallery Excluder 보호가 이미 적용되어 있습니다.",
  enableFirst: "보호를 적용하려면 먼저 Gallery Excluder의 자동 보호를 켜세요.",
  cleanupFailed:
    "Gallery Excluder가 더 이상 필요 없는 .nomedia 파일 일부를 삭제하지 못했습니다. 자세한 내용은 개발자 콘솔을 확인하세요.",
  cleanedUp: (count) =>
    `Gallery Excluder가 더 이상 필요 없는 .nomedia 파일 ${count}개를 삭제했습니다.`,
  keptMissing: (folders) =>
    `Gallery Excluder가 다음 폴더를 찾지 못해 이전 보호를 유지했습니다: ${folders}. 폴더를 만든 후 보호를 다시 적용하세요.`,
  keptFailed:
    "Gallery Excluder가 선택한 폴더 일부를 보호하지 못해 이전 보호를 유지했습니다. 자세한 내용은 개발자 콘솔을 확인하세요.",
  keptEmpty:
    "아직 보호할 폴더가 없어 Gallery Excluder가 이전 보호를 유지했습니다.",
  androidOnly:
    "Gallery Excluder는 Android 앱에서만 보호를 끄고 .nomedia 파일을 삭제할 수 있습니다.",
  disableFailed:
    "Gallery Excluder가 보호를 끄고 .nomedia 파일을 삭제하지 못했습니다. 자세한 내용은 개발자 콘솔을 확인하세요.",
  disabledWithErrors:
    "자동 보호를 껐지만 Gallery Excluder가 일부 .nomedia 파일을 삭제하거나 업데이트하지 못했습니다. 자세한 내용은 개발자 콘솔을 확인하세요.",
  disabledRemoved: (count) =>
    `자동 보호를 껐습니다. Gallery Excluder가 만든 .nomedia 파일 ${count}개를 삭제했습니다.`,
  disabled: "자동 보호를 껐습니다.",
  hiddenElsewhere: (folder) =>
    `Android용 Obsidian이 이 설정을 불러오면 '${folder}' 폴더가 갤러리 앱에 표시되지 않습니다.`,
  shownElsewhere: (folder) =>
    `'${folder}' 폴더의 선택을 해제했습니다. 갤러리 앱에 다시 표시하려면 Android에서 보호를 적용하세요.`,
  stillHidden: (folder) =>
    `'${folder}' 폴더에 Gallery Excluder가 만들지 않은 .nomedia 파일이 남아 있습니다. 이 폴더를 갤러리 앱에 표시하려면 해당 파일을 삭제하세요.`,

  hideFolder: "갤러리 앱에서 숨기기",
  showFolder: "갤러리 앱에 표시",
  commandApply: "지금 보호 적용",
  commandToggleFolder: "현재 파일의 폴더를 갤러리 앱에서 숨기거나 표시",

  protectionHeading: "보호",
  automaticName: "자동 보호",
  automaticDesc:
    ".nomedia 파일을 만들고 유지합니다. 끄면 Gallery Excluder가 만든 .nomedia 파일도 삭제됩니다.",
  automaticDescElsewhere: ".nomedia 파일 작업은 Android 앱에서만 할 수 있습니다.",
  modeName: "보호 모드",
  modeDesc: "Android 갤러리 앱에 표시하지 않을 폴더를 선택하세요.",
  modeEntireVault: "보관함 전체",
  modeAttachmentFolder: "첨부 파일 폴더만",
  modeMediaFolders: "이미지나 동영상이 있는 폴더",
  modeCustomFolders: "사용자 지정 폴더",
  attachmentName: "첨부 파일 폴더",
  attachmentCurrent: (folder) => `현재 첨부 파일 폴더: ${folder}`,
  useMediaFolders: "이미지나 동영상이 있는 모든 폴더 보호",
  customHeading: "사용자 지정 폴더",
  customFolderDesc: "보관함 안의 폴더",
  removeFolder: (folder) =>
    `목록에서 ${folder} 제거 (폴더는 삭제되지 않습니다)`,
  addFolderName: "사용자 지정 폴더 추가",
  addFolderDesc: "폴더를 선택하거나 나중에 만들 폴더의 경로를 입력하세요.",
  addFolderPlaceholder: "첨부 파일/이미지",
  add: "추가",
  manualHeading: "수동 확인",
  applyDesc: "선택한 위치를 바로 확인합니다.",
  applyDescElsewhere: ".nomedia 파일 작업은 Android 앱에서만 할 수 있습니다.",

  statusHeading: "보호 상태",
  statusName: "현재 상태",
  statusChecking: ".nomedia 파일을 확인하는 중…",
  statusFailed:
    ".nomedia 파일을 확인하지 못했습니다. 자세한 내용은 개발자 콘솔을 확인하세요.",
  statusEmpty: "아직 보호할 폴더가 없습니다.",
  statusProtected: "보호됨",
  statusUnprotected: "아직 보호되지 않음",
  statusUnprotectedHelp: "지금 보호를 적용하면 .nomedia 파일이 만들어집니다.",
  statusMissing: "폴더를 찾을 수 없음",
  statusMissingHelp: "폴더를 만들면 보호가 시작됩니다.",
  statusUntracked: "다른 .nomedia 파일로 보호됨",
  statusUntrackedHelp:
    "Gallery Excluder가 만든 파일이 아니므로 자동으로 삭제되지 않습니다. 넘겨받으면 여기에서 관리할 수 있습니다.",
  statusOutdated: "더 이상 선택되지 않음",
  statusOutdatedHelp:
    "선택한 모든 폴더가 보호된 상태에서 보호를 적용하면 이 .nomedia 파일이 삭제됩니다.",
  statusUntrackedOutside: "다른 .nomedia 파일로도 숨겨짐",
  statusUntrackedOutsideHelp:
    "이 .nomedia 파일은 Gallery Excluder가 만든 파일이 아니며, 선택한 폴더보다 더 넓은 범위를 숨깁니다. 삭제해도 폴더와 이미지는 그대로 남지만, 이미지가 갤러리 앱에 다시 표시될 수 있습니다.",
  takeOver: "넘겨받기",
  deleteOtherNomedia: "다른 .nomedia 파일 삭제",

  cacheTitle: "갤러리에 예전 이미지가 계속 보이나요?",
  cacheIntroduction:
    "대부분 갤러리에 이전 캐시가 남아 있기 때문입니다. 캐시를 삭제하면 더 이상 표시되지 않습니다. 이미지는 삭제되지 않습니다. 눌러서 방법을 확인하세요.",
  cacheSteps: [
    "'설정 → 애플리케이션 → 갤러리'를 여세요.",
    "'강제 중지'를 누르세요.",
    "'저장공간 → 캐시 삭제'로 이동하세요.",
    "'데이터 삭제'는 누르지 마세요. 갤러리 설정이 초기화됩니다.",
    "휴대전화를 다시 시작한 후 갤러리를 여세요."
  ]
};
