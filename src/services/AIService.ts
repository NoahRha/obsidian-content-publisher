import { requestUrl } from "obsidian";
import { ContentPublisherSettings } from "../settings";

export interface BlogPostResult {
  title: string;
  content: string;
}

export interface YouTubeScriptResult {
  title: string;
  description: string;
  script: string;
}

export class AIService {
  constructor(private settings: ContentPublisherSettings) {}

  async generateBlogPost(sourceContent: string): Promise<BlogPostResult> {
    const prompt = `You are a professional blog writer. Convert the following notes into a well-structured, engaging blog post.

Return ONLY a JSON object in this exact format (no markdown code blocks):
{
  "title": "Blog post title here",
  "content": "Full blog post content in HTML format here"
}

Notes to convert:
${sourceContent}`;

    const raw = await this.callAI(prompt);
    return this.parseJSON<BlogPostResult>(raw, {
      title: "Generated Blog Post",
      content: raw,
    });
  }

  async generateYouTubeScript(sourceContent: string): Promise<YouTubeScriptResult> {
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
    return this.parseJSON<YouTubeScriptResult>(raw, {
      title: "Generated Video",
      description: "",
      script: raw,
    });
  }

  private parseJSON<T>(raw: string, fallback: T): T {
    try {
      const match = raw.match(/\{[\s\S]*\}/);
      if (match) return JSON.parse(match[0]) as T;
    } catch {
      // fall through
    }
    return fallback;
  }

  async callAI(prompt: string): Promise<string> {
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

  private async callGPT(prompt: string): Promise<string> {
    if (!this.settings.openaiApiKey) throw new Error("OpenAI API key not configured");
    const res = await requestUrl({
      url: "https://api.openai.com/v1/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.settings.openaiApiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 4000,
      }),
    });
    return res.json.choices[0].message.content as string;
  }

  private async callGemini(prompt: string): Promise<string> {
    if (!this.settings.geminiApiKey) throw new Error("Gemini API key not configured");
    const res = await requestUrl({
      url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.settings.geminiApiKey}`,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });
    return res.json.candidates[0].content.parts[0].text as string;
  }

  private async callClaude(prompt: string): Promise<string> {
    if (!this.settings.claudeApiKey) throw new Error("Claude API key not configured");
    const res = await requestUrl({
      url: "https://api.anthropic.com/v1/messages",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.settings.claudeApiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 4000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    return res.json.content[0].text as string;
  }

  private async callGLM(prompt: string): Promise<string> {
    if (!this.settings.glmApiKey) throw new Error("GLM API key not configured");
    const res = await requestUrl({
      url: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.settings.glmApiKey}`,
      },
      body: JSON.stringify({
        model: "glm-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 4000,
      }),
    });
    return res.json.choices[0].message.content as string;
  }
}
