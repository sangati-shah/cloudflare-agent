import { Env } from "./types";

export async function sendInstagramMessage(
  userId: string,
  text: string,
  env: Env
) {
  const url = `https://graph.facebook.com/v19.0/me/messages?access_token=${env.INSTAGRAM_ACCESS_TOKEN}`;

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      recipient: { id: userId },
      message: { text }
    })
  });
}
