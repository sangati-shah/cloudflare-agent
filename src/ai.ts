import { models } from "@cloudflare/ai";
import type { Env } from "./types";

export async function generateAIReply(text: string, env: Env) {
  const prompt = `You are an Instagram DM assistant. Respond naturally.\nUser: ${text}\nAssistant:`;

  const { response } = await env.AI.run(
    models["llama-3.1-8b-instruct"],
    {
      prompt,
      max_tokens: 120
    }
  );

  return response.trim();
}
