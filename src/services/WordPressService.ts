import { requestUrl } from "obsidian";
import { ContentPublisherSettings } from "../settings";

export class WordPressService {
  constructor(private settings: ContentPublisherSettings) {}

  async publishPost(title: string, content: string): Promise<string> {
    const { wordpressUrl, wordpressUsername, wordpressAppPassword } = this.settings;
    if (!wordpressUrl || !wordpressUsername || !wordpressAppPassword) {
      throw new Error("WordPress settings not configured");
    }

    const credentials = btoa(`${wordpressUsername}:${wordpressAppPassword}`);
    const baseUrl = wordpressUrl.replace(/\/$/, "");

    const res = await requestUrl({
      url: `${baseUrl}/wp-json/wp/v2/posts`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${credentials}`,
      },
      body: JSON.stringify({ title, content, status: "publish" }),
    });

    const data = res.json;
    return (data.link ?? data.guid?.rendered ?? `${baseUrl}/?p=${data.id}`) as string;
  }
}
