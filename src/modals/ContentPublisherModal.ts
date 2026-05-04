import { App, Modal, TFile, ButtonComponent, Notice, TextAreaComponent, TextComponent } from "obsidian";
import ContentPublisherPlugin from "../main";
import { AIService } from "../services/AIService";
import { WordPressService } from "../services/WordPressService";
import { GitHubService } from "../services/GitHubService";
import { YouTubeService } from "../services/YouTubeService";
import { BlogPlatform } from "../settings";

export class ContentPublisherModal extends Modal {
  constructor(
    app: App,
    private plugin: ContentPublisherPlugin,
    private files: TFile[]
  ) {
    super(app);
    this.modalEl.addClass("content-publisher-modal");
  }

  private async readFiles(): Promise<string> {
    const parts = await Promise.all(
      this.files.map(async (f) => {
        const text = await this.app.vault.read(f);
        return `## ${f.name}\n\n${text}`;
      })
    );
    return parts.join("\n\n---\n\n");
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();

    contentEl.createEl("h2", { text: "Content Publisher" });

    const summary = this.files.map((f) => f.name).join(", ");
    contentEl.createEl("p", {
      text: `Files: ${summary}`,
      cls: "content-publisher-file-summary",
    });

    // Tab bar
    const tabBar = contentEl.createDiv("content-publisher-tabs");
    const blogTabBtn = tabBar.createEl("button", { text: "Blog", cls: "cp-tab cp-tab-active" });
    const ytTabBtn = tabBar.createEl("button", { text: "YouTube", cls: "cp-tab" });

    const blogSection = contentEl.createDiv("cp-section");
    const ytSection = contentEl.createDiv("cp-section");
    ytSection.style.display = "none";

    blogTabBtn.addEventListener("click", () => {
      blogTabBtn.addClass("cp-tab-active");
      ytTabBtn.removeClass("cp-tab-active");
      blogSection.style.display = "";
      ytSection.style.display = "none";
    });

    ytTabBtn.addEventListener("click", () => {
      ytTabBtn.addClass("cp-tab-active");
      blogTabBtn.removeClass("cp-tab-active");
      ytSection.style.display = "";
      blogSection.style.display = "none";
    });

    this.buildBlogSection(blogSection);
    this.buildYouTubeSection(ytSection);
  }

  private buildBlogSection(el: HTMLElement): void {
    el.createEl("h3", { text: "Blog Post Generator" });

    const titleComp = new TextComponent(el);
    titleComp.inputEl.placeholder = "Post title…";
    titleComp.inputEl.addClass("cp-full-width");

    const contentComp = new TextAreaComponent(el);
    contentComp.inputEl.placeholder = "Post content will appear here…";
    contentComp.inputEl.addClass("cp-full-width");
    contentComp.inputEl.rows = 10;

    // Platform chooser
    const platformRow = el.createDiv("cp-platform-row");
    platformRow.createEl("span", { text: "Platform: " });
    let platform: BlogPlatform = "wordpress";

    const wpBtn = platformRow.createEl("button", { text: "WordPress", cls: "cp-platform-btn cp-platform-active" });
    const ghBtn = platformRow.createEl("button", { text: "GitHub", cls: "cp-platform-btn" });

    wpBtn.addEventListener("click", () => {
      platform = "wordpress";
      wpBtn.addClass("cp-platform-active");
      ghBtn.removeClass("cp-platform-active");
    });
    ghBtn.addEventListener("click", () => {
      platform = "github";
      ghBtn.addClass("cp-platform-active");
      wpBtn.removeClass("cp-platform-active");
    });

    const actionRow = el.createDiv("cp-action-row");

    const genBtn = new ButtonComponent(actionRow)
      .setButtonText("Generate with AI")
      .setCta();

    const pubBtn = new ButtonComponent(actionRow).setButtonText("Publish");

    const statusEl = el.createEl("p", { cls: "cp-status" });

    genBtn.onClick(async () => {
      genBtn.setDisabled(true);
      genBtn.setButtonText("Generating…");
      statusEl.setText("");
      try {
        const source = await this.readFiles();
        const ai = new AIService(this.plugin.settings);
        const result = await ai.generateBlogPost(source);
        titleComp.setValue(result.title);
        contentComp.setValue(result.content);
        statusEl.setText("Blog post generated.");
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        new Notice(`Generation failed: ${msg}`);
        statusEl.setText(`Error: ${msg}`);
      } finally {
        genBtn.setDisabled(false);
        genBtn.setButtonText("Generate with AI");
      }
    });

    pubBtn.onClick(async () => {
      const title = titleComp.getValue().trim();
      const content = contentComp.getValue().trim();
      if (!title || !content) {
        new Notice("Generate or enter content before publishing");
        return;
      }
      pubBtn.setDisabled(true);
      pubBtn.setButtonText("Publishing…");
      statusEl.setText("");
      try {
        let url: string;
        if (platform === "wordpress") {
          url = await new WordPressService(this.plugin.settings).publishPost(title, content);
        } else {
          url = await new GitHubService(this.plugin.settings).publish(title, content);
        }
        statusEl.setText(`Published: ${url}`);
        new Notice(`Published! ${url}`);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        new Notice(`Publish failed: ${msg}`);
        statusEl.setText(`Error: ${msg}`);
      } finally {
        pubBtn.setDisabled(false);
        pubBtn.setButtonText("Publish");
      }
    });
  }

