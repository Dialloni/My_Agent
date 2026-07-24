# mcp-server: linkedin

Draft → **refine** (real, via Claude) → post. Posting stays manual — LinkedIn's
API is closed to indie apps, so you copy the finished post yourself.

## Files
- `server.js` — HTTP bridge exposing `POST /llm/refine`. Calls Claude (`claude-opus-4-8`)
  through the official `@anthropic-ai/sdk`. **The API key lives here, never in the browser.**

## Setup
Needs an Anthropic API key (get one at console.anthropic.com). Export it before starting:
```
ANTHROPIC_API_KEY=<your key>     # required for refine
LINKEDIN_PORT=8788               # optional, must match the vite proxy
```

## Run
```bash
cd mcp-servers/linkedin
ANTHROPIC_API_KEY=<your key> npm start    # bridge on :8788
```
Then run the dashboard. Vite proxies `/llm` → `:8788`. On the LinkedIn page,
"Refine with AI" rewrites the draft into a stronger post. Without a key the button
returns a clear auth error instead of crashing.

## HTTP API
- `POST /llm/refine` `{title, body}` → `{body}` — the refined post text.
