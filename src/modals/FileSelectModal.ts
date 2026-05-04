import { App, Modal, TFile, ButtonComponent } from "obsidian";
import { ContentPublisherModal } from "./ContentPublisherModal";
import ContentPublisherPlugin from "../main";

export class FileSelectModal extends Modal {
  private selectedFiles: Set<TFile>;

  constructor(
    app: App,
    private plugin: ContentPublisherPlugin,
    preSelected: TFile[] = []
  ) {
    super(app);
    this.selectedFiles = new Set(preSelected);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("content-publisher-file-select");

    contentEl.createEl("h2", { text: "Select Files to Publish" });
    contentEl.createEl("p", {
      text: "Check files to include. Leave all unchecked to select all.",
      cls: "content-publisher-hint",
    });

    const listEl = contentEl.createDiv("content-publisher-file-list");
    const files = this.app.vault
      .getMarkdownFiles()
      .sort((a, b) => a.path.localeCompare(b.path));

    files.forEach((file) => {
      const row = listEl.createDiv("content-publisher-file-row");
      const cb = row.createEl("input", { type: "checkbox" });
      cb.id = `cp-file-${file.path}`;
      cb.checked = this.selectedFiles.has(file);
      const label = row.createEl("label", { text: file.path });
      label.htmlFor = cb.id;

      cb.addEventListener("change", () => {
        if (cb.checked) this.selectedFiles.add(file);
        else this.selectedFiles.delete(file);
      });
    });

    const btnRow = contentEl.createDiv("content-publisher-btn-row");

    new ButtonComponent(btnRow)
      .setButtonText("Next →")
      .setCta()
      .onClick(() => {
        const toPublish =
          this.selectedFiles.size > 0 ? Array.from(this.selectedFiles) : files;
        this.close();
        new ContentPublisherModal(this.app, this.plugin, toPublish).open();
      });

    new ButtonComponent(btnRow).setButtonText("Cancel").onClick(() => this.close());
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
