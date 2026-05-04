"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ContentPublisherPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian8 = require("obsidian");

// src/settings.ts
var DEFAULT_SETTINGS = {
  aiModel: "claude",
  openaiApiKey: "",
  geminiApiKey: "",
  claudeApiKey: "",
  glmApiKey: "",
  wordpressUrl: "",
  wordpressUsername: "",
  wordpressAppPassword: "",
  githubToken: "",
  githubRepo: "",
  githubPublishType: "issue",
  youtubeClientId: "",
  youtubeClientSecret: "",
  youtubeRefreshToken: ""
};

// src/SettingsTab.ts
var import_obsidian = require("obsidian");
var ContentPublisherSettingsTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Content Publisher" });
    containerEl.createEl("h3", { text: "AI Model" });
    new import_obsidian.Setting(containerEl).setName("Default AI Model").setDesc("Model used for content generation").addDropdown(
      (drop) => drop.addOption("gpt", "GPT-4o (OpenAI)").addOption("gemini", "Gemini 1.5 Flash (Google)").addOption("claude", "Claude Sonnet (Anthropic)").addOption("glm", "GLM-4 (ZhipuAI)").setValue(this.plugin.settings.aiModel).onChange(async (value) => {
        this.plugin.settings.aiModel = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("OpenAI API Key").addText(
      (text) => text.setPlaceholder("sk-...").setValue(this.plugin.settings.openaiApiKey).onChange(async (value) => {
        this.plugin.settings.openaiApiKey = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Gemini API Key").addText(
      (text) => text.setPlaceholder("AIza...").setValue(this.plugin.settings.geminiApiKey).onChange(async (value) => {
        this.plugin.settings.geminiApiKey = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Claude API Key").addText(
      (text) => text.setPlaceholder("sk-ant-...").setValue(this.plugin.settings.claudeApiKey).onChange(async (value) => {
        this.plugin.settings.claudeApiKey = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("GLM API Key").addText(
      (text) => text.setPlaceholder("...").setValue(this.plugin.settings.glmApiKey).onChange(async (value) => {
        this.plugin.settings.glmApiKey = value;
        await this.plugin.saveSettings();
      })
    );
    containerEl.createEl("h3", { text: "WordPress" });
    new import_obsidian.Setting(containerEl).setName("Site URL").setDesc("e.g. https://myblog.com").addText(
      (text) => text.setPlaceholder("https://myblog.com").setValue(this.plugin.settings.wordpressUrl).onChange(async (value) => {
        this.plugin.settings.wordpressUrl = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Username").addText(
      (text) => text.setValue(this.plugin.settings.wordpressUsername).onChange(async (value) => {
        this.plugin.settings.wordpressUsername = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Application Password").setDesc("Generated in WordPress \u2192 Users \u2192 Application Passwords").addText(
      (text) => text.setPlaceholder("xxxx xxxx xxxx xxxx xxxx xxxx").setValue(this.plugin.settings.wordpressAppPassword).onChange(async (value) => {
        this.plugin.settings.wordpressAppPassword = value;
        await this.plugin.saveSettings();
      })
    );
    containerEl.createEl("h3", { text: "GitHub" });
    new import_obsidian.Setting(containerEl).setName("Personal Access Token").addText(
      (text) => text.setPlaceholder("ghp_...").setValue(this.plugin.settings.githubToken).onChange(async (value) => {
        this.plugin.settings.githubToken = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Repository").setDesc("owner/repo format (for Issues)").addText(
      (text) => text.setPlaceholder("username/my-blog").setValue(this.plugin.settings.githubRepo).onChange(async (value) => {
        this.plugin.settings.githubRepo = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Publish Type").addDropdown(
      (drop) => drop.addOption("issue", "GitHub Issue").addOption("gist", "GitHub Gist").setValue(this.plugin.settings.githubPublishType).onChange(async (value) => {
        this.plugin.settings.githubPublishType = value;
        await this.plugin.saveSettings();
      })
    );
    containerEl.createEl("h3", { text: "YouTube" });
    new import_obsidian.Setting(containerEl).setName("OAuth Client ID").addText(
      (text) => text.setValue(this.plugin.settings.youtubeClientId).onChange(async (value) => {
        this.plugin.settings.youtubeClientId = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("OAuth Client Secret").addText(
      (text) => text.setValue(this.plugin.settings.youtubeClientSecret).onChange(async (value) => {
        this.plugin.settings.youtubeClientSecret = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("OAuth Refresh Token").setDesc("Obtained via Google OAuth 2.0 authorization flow").addText(
      (text) => text.setValue(this.plugin.settings.youtubeRefreshToken).onChange(async (value) => {
        this.plugin.settings.youtubeRefreshToken = value;
        await this.plugin.saveSettings();
      })
    );
  }
};

// src/modals/FileSelectModal.ts
var import_obsidian7 = require("obsidian");

// src/modals/ContentPublisherModal.ts
var import_obsidian6 = require("obsidian");

// src/services/AIService.ts
var import_obsidian2 = require("obsidian");
var AIService = class {
  constructor(settings) {
    this.settings = settings;
  }
  async generateBlogPost(sourceContent) {
    const prompt = `You are a professional blog writer. Convert the following notes into a well-structured, engaging blog post.

Return ONLY a JSON object in this exact format (no markdown code blocks):
{
  "title": "Blog post title here",
  "content": "Full blog post content in HTML format here"
}

Notes to convert:
${sourceContent}`;
    const raw = await this.callAI(prompt);
    return this.parseJSON(raw, {
      title: "Generated Blog Post",
      content: raw
    });
  }
  async generateYouTubeScript(sourceContent) {
    const prompt = `You are a professional YouTube script writer. Convert the following notes into an engaging YouTube video script.

Return ONLY a JSON object in this exact format (no markdown code blocks):
{
  "title": "Video title here",
  "description": "Video description (under 500 characters)",
  "script": "Full video script with intro, sections, and outro"
}

Notes to convert:
${sourceContent}`;
    const raw = await this.callAI(prompt);
    return this.parseJSON(raw, {
      title: "Generated Video",
      description: "",
      script: raw
    });
  }
  parseJSON(raw, fallback) {
    try {
      const match = raw.match(/\{[\s\S]*\}/);
      if (match)
        return JSON.parse(match[0]);
    } catch (e) {
    }
    return fallback;
  }
  async callAI(prompt) {
    switch (this.settings.aiModel) {
      case "gpt":
        return this.callGPT(prompt);
      case "gemini":
        return this.callGemini(prompt);
      case "claude":
        return this.callClaude(prompt);
      case "glm":
        return this.callGLM(prompt);
    }
  }
  async callGPT(prompt) {
    if (!this.settings.openaiApiKey)
      throw new Error("OpenAI API key not configured");
    const res = await (0, import_obsidian2.requestUrl)({
      url: "https://api.openai.com/v1/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.settings.openaiApiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 4e3
      })
    });
    return res.json.choices[0].message.content;
  }
  async callGemini(prompt) {
    if (!this.settings.geminiApiKey)
      throw new Error("Gemini API key not configured");
    const res = await (0, import_obsidian2.requestUrl)({
      url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.settings.geminiApiKey}`,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    return res.json.candidates[0].content.parts[0].text;
  }
  async callClaude(prompt) {
    if (!this.settings.claudeApiKey)
      throw new Error("Claude API key not configured");
    const res = await (0, import_obsidian2.requestUrl)({
      url: "https://api.anthropic.com/v1/messages",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.settings.claudeApiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 4e3,
        messages: [{ role: "user", content: prompt }]
      })
    });
    return res.json.content[0].text;
  }
  async callGLM(prompt) {
    if (!this.settings.glmApiKey)
      throw new Error("GLM API key not configured");
    const res = await (0, import_obsidian2.requestUrl)({
      url: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.settings.glmApiKey}`
      },
      body: JSON.stringify({
        model: "glm-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 4e3
      })
    });
    return res.json.choices[0].message.content;
  }
};

// src/services/WordPressService.ts
var import_obsidian3 = require("obsidian");
var WordPressService = class {
  constructor(settings) {
    this.settings = settings;
  }
  async publishPost(title, content) {
    var _a, _b, _c;
    const { wordpressUrl, wordpressUsername, wordpressAppPassword } = this.settings;
    if (!wordpressUrl || !wordpressUsername || !wordpressAppPassword) {
      throw new Error("WordPress settings not configured");
    }
    const credentials = btoa(`${wordpressUsername}:${wordpressAppPassword}`);
    const baseUrl = wordpressUrl.replace(/\/$/, "");
    const res = await (0, import_obsidian3.requestUrl)({
      url: `${baseUrl}/wp-json/wp/v2/posts`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${credentials}`
      },
      body: JSON.stringify({ title, content, status: "publish" })
    });
    const data = res.json;
    return (_c = (_b = data.link) != null ? _b : (_a = data.guid) == null ? void 0 : _a.rendered) != null ? _c : `${baseUrl}/?p=${data.id}`;
  }
};

// src/services/GitHubService.ts
var import_obsidian4 = require("obsidian");
var GitHubService = class {
  constructor(settings) {
    this.settings = settings;
  }
  async publish(title, content) {
    return this.settings.githubPublishType === "gist" ? this.createGist(title, content) : this.createIssue(title, content);
  }
  async createIssue(title, content) {
    const { githubToken, githubRepo } = this.settings;
    if (!githubToken || !githubRepo)
      throw new Error("GitHub settings not configured");
    const res = await (0, import_obsidian4.requestUrl)({
      url: `https://api.github.com/repos/${githubRepo}/issues`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "ObsidianContentPublisher/1.0"
      },
      body: JSON.stringify({ title, body: content })
    });
    return res.json.html_url;
  }
  async createGist(title, content) {
    const { githubToken } = this.settings;
    if (!githubToken)
      throw new Error("GitHub token not configured");
    const filename = `${title.replace(/[^a-zA-Z0-9\s]/g, "").trim().replace(/\s+/g, "-")}.md`;
    const res = await (0, import_obsidian4.requestUrl)({
      url: "https://api.github.com/gists",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "ObsidianContentPublisher/1.0"
      },
      body: JSON.stringify({
        description: title,
        public: true,
        files: { [filename]: { content } }
      })
    });
    return res.json.html_url;
  }
};

// src/services/YouTubeService.ts
var import_obsidian5 = require("obsidian");
var import_fs = require("fs");
var YouTubeService = class {
  constructor(settings) {
    this.settings = settings;
  }
  async refreshAccessToken() {
    const { youtubeClientId, youtubeClientSecret, youtubeRefreshToken } = this.settings;
    const res = await (0, import_obsidian5.requestUrl)({
      url: "https://oauth2.googleapis.com/token",
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: youtubeClientId,
        client_secret: youtubeClientSecret,
        refresh_token: youtubeRefreshToken,
        grant_type: "refresh_token"
      }).toString()
    });
    return res.json.access_token;
  }
  async uploadVideo(title, description, videoPath) {
    const { youtubeClientId, youtubeClientSecret, youtubeRefreshToken } = this.settings;
    if (!youtubeClientId || !youtubeClientSecret || !youtubeRefreshToken) {
      throw new Error("YouTube OAuth settings not configured");
    }
    if (!videoPath)
      throw new Error("Video file path is required");
    const accessToken = await this.refreshAccessToken();
    const initRes = await (0, import_obsidian5.requestUrl)({
      url: "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-Upload-Content-Type": "video/*"
      },
      body: JSON.stringify({
        snippet: { title, description, categoryId: "22" },
        status: { privacyStatus: "private" }
      }),
      throw: false
    });
    const uploadUrl = initRes.headers["location"];
    if (!uploadUrl)
      throw new Error("Failed to get upload URL from YouTube");
    const fileBuffer = (0, import_fs.readFileSync)(videoPath);
    const arrayBuffer = fileBuffer.buffer.slice(
      fileBuffer.byteOffset,
      fileBuffer.byteOffset + fileBuffer.byteLength
    );
    const uploadRes = await (0, import_obsidian5.requestUrl)({
      url: uploadUrl,
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "video/*"
      },
      body: arrayBuffer
    });
    return uploadRes.json.id;
  }
};

// src/modals/ContentPublisherModal.ts
var ContentPublisherModal = class extends import_obsidian6.Modal {
  constructor(app, plugin, files) {
    super(app);
    this.plugin = plugin;
    this.files = files;
    this.modalEl.addClass("content-publisher-modal");
  }
  async readFiles() {
    const parts = await Promise.all(
      this.files.map(async (f) => {
        const text = await this.app.vault.read(f);
        return `## ${f.name}

${text}`;
      })
    );
    return parts.join("\n\n---\n\n");
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: "Content Publisher" });
    const summary = this.files.map((f) => f.name).join(", ");
    contentEl.createEl("p", {
      text: `Files: ${summary}`,
      cls: "content-publisher-file-summary"
    });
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
  buildBlogSection(el) {
    el.createEl("h3", { text: "Blog Post Generator" });
    const titleComp = new import_obsidian6.TextComponent(el);
    titleComp.inputEl.placeholder = "Post title\u2026";
    titleComp.inputEl.addClass("cp-full-width");
    const contentComp = new import_obsidian6.TextAreaComponent(el);
    contentComp.inputEl.placeholder = "Post content will appear here\u2026";
    contentComp.inputEl.addClass("cp-full-width");
    contentComp.inputEl.rows = 10;
    const platformRow = el.createDiv("cp-platform-row");
    platformRow.createEl("span", { text: "Platform: " });
    let platform = "wordpress";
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
    const genBtn = new import_obsidian6.ButtonComponent(actionRow).setButtonText("Generate with AI").setCta();
    const pubBtn = new import_obsidian6.ButtonComponent(actionRow).setButtonText("Publish");
    const statusEl = el.createEl("p", { cls: "cp-status" });
    genBtn.onClick(async () => {
      genBtn.setDisabled(true);
      genBtn.setButtonText("Generating\u2026");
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
        new import_obsidian6.Notice(`Generation failed: ${msg}`);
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
        new import_obsidian6.Notice("Generate or enter content before publishing");
        return;
      }
      pubBtn.setDisabled(true);
      pubBtn.setButtonText("Publishing\u2026");
      statusEl.setText("");
      try {
        let url;
        if (platform === "wordpress") {
          url = await new WordPressService(this.plugin.settings).publishPost(title, content);
        } else {
          url = await new GitHubService(this.plugin.settings).publish(title, content);
        }
        statusEl.setText(`Published: ${url}`);
        new import_obsidian6.Notice(`Published! ${url}`);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        new import_obsidian6.Notice(`Publish failed: ${msg}`);
        statusEl.setText(`Error: ${msg}`);
      } finally {
        pubBtn.setDisabled(false);
        pubBtn.setButtonText("Publish");
      }
    });
  }
  buildYouTubeSection(el) {
    el.createEl("h3", { text: "YouTube Script Generator" });
    const titleComp = new import_obsidian6.TextComponent(el);
    titleComp.inputEl.placeholder = "Video title\u2026";
    titleComp.inputEl.addClass("cp-full-width");
    const descComp = new import_obsidian6.TextAreaComponent(el);
    descComp.inputEl.placeholder = "Video description\u2026";
    descComp.inputEl.addClass("cp-full-width");
    descComp.inputEl.rows = 3;
    el.createEl("label", { text: "Script:", cls: "cp-label" });
    const scriptComp = new import_obsidian6.TextAreaComponent(el);
    scriptComp.inputEl.placeholder = "Script will appear here\u2026";
    scriptComp.inputEl.addClass("cp-full-width");
    scriptComp.inputEl.rows = 10;
    const videoPathComp = new import_obsidian6.TextComponent(el);
    videoPathComp.inputEl.placeholder = "/path/to/video.mp4  (required for upload)";
    videoPathComp.inputEl.addClass("cp-full-width");
    const actionRow = el.createDiv("cp-action-row");
    const genBtn = new import_obsidian6.ButtonComponent(actionRow).setButtonText("Generate Script").setCta();
    const uploadBtn = new import_obsidian6.ButtonComponent(actionRow).setButtonText("Upload to YouTube");
    const statusEl = el.createEl("p", { cls: "cp-status" });
    genBtn.onClick(async () => {
      genBtn.setDisabled(true);
      genBtn.setButtonText("Generating\u2026");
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
        new import_obsidian6.Notice(`Generation failed: ${msg}`);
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
        new import_obsidian6.Notice("Enter a video title first");
        return;
      }
      uploadBtn.setDisabled(true);
      uploadBtn.setButtonText("Uploading\u2026");
      statusEl.setText("");
      try {
        const yt = new YouTubeService(this.plugin.settings);
        const videoId = await yt.uploadVideo(title, description, videoPath);
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        statusEl.setText(`Uploaded: ${url}`);
        new import_obsidian6.Notice(`Uploaded! ${url}`);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        new import_obsidian6.Notice(`Upload failed: ${msg}`);
        statusEl.setText(`Error: ${msg}`);
      } finally {
        uploadBtn.setDisabled(false);
        uploadBtn.setButtonText("Upload to YouTube");
      }
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modals/FileSelectModal.ts
var FileSelectModal = class extends import_obsidian7.Modal {
  constructor(app, plugin, preSelected = []) {
    super(app);
    this.plugin = plugin;
    this.selectedFiles = new Set(preSelected);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("content-publisher-file-select");
    contentEl.createEl("h2", { text: "Select Files to Publish" });
    contentEl.createEl("p", {
      text: "Check files to include. Leave all unchecked to select all.",
      cls: "content-publisher-hint"
    });
    const listEl = contentEl.createDiv("content-publisher-file-list");
    const files = this.app.vault.getMarkdownFiles().sort((a, b) => a.path.localeCompare(b.path));
    files.forEach((file) => {
      const row = listEl.createDiv("content-publisher-file-row");
      const cb = row.createEl("input", { type: "checkbox" });
      cb.id = `cp-file-${file.path}`;
      cb.checked = this.selectedFiles.has(file);
      const label = row.createEl("label", { text: file.path });
      label.htmlFor = cb.id;
      cb.addEventListener("change", () => {
        if (cb.checked)
          this.selectedFiles.add(file);
        else
          this.selectedFiles.delete(file);
      });
    });
    const btnRow = contentEl.createDiv("content-publisher-btn-row");
    new import_obsidian7.ButtonComponent(btnRow).setButtonText("Next \u2192").setCta().onClick(() => {
      const toPublish = this.selectedFiles.size > 0 ? Array.from(this.selectedFiles) : files;
      this.close();
      new ContentPublisherModal(this.app, this.plugin, toPublish).open();
    });
    new import_obsidian7.ButtonComponent(btnRow).setButtonText("Cancel").onClick(() => this.close());
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/main.ts
var ContentPublisherPlugin = class extends import_obsidian8.Plugin {
  async onload() {
    await this.loadSettings();
    this.addRibbonIcon("send", "Content Publisher", () => {
      this.openFileSelectModal();
    });
    this.addCommand({
      id: "open-content-publisher",
      name: "Content Publisher: Publish to Blog & YouTube",
      callback: () => this.openFileSelectModal()
    });
    this.addSettingTab(new ContentPublisherSettingsTab(this.app, this));
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  openFileSelectModal() {
    const currentFile = this.app.workspace.getActiveFile();
    const preSelected = currentFile instanceof import_obsidian8.TFile && currentFile.extension === "md" ? [currentFile] : [];
    const mdFiles = this.app.vault.getMarkdownFiles();
    if (mdFiles.length === 0) {
      new import_obsidian8.Notice("No markdown files found in vault.");
      return;
    }
    new FileSelectModal(this.app, this, preSelected).open();
  }
};
