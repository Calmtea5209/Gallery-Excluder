import {
  App,
  Notice,
  Platform,
  PluginSettingTab,
  Setting,
  type SettingDefinitionItem
} from "obsidian";

import { FolderSuggest } from "./folder-suggest";
import {
  getGalleryCacheGuidance,
  type GalleryCacheGuidance
} from "./gallery-cache-guidance";
import { messages } from "./i18n";
import type GalleryExcluderPlugin from "./main";
import type { ProtectionStatus } from "./nomedia-manager";
import { normalizeVaultFolderPath } from "./path-policy";
import { resolveAttachmentTarget } from "./target-resolver";
import { ProtectionMode } from "./types";

interface StatusRow {
  name: string;
  folders: string[];
  help?: string;
  action?: string;
  destructive?: boolean;
}

export class GalleryExcluderSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: GalleryExcluderPlugin) {
    super(app, plugin);
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    const definitions: SettingDefinitionItem[] = [];
    const text = messages();
    const galleryCacheGuidance = getGalleryCacheGuidance(Platform.isAndroidApp);
    const attachmentResolution = this.plugin.getAttachmentFolderResolution();
    const attachmentDescription =
      attachmentResolution.kind === "resolved"
        ? text.attachmentCurrent(attachmentResolution.path || text.vaultRoot)
        : resolveAttachmentTarget(this.plugin.settings, attachmentResolution)
            .issues[0];

    definitions.push(
      {
        type: "group",
        heading: text.protectionHeading,
        cls: "gallery-excluder-protection-group",
        items: [
          {
            name: text.automaticName,
            desc: Platform.isAndroidApp
              ? text.automaticDesc
              : text.automaticDescElsewhere,
            control: {
              type: "toggle",
              key: "enableProtection",
              disabled: () => !Platform.isAndroidApp
            }
          },
          {
            name: text.modeName,
            desc: text.modeDesc,
            control: {
              type: "dropdown",
              key: "protectionMode",
              options: {
                [ProtectionMode.EntireVault]: text.modeEntireVault,
                [ProtectionMode.AttachmentFolder]: text.modeAttachmentFolder,
                [ProtectionMode.MediaFolders]: text.modeMediaFolders,
                [ProtectionMode.CustomFolders]: text.modeCustomFolders
              }
            }
          },
          {
            name: text.attachmentName,
            desc: attachmentDescription,
            visible: () =>
              this.plugin.settings.protectionMode ===
              ProtectionMode.AttachmentFolder,
            render: (setting) => {
              if (attachmentResolution.kind === "resolved") {
                return;
              }
              setting.addButton((button) =>
                button
                  .setButtonText(text.useMediaFolders)
                  .onClick(() =>
                    this.setControlValue(
                      "protectionMode",
                      ProtectionMode.MediaFolders
                    )
                  )
              );
            }
          }
        ]
      },
      this.customFoldersDefinition(),
      this.statusDefinition(),
      {
        type: "group",
        heading: text.manualHeading,
        cls: "gallery-excluder-action-group",
        items: [
          {
            name: text.commandApply,
            desc: Platform.isAndroidApp
              ? text.applyDesc
              : text.applyDescElsewhere,
            render: (setting) => {
              setting.settingEl.addClass("gallery-excluder-apply-row");
              setting.addButton((button) =>
                button
                  .setButtonText(text.commandApply)
                  .setCta()
                  .onClick(async () => {
                    button.setDisabled(true);
                    try {
                      await this.plugin.applyProtectionNow();
                    } finally {
                      button.setDisabled(false);
                    }
                    this.update();
                  })
              );
            }
          }
        ]
      }
    );

    if (galleryCacheGuidance !== null) {
      definitions.push(this.galleryCacheDefinition(galleryCacheGuidance));
    }