  private buildYouTubeSection(el: HTMLElement): void {
    el.createEl("h3", { text: "YouTube Script Generator" });

    const titleComp = new TextComponent(el);
    titleComp.inputEl.placeholder = "Video title…";
    titleComp.inputEl.addClass("cp-full-width");

    const descComp = new TextAreaComponent(el);
    descComp.inputEl.placeholder = "Video description…";
    descComp.inputEl.addClass("cp-full-width");
    descComp.inputEl.rows = 3;

    el.createEl("label", { text: "Script:", cls: "cp-label" });
    const scriptComp = new TextAreaComponent(el);
    scriptComp.inputEl.placeholder = "Script will appear here…";
    scriptComp.inputEl.addClass("cp-full-width");
    scriptComp.inputEl.rows = 10;

    const videoPathComp = new TextComponent(el);
    videoPathComp.inputEl.placeholder = "/path/to/video.mp4  (required for upload)";
    videoPathComp.inputEl.addClass("cp-full-width");

    const actionRow = el.createDiv("cp-action-row");

    const genBtn = new ButtonComponent(actionRow)
      .setButtonText("Generate Script")
      .setCta();

    const uploadBtn = new ButtonComponent(actionRow).setButtonText("Upload to YouTube");

    const statusEl = el.createEl("p", { cls: "cp-status" });

    genBtn.onClick(async () => {
      genBtn.setDisabled(true);
      genBtn.setButtonText("Generating…");
      statusEl.setText("");
      try {
        const source = await this.readFiles();
        const ai = new AIService(this.plugin.settings);
        const result = await ai.generateYouTubeScript(source);
        titleComp.setValue(result.title);
        descComp.setValue(result.description);
        scriptComp.setValue(result.script);
        statusEl.setText("Script generated.");
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        new Notice(`Generation failed: ${msg}`);
        statusEl.setText(`Error: ${msg}`);
      } finally {
        genBtn.setDisabled(false);
        genBtn.setButtonText("Generate Script");
      }
    });

    uploadBtn.onClick(async () => {
      const title = titleComp.getValue().trim();
      const description = descComp.getValue().trim();
      const videoPath = videoPathComp.getValue().trim();
      if (!title) {
        new Notice("Enter a video title first");
        return;
      }
      uploadBtn.setDisabled(true);
      uploadBtn.setButtonText("Uploading…");
      statusEl.setText("");
      try {
        const yt = new YouTubeService(this.plugin.settings);
        const videoId = await yt.uploadVideo(title, description, videoPath);
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        statusEl.setText(`Uploaded: ${url}`);
        new Notice(`Uploaded! ${url}`);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        new Notice(`Upload failed: ${msg}`);
        statusEl.setText(`Error: ${msg}`);
      } finally {
        uploadBtn.setDisabled(false);
        uploadBtn.setButtonText("Upload to YouTube");
      }
    });
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
