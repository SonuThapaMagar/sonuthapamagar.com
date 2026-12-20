export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: number;
  role: ChatRole;
  content: string;
}

export interface ChatApiResponse {
  success: boolean;
  answer?: string;
  message?: string;
}

export interface RetrievedMatch {
  section: string;
  text: string;
  score?: number;
}
