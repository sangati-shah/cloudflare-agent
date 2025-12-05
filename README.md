# Instagram DM AI Agent (Cloudflare Workers)

A Instagram DM assistant built using:

- **Cloudflare Workers**
- **Cloudflare AI (Llama 3.1)**
- **Meta Instagram Graph API**

The agent listens for Instagram DM events, generates an AI response, and replies instantly.

---

## 🚀 Features

- Handles Instagram webhook verification
- Reads DM messages
- Generates responses using Cloudflare AI
- Sends replies through Instagram Graph API

---

## 🧩 Setup

### 1. Install Wrangler
npm install -g wrangler


### 2. Add your secrets
wrangler secret put INSTAGRAM_ACCESS_TOKEN
wrangler secret put WEBHOOK_VERIFY_TOKEN


### 3. Deploy worker
wrangler deploy

### 4. Add webhook in Meta App Dashboard
Webhook URL: https://<your-worker>.workers.dev/

## 🗂 Folder Structure
src/
index.ts # main worker logic
instagram.ts # send DM replies via Graph API
ai.ts # Cloudflare AI wrapper
utils.ts # webhook parsing helper
types.ts # minimal webhook typings

## 🧠 How it Works

1. Instagram sends a webhook POST when someone messages your IG account.  
2. Worker extracts sender + message.  
3. Cloudflare AI generates a natural-language reply.  
4. Worker sends the reply back to the user via Graph API.  

## 📌 Notes
To receive DM events, your Instagram account must be:

- A **Professional** (Creator or Business) account
- Connected to a **Facebook Page**
- Approved with **Instagram Graph API** Webhooks


## 🙌 Enjoy your new AI agent!
This project is intentionally short and readable



