# 💬 Claude Chat App

A clean, dark-themed Claude chat interface — zero dependencies, pure HTML/CSS/JS.

## Features

- Multi-turn conversation with full history
- Basic markdown rendering (code blocks, inline code, bold)
- Auto-resizing textarea
- Typing indicator animation
- Responsive, mobile-friendly

## Setup

1. Open `index.html`
2. Replace `YOUR_ANTHROPIC_API_KEY_HERE` with your key
3. Open in browser

> ⚠️ **For production:** Never put API keys in client-side JS. Run a simple backend proxy (see `server-example.js`).

## Backend Proxy (Recommended)

```bash
node server-example.js
# Then open http://localhost:3000
```

The proxy keeps your API key server-side and adds rate limiting.

## What This Demonstrates

- Claude API `/v1/messages` endpoint
- Multi-turn conversation via `messages` history array
- Streaming (see `streaming-version/` branch)
- Clean system prompt architecture
