import { requestUrl } from "obsidian";
import { ContentPublisherSettings } from "../settings";

export class GitHubService {
  constructor(private settings: ContentPublisherSettings) {}

  async publish(title: string, content: string): Promise<string> {
    return this.settings.githubPublishType === "gist"
      ? this.createGist(title, content)
      : this.createIssue(title, content);
  }

  private async createIssue(title: string, content: string): Promise<string> {
    const { githubToken, githubRepo } = this.settings;
    if (!githubToken || !githubRepo) throw new Error("GitHub settings not configured");

    const res = await requestUrl({
      url: `https://api.github.com/repos/${githubRepo}/issues`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "ObsidianContentPublisher/1.0",
      },
      body: JSON.stringify({ title, body: content }),
    });
    return res.json.html_url as string;
  }

  private async createGist(title: string, content: string): Promise<string> {
    const { githubToken } = this.settings;
    if (!githubToken) throw new Error("GitHub token not configured");

    const filename = `${title.replace(/[^a-zA-Z0-9\s]/g, "").trim().replace(/\s+/g, "-")}.md`;

    const res = await requestUrl({
      url: "https://api.github.com/gists",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "ObsidianContentPublisher/1.0",
      },
      body: JSON.stringify({
        description: title,
        public: true,
        files: { [filename]: { content } },
      }),
    });
    return res.json.html_url as string;
  }
}
