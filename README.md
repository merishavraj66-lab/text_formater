# SayIt / Cadence — Hybrid AI Messaging Workflow Engine

<p align="center">
  <a href="https://dazzling-biscuit-bd3214.netlify.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/merishavraj66-lab/text_formater">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repo" />
  </a>
  <img src="https://img.shields.io/badge/AI%20Engine-Groq%20Cloud%20API-F55036?style=for-the-badge" alt="Groq Cloud API" />
  <img src="https://img.shields.io/badge/Backend-Netlify%20Functions-222222?style=for-the-badge&logo=netlify" alt="Netlify Functions" />
</p>

**SayIt / Cadence** is a zero-configuration, web-based AI text formatter and messaging workflow engine built for fast, culturally aware, human-sounding communication. Open the link, describe your situation, and get three ready-to-send drafts instantly—**no API keys, logins, or local setup required.**

---

## Direct Links

* **Live Web App (Instant Access):** https://dazzling-biscuit-bd3214.netlify.app/
* **Source Code Repository:** https://github.com/merishavraj66-lab/text_formater
* **Serverless Proxy Function:** https://github.com/merishavraj66-lab/text_formater/blob/main/netlify/functions/chat.js
* **Netlify Redirect Config:** https://github.com/merishavraj66-lab/text_formater/blob/main/netlify.toml
* **Author Blog:** https://rishavraj-vit.blogspot.com

---

## Key Features

* **Zero-Config Live AI:** Visitors immediately connect to **Groq Cloud API** (`openai/gpt-oss-20b` / `qwen/qwen3.8-27b`) via a secure server-side proxy—no API key prompts.
* **Three Distinct Drafts Every Time:** Generates three tailored options simultaneously (`Option A: Primary Balanced`, `Option B: Crisp & Busy-Reader Ready`, and `Option C: Alternate Tone`).
* **Recipient & Cultural Dialect Controls:** Switch seamlessly between `Official / Professor / Boss`, `Colleague / Teammate`, `Close Friend`, and `Group Chat`, plus regional dialect tuning (e.g., Indian Formal).
* **Tactile Dials & Guardrails:** Fine-tune **Warmth** and **Length** with live toggles for natural contractions, AI-cliché purging, owning the inconvenience, and low-pressure exits.
* **One-Click Refinement & Export:** Built-in quick actions (`Make Shorter`, `Softer Tone`, `Day +2 Nudge`, `Copy`, `Mail`, and `WhatsApp`).
* **Built-In Offline Fallback:** Automatically falls back to local smart rules if the network or API is unreachable.
* **Custom Model Support (Local Dev):** Supports connecting a custom OpenAI-compatible endpoint or local Ollama instance (`http://localhost:11434/v1/chat/completions`) when running locally.

---

## Architecture & Security

To keep API credentials safe while allowing public visitors to use live AI features for free, the frontend never touches the private Groq API key.

```text
┌────────────────────────────────────┐
│  Visitor's Browser (index.html)    │
│  • Sends prompt + model name only  │
│  • Zero API keys exposed in client │
└─────────────────┬──────────────────┘
                  │ POST /api/chat
                  ▼
┌────────────────────────────────────┐
│  Netlify Redirect (netlify.toml)   │
│  /api/chat → /.netlify/functions/chat
└─────────────────┬──────────────────┘
                  │
                  ▼
┌────────────────────────────────────┐
│  Serverless Proxy (chat.js)        │
│  • Reads GROQ_API_KEY from         │
│    Netlify Environment Variables   │
│  • Attaches Authorization header   │
└─────────────────┬──────────────────┘
                  │ HTTPS POST
                  ▼
┌────────────────────────────────────┐
│  Groq Cloud API                    │
│  • Generates structured drafts     │
│  • Returns JSON → UI updates live  │
└────────────────────────────────────┘
