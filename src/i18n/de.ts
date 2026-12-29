import type { Messages } from "./en";
import { joinFolders } from "./join-folders";

const nomediaFiles = (count: number) =>
  `${count} .nomedia-Datei${count === 1 ? "" : "en"}`;

export const de: Messages = {
  pathNull: "Pfade dürfen kein Nullzeichen enthalten.",
  pathAbsolute: "Absolute Pfade sind nicht erlaubt.",
  pathTraversal: "Pfade dürfen „..“ nicht enthalten.",
  pathEmpty: "Gib einen Ordner innerhalb des Vaults ein.",

  attachmentUnavailable:
    "Obsidian hat keine Einstellung für den Anhangsordner bereitgestellt.",
  attachmentDynamic: "Der Anhangsordner hängt von der aktuellen Notiz ab.",
  onlyFolder: (reason, folder) =>
    `${reason} Zurzeit ist nur „${folder}“ geschützt.`,
  needsMediaFolders: (reason) =>
    `${reason} In diesem Modus kann Gallery Excluder ihn nicht schützen. Schütze stattdessen alle Ordner mit Bildern oder Videos.`,
  ignoredFolder: (folder, reason) =>
    `Eigener Ordner „${folder}“ wurde ignoriert: ${reason}`,

  vaultRoot: "Vault-Hauptordner",
  folderList: (folders) =>
    joinFolders(folders, ", ", (count) => ` und ${count} weitere`),

  created: (count) =>
    `Gallery Excluder hat ${nomediaFiles(count)} erstellt, damit Android-Galerie-Apps die Bilder in diesem Vault nicht anzeigen.`,
  applyFailed:
    "Gallery Excluder konnte einen oder mehrere Orte nicht schützen. Einzelheiten findest du in der Entwicklerkonsole.",
  applyMissing: (folders) =>
    `Gallery Excluder konnte Folgendes nicht finden: ${folders}. Erstelle den Ordner und wende den Schutz erneut an.`,
  alreadyProtected: "Der Schutz von Gallery Excluder ist bereits aktiv.",
  enableFirst:
    "Aktiviere den automatischen Schutz von Gallery Excluder, bevor du ihn anwendest.",
  cleanupFailed:
    "Gallery Excluder konnte nicht alle überflüssigen .nomedia-Dateien löschen. Einzelheiten findest du in der Entwicklerkonsole.",
  cleanedUp: (count) =>
    `Gallery Excluder hat ${nomediaFiles(count)} gelöscht, die nicht mehr benötigt ${count === 1 ? "wird" : "werden"}.`,
  keptMissing: (folders) =>
    `Gallery Excluder hat den bisherigen Schutz beibehalten, weil Folgendes nicht gefunden wurde: ${folders}. Erstelle den Ordner und wende den Schutz erneut an.`,
  keptFailed:
    "Gallery Excluder hat den bisherigen Schutz beibehalten, weil nicht alle ausgewählten Ordner geschützt werden konnten. Einzelheiten findest du in der Entwicklerkonsole.",
  keptEmpty:
    "Gallery Excluder hat den bisherigen Schutz beibehalten, weil es noch keinen Ordner zum Schützen gibt.",
  androidOnly:
    "Gallery Excluder kann den Schutz nur in der Android-App deaktivieren und .nomedia-Dateien löschen.",
  disableFailed:
    "Gallery Excluder konnte den Schutz nicht deaktivieren und seine .nomedia-Dateien nicht löschen. Einzelheiten findest du in der Entwicklerkonsole.",
  disabledWithErrors:
    "Der automatische Schutz ist deaktiviert, aber Gallery Excluder konnte nicht alle .nomedia-Dateien löschen oder aktualisieren. Einzelheiten findest du in der Entwicklerkonsole.",
  disabledRemoved: (count) =>
    `Der automatische Schutz ist deaktiviert. Gallery Excluder hat ${nomediaFiles(count)} gelöscht, die es selbst erstellt hatte.`,
  disabled: "Der automatische Schutz ist deaktiviert.",
  hiddenElsewhere: (folder) =>
    `„${folder}“ wird in Galerie-Apps ausgeblendet, sobald Obsidian für Android diese Einstellungen lädt.`,
  shownElsewhere: (folder) =>
    `„${folder}“ ist nicht mehr ausgewählt. Wende den Schutz unter Android an, um den Ordner wieder in Galerie-Apps anzuzeigen.`,
  stillHidden: (folder) =>
    `„${folder}“ enthält noch eine .nomedia-Datei, die nicht von Gallery Excluder stammt. Lösche diese Datei, um den Ordner in Galerie-Apps anzuzeigen.`,

  hideFolder: "In Galerie-Apps ausblenden",
  showFolder: "In Galerie-Apps anzeigen",
  commandApply: "Schutz jetzt anwenden",
  commandToggleFolder:
    "Ordner der aktuellen Datei in Galerie-Apps aus- oder einblenden",

  protectionHeading: "Schutz",
  automaticName: "Automatischer Schutz",
  automaticDesc:
    "Erstellt und verwaltet .nomedia-Dateien. Beim Ausschalten werden die von Gallery Excluder erstellten .nomedia-Dateien gelöscht.",
  automaticDescElsewhere:
    ".nomedia-Dateien können nur in der Android-App bearbeitet werden.",
  modeName: "Schutzmodus",
  modeDesc: "Wähle, welche Ordner in Android-Galerie-Apps ausgeblendet bleiben.",
  modeEntireVault: "Gesamter Vault",
  modeAttachmentFolder: "Nur Anhangsordner",
  modeMediaFolders: "Ordner mit Bildern oder Videos",
  modeCustomFolders: "Eigene Ordner",
  attachmentName: "Anhangsordner",
  attachmentCurrent: (folder) => `Aktueller Anhangsordner: ${folder}`,
  useMediaFolders: "Alle Bild- und Videoordner schützen",
  customHeading: "Eigene Ordner",
  customFolderDesc: "Ordner in diesem Vault",
  removeFolder: (folder) =>
    `${folder} aus dieser Liste entfernen. Der Ordner wird nicht gelöscht.`,
  addFolderName: "Eigenen Ordner hinzufügen",
  addFolderDesc:
    "Wähle einen Ordner oder gib den Pfad eines Ordners ein, den du später erstellst.",
  addFolderPlaceholder: "Anhänge/Bilder",
  add: "Hinzufügen",
  manualHeading: "Manuelle Prüfung",
  applyDesc: "Prüft die ausgewählten Orte sofort.",
  applyDescElsewhere:
    ".nomedia-Dateien können nur in der Android-App bearbeitet werden.",

  statusHeading: "Schutzstatus",
  statusName: "Aktueller Status",
  statusChecking: ".nomedia-Dateien werden geprüft …",
  statusFailed:
    ".nomedia-Dateien konnten nicht geprüft werden. Einzelheiten findest du in der Entwicklerkonsole.",
  statusEmpty: "Es gibt noch keinen Ordner zum Schützen.",
  statusProtected: "Geschützt",
  statusUnprotected: "Noch nicht geschützt",
  statusUnprotectedHelp:
    "Wende den Schutz jetzt an, um die .nomedia-Dateien zu erstellen.",
  statusMissing: "Ordner nicht gefunden",
  statusMissingHelp: "Der Schutz beginnt, sobald der Ordner erstellt wird.",
  statusUntracked: "Durch eine andere .nomedia-Datei geschützt",
  statusUntrackedHelp:
    "Diese Dateien stammen nicht von Gallery Excluder und werden daher nicht automatisch gelöscht. Übernimm sie, um sie hier zu verwalten.",
  statusOutdated: "Nicht mehr ausgewählt",
  statusOutdatedHelp:
    "Sobald alle ausgewählten Ordner geschützt sind, werden diese .nomedia-Dateien beim Anwenden des Schutzes gelöscht.",
  statusUntrackedOutside: "Auch durch eine andere .nomedia-Datei ausgeblendet",
  statusUntrackedOutsideHelp:
    "Diese .nomedia-Dateien stammen nicht von Gallery Excluder und blenden mehr als die ausgewählten Ordner aus. Beim Löschen bleiben deine Ordner und Bilder erhalten, die Bilder können aber wieder in Galerie-Apps erscheinen.",
  takeOver: "Übernehmen",
  deleteOtherNomedia: "Andere .nomedia-Dateien löschen",

  cacheTitle: "Siehst du noch alte Bilder in der Galerie?",
  cacheIntroduction:
    "Meist hat die Galerie noch einen alten Cache. Leere ihn, damit diese Bilder nicht mehr erscheinen. Deine Bilder werden dabei nicht gelöscht. Tippe hier, um die Schritte zu sehen.",
  cacheSteps: [
    "Öffne „Einstellungen → Apps → Galerie“.",
    "Tippe auf „Beenden erzwingen“.",
    "Gehe zu „Speicher → Cache leeren“.",
    "Tippe nicht auf „Daten löschen“, sonst werden die Einstellungen der Galerie zurückgesetzt.",
    "Starte dein Smartphone neu und öffne die Galerie wieder."
  ]
};
