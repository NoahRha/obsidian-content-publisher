import { App, PluginSettingTab, Setting } from "obsidian";
import ContentPublisherPlugin from "./main";
import { ContentPublisherSettings } from "./settings";

export class ContentPublisherSettingsTab extends PluginSettingTab {
  constructor(app: App, private plugin: ContentPublisherPlugin) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl("h2", { text: "Content Publisher" });

    // ── AI Settings ──
    containerEl.createEl("h3", { text: "AI Model" });

    new Setting(containerEl)
      .setName("Default AI Model")
      .setDesc("Model used for content generation")
      .addDropdown((drop) =>
        drop
          .addOption("gpt", "GPT-4o (OpenAI)")
          .addOption("gemini", "Gemini 1.5 Flash (Google)")
          .addOption("claude", "Claude Sonnet (Anthropic)")
          .addOption("glm", "GLM-4 (ZhipuAI)")
          .setValue(this.plugin.settings.aiModel)
          .onChange(async (value) => {
            this.plugin.settings.aiModel = value as ContentPublisherSettings["aiModel"];
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("OpenAI API Key")
      .addText((text) =>
        text
          .setPlaceholder("sk-...")
          .setValue(this.plugin.settings.openaiApiKey)
          .onChange(async (value) => {
            this.plugin.settings.openaiApiKey = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Gemini API Key")
      .addText((text) =>
        text
          .setPlaceholder("AIza...")
          .setValue(this.plugin.settings.geminiApiKey)
          .onChange(async (value) => {
            this.plugin.settings.geminiApiKey = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Claude API Key")
      .addText((text) =>
        text
          .setPlaceholder("sk-ant-...")
          .setValue(this.plugin.settings.claudeApiKey)
          .onChange(async (value) => {
            this.plugin.settings.claudeApiKey = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("GLM API Key")
      .addText((text) =>
        text
          .setPlaceholder("...")
          .setValue(this.plugin.settings.glmApiKey)
          .onChange(async (value) => {
            this.plugin.settings.glmApiKey = value;
            await this.plugin.saveSettings();
          })
      );

    // ── WordPress ──
    containerEl.createEl("h3", { text: "WordPress" });

    new Setting(containerEl)
      .setName("Site URL")
      .setDesc("e.g. https://myblog.com")
      .addText((text) =>
        text
          .setPlaceholder("https://myblog.com")
          .setValue(this.plugin.settings.wordpressUrl)
          .onChange(async (value) => {
            this.plugin.settings.wordpressUrl = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Username")
      .addText((text) =>
        text
          .setValue(this.plugin.settings.wordpressUsername)
          .onChange(async (value) => {
            this.plugin.settings.wordpressUsername = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Application Password")
      .setDesc("Generated in WordPress → Users → Application Passwords")
      .addText((text) =>
        text
          .setPlaceholder("xxxx xxxx xxxx xxxx xxxx xxxx")
          .setValue(this.plugin.settings.wordpressAppPassword)
          .onChange(async (value) => {
            this.plugin.settings.wordpressAppPassword = value;
            await this.plugin.saveSettings();
          })
      );

    // ── GitHub ──
    containerEl.createEl("h3", { text: "GitHub" });

    new Setting(containerEl)
      .setName("Personal Access Token")
      .addText((text) =>
        text
          .setPlaceholder("ghp_...")
          .setValue(this.plugin.settings.githubToken)
          .onChange(async (value) => {
            this.plugin.settings.githubToken = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Repository")
      .setDesc("owner/repo format (for Issues)")
      .addText((text) =>
        text
          .setPlaceholder("username/my-blog")
          .setValue(this.plugin.settings.githubRepo)
          .onChange(async (value) => {
            this.plugin.settings.githubRepo = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Publish Type")
      .addDropdown((drop) =>
        drop
          .addOption("issue", "GitHub Issue")
          .addOption("gist", "GitHub Gist")
          .setValue(this.plugin.settings.githubPublishType)
          .onChange(async (value) => {
            this.plugin.settings.githubPublishType =
              value as ContentPublisherSettings["githubPublishType"];
            await this.plugin.saveSettings();
          })
      );

    // ── YouTube ──
    containerEl.createEl("h3", { text: "YouTube" });

    new Setting(containerEl)
      .setName("OAuth Client ID")
      .addText((text) =>
        text
          .setValue(this.plugin.settings.youtubeClientId)
          .onChange(async (value) => {
            this.plugin.settings.youtubeClientId = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("OAuth Client Secret")
      .addText((text) =>
        text
          .setValue(this.plugin.settings.youtubeClientSecret)
          .onChange(async (value) => {
            this.plugin.settings.youtubeClientSecret = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("OAuth Refresh Token")
      .setDesc("Obtained via Google OAuth 2.0 authorization flow")
      .addText((text) =>
        text
          .setValue(this.plugin.settings.youtubeRefreshToken)
          .onChange(async (value) => {
            this.plugin.settings.youtubeRefreshToken = value;
            await this.plugin.saveSettings();
          })
      );
  }
}
