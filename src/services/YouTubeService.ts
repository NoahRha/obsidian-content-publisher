import { requestUrl } from "obsidian";
import { readFileSync } from "fs";
import { ContentPublisherSettings } from "../settings";

export class YouTubeService {
  constructor(private settings: ContentPublisherSettings) {}

  private async refreshAccessToken(): Promise<string> {
    const { youtubeClientId, youtubeClientSecret, youtubeRefreshToken } = this.settings;
    const res = await requestUrl({
      url: "https://oauth2.googleapis.com/token",
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: youtubeClientId,
        client_secret: youtubeClientSecret,
        refresh_token: youtubeRefreshToken,
        grant_type: "refresh_token",
      }).toString(),
    });
    return res.json.access_token as string;
  }

  async uploadVideo(
    title: string,
    description: string,
    videoPath: string
  ): Promise<string> {
    const { youtubeClientId, youtubeClientSecret, youtubeRefreshToken } = this.settings;
    if (!youtubeClientId || !youtubeClientSecret || !youtubeRefreshToken) {
      throw new Error("YouTube OAuth settings not configured");
    }
    if (!videoPath) throw new Error("Video file path is required");

    const accessToken = await this.refreshAccessToken();

    // Initiate resumable upload session
    const initRes = await requestUrl({
      url: "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-Upload-Content-Type": "video/*",
      },
      body: JSON.stringify({
        snippet: { title, description, categoryId: "22" },
        status: { privacyStatus: "private" },
      }),
      throw: false,
    });

    const uploadUrl = initRes.headers["location"];
    if (!uploadUrl) throw new Error("Failed to get upload URL from YouTube");

    // Read video file and upload
    const fileBuffer = readFileSync(videoPath);
    const arrayBuffer: ArrayBuffer = fileBuffer.buffer.slice(
      fileBuffer.byteOffset,
      fileBuffer.byteOffset + fileBuffer.byteLength
    ) as ArrayBuffer;

    const uploadRes = await requestUrl({
      url: uploadUrl,
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "video/*",
      },
      body: arrayBuffer,
    });

    return uploadRes.json.id as string;
  }
}
