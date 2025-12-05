import { sendInstagramMessage } from "./instagram";
import { generateAIReply } from "./ai";
import { parseWebhook } from "./utils";
import type { InstagramWebhook, Env } from "./types";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // --- Meta Webhook Verification ---
    if (request.method === "GET") {
      if (url.searchParams.get("hub.verify_token") === env.WEBHOOK_VERIFY_TOKEN) {
        return new Response(url.searchParams.get("hub.challenge"));
      }
      return new Response("Invalid verify token", { status: 403 });
    }

    // --- Handle Instagram Webhook Events ---
    if (request.method === "POST") {
      const body = await request.json() as InstagramWebhook;
      const event = parseWebhook(body);
      if (!event) return new Response("No message found", { status: 200 });

      const aiReply = await generateAIReply(event.text, env);
      await sendInstagramMessage(event.senderId, aiReply, env);

      return new Response("OK", { status: 200 });
    }

    return new Response("Instagram Agent Running");
  }
};
