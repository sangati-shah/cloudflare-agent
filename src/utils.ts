import type { InstagramWebhook, MessagingEvent } from "./types";

export function parseWebhook(body: InstagramWebhook): MessagingEvent | null {
  try {
    const entry = body.entry?.[0];
    const change = entry?.messaging?.[0];
    if (!change?.message?.text) return null;

    return {
      senderId: change.sender.id,
      text: change.message.text
    };
  } catch {
    return null;
  }
}