    return definitions;
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    switch (key) {
      case "enableProtection":
        if (typeof value !== "boolean") {
          return;
        }
        if (value) {
          this.plugin.settings.enableProtection = true;
          await this.plugin.saveSettings();
          await this.plugin.applyProtectionNow();
        } else {
          await this.plugin.disableProtectionAndRemovePluginCreatedNomedia();
        }
        this.update();
        return;

      case "protectionMode":
        if (!Object.values(ProtectionMode).includes(value as ProtectionMode)) {
          return;
        }
        this.plugin.settings.protectionMode = value as ProtectionMode;
        await this.plugin.saveSettings();
        await this.plugin.applyAfterSettingsChange();
        this.update();
        return;

      default:
        await super.setControlValue(key, value);
    }
  }

  private statusDefinition(): SettingDefinitionItem {
    const text = messages();
    return {
      type: "group",
      heading: text.statusHeading,
      cls: "gallery-excluder-status-group",
      visible: () =>
        Platform.isAndroidApp && this.plugin.settings.enableProtection,
      items: [
        {
          name: text.statusName,
          desc: text.statusChecking,
          render: (setting) => {
            void this.renderStatus(setting);
          }
        }
      ]
    };
  }

  private async renderStatus(setting: Setting): Promise<void> {
    let status: ProtectionStatus;
    try {
      status = await this.plugin.getProtectionStatus();
    } catch (error) {
      console.error("Gallery Excluder could not check its files.", error);
      setting.setDesc(messages().statusFailed);
      return;
    }

    const text = messages();
    const rows: StatusRow[] = [
      { name: text.statusProtected, folders: status.protected },
      {
        name: text.statusUnprotected,
        folders: status.unprotected,
        help: text.statusUnprotectedHelp
      },
      {
        name: text.statusMissing,
        folders: status.missing,
        help: text.statusMissingHelp
      },
      {
        name: text.statusUntracked,
        folders: status.untracked,
        help: text.statusUntrackedHelp,
        action: text.takeOver
      },
      {
        name: text.statusOutdated,
        folders: status.outdated,
        help: text.statusOutdatedHelp
      },
      {
        name: text.statusUntrackedOutside,
        folders: status.untrackedOutside,
        help: text.statusUntrackedOutsideHelp,
        action: text.deleteOtherNomedia,
        destructive: true
      }
    ].filter((row) => row.folders.length > 0);

    if (rows.length === 0) {
      setting.setDesc(text.statusEmpty);
      return;
    }

    setting.settingEl.empty();
    setting.settingEl.addClass("gallery-excluder-status");
    for (const row of rows) {
      this.renderStatusRow(setting.settingEl, row);
    }
  }

  private renderStatusRow(containerEl: HTMLElement, row: StatusRow): void {
    const text = messages();
    const folders = text.folderList(
      row.folders.map((folder) => folder || text.vaultRoot)
    );
    const setting = new Setting(containerEl)
      .setName(`${row.name} (${row.folders.length})`)
      .setDesc(folders);
    if (row.help) {
      setting.descEl.createDiv({ text: row.help });
    }

    const { action } = row;
    if (action) {
      setting.addButton((button) => {
        button.setButtonText(action).onClick(async () => {
          button.setDisabled(true);
          try {
            await this.plugin.takeOver(row.folders);
          } finally {
            this.update();
          }
        });
        if (row.destructive) {
          button.setDestructive();
        }
      });
    }
  }

  private galleryCacheDefinition(
    guidance: GalleryCacheGuidance
  ): SettingDefinitionItem {
    return {
      name: guidance.title,
      desc: guidance.introduction,
      aliases: ["Gallery cache", "Old images"],
      render: (setting) => {
        this.renderGalleryCacheGuidance(setting, guidance);
      }
    };
  }

  private renderGalleryCacheGuidance(
    setting: Setting,
    guidance: GalleryCacheGuidance
  ): void {
    // A render callback can run again on the same Setting after update().
    // Reset the row so the guidance is replaced instead of appended.
    setting.settingEl.empty();
    setting.settingEl.addClass("gallery-excluder-cache-notice");

    const details = setting.settingEl.createEl("details", {
      cls: "gallery-excluder-cache-notice-details"
    });
    const summary = details.createEl("summary", {
      cls: "gallery-excluder-cache-notice-summary"
    });
    summary.createSpan({
      cls: "gallery-excluder-cache-notice-icon",
      text: "i",
      attr: { "aria-hidden": "true" }
    });

    const summaryText = summary.createSpan({
      cls: "gallery-excluder-cache-notice-summary-text"
    });
    summaryText.createSpan({
      cls: "gallery-excluder-cache-notice-title",
      text: guidance.title
    });
    summaryText.createSpan({
      cls: "gallery-excluder-cache-notice-introduction",
      text: guidance.introduction
    });
    summary.createSpan({
      cls: "gallery-excluder-cache-notice-chevron",
      attr: { "aria-hidden": "true" }
    });

    const body = details.createDiv({
      cls: "gallery-excluder-cache-notice-body"
    });
    const steps = body.createEl("ol");
    for (const [index, step] of guidance.steps.entries()) {
      const item = steps.createEl("li", { text: step });
      if (index === guidance.warningStepIndex) {
        item.addClass("gallery-excluder-cache-notice-warning");
      }
    }
  }

  private customFoldersDefinition(): SettingDefinitionItem {
    const text = messages();
    let pendingFolder = "";

    return {
      type: "group",
      heading: text.customHeading,
      cls: "gallery-excluder-custom-folders-group",
      visible: () =>
        this.plugin.settings.protectionMode === ProtectionMode.CustomFolders,
      items: [
        ...this.plugin.settings.customFolders.map((folder) => ({
          name: folder,
          desc: text.customFolderDesc,
          render: (setting: Setting) => {
            setting.addExtraButton((button) =>
              button
                .setIcon("x")
                .setTooltip(text.removeFolder(folder))
                .onClick(async () => {
                  await this.plugin.removeCustomFolder(folder);
                  this.update();
                })
            );
          }
        })),
        {
          name: text.addFolderName,
          desc: text.addFolderDesc,
          render: (setting) => {
            setting
              .addText((input) => {
                input
                  .setPlaceholder(text.addFolderPlaceholder)
                  .onChange((value) => {
                    pendingFolder = value;
                  });
                new FolderSuggest(this.app, input.inputEl, (path) => {
                  pendingFolder = path;
                });
              })
              .addButton((button) =>
                button.setButtonText(text.add).onClick(async () => {
                  const validation = normalizeVaultFolderPath(pendingFolder);
                  if (!validation.ok) {
                    new Notice(`Gallery Excluder: ${validation.reason}`);
                    return;
                  }

                  await this.plugin.addCustomFolder(validation.path);
                  this.update();
                })
              );
          }
        }
      ]
    };
  }
}
