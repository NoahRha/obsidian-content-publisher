import { Plugin, TFile, Notice } from "obsidian";
import { ContentPublisherSettings, DEFAULT_SETTINGS } from "./settings";
import { ContentPublisherSettingsTab } from "./SettingsTab";
import { FileSelectModal } from "./modals/FileSelectModal";

export default class ContentPublisherPlugin extends Plugin {
  settings!: ContentPublisherSettings;

  async onload(): Promise<void> {
    await this.loadSettings();

    this.addRibbonIcon("send", "Content Publisher", () => {
      this.openFileSelectModal();
    });

    this.addCommand({
      id: "open-content-publisher",
      name: "Content Publisher: Publish to Blog & YouTube",
      callback: () => this.openFileSelectModal(),
    });

    this.addSettingTab(new ContentPublisherSettingsTab(this.app, this));
  }

  async loadSettings(): Promise<void> {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings(): Promise<void> {
    await this.saveData(this.settings);
  }

  private openFileSelectModal(): void {
    const currentFile = this.app.workspace.getActiveFile();
    const preSelected: TFile[] =
      currentFile instanceof TFile && currentFile.extension === "md"
        ? [currentFile]
        : [];

    const mdFiles = this.app.vault.getMarkdownFiles();
    if (mdFiles.length === 0) {
      new Notice("No markdown files found in vault.");
      return;
    }

    new FileSelectModal(this.app, this, preSelected).open();
  }
}
