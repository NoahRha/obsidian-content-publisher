export type AIModel = "gpt" | "gemini" | "claude" | "glm";
export type GitHubPublishType = "issue" | "gist";
export type BlogPlatform = "wordpress" | "github";

export interface ContentPublisherSettings {
  aiModel: AIModel;
  openaiApiKey: string;
  geminiApiKey: string;
  claudeApiKey: string;
  glmApiKey: string;

  wordpressUrl: string;
  wordpressUsername: string;
  wordpressAppPassword: string;

  githubToken: string;
  githubRepo: string;
  githubPublishType: GitHubPublishType;

  youtubeClientId: string;
  youtubeClientSecret: string;
  youtubeRefreshToken: string;
}

export const DEFAULT_SETTINGS: ContentPublisherSettings = {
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
  youtubeRefreshToken: "",
};
