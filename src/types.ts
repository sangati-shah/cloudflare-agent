export interface InstagramWebhook {
  entry?: {
    messaging?: {
      sender: { id: string };
      message?: { text?: string };
    }[];
  }[];
}

export interface MessagingEvent {
  senderId: string;
  text: string;
}

export interface Env {
  WEBHOOK_VERIFY_TOKEN: string;
  INSTAGRAM_ACCESS_TOKEN: string;
  AI: Ai; // Cloudflare AI binding
}

