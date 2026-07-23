# mcp-server: obsidian

Writes captured notes to a real Obsidian vault. Owns exactly one service (the vault).

## Files
- `vault.js` — core fs logic: `createNote`, `appendNote`, `searchNotes`. Vault-path in, no transport.
- `server.js` — tiny HTTP bridge (no deps) so the browser dashboard can reach `vault.js`.
- `vault.test.js` — runnable check (`node --test`).

Why HTTP, not stdio MCP: the dashboard is browser JS and can't speak MCP stdio. The bridge
exposes the same `vault.js` logic over `/api`; a stdio MCP wrapper can reuse `vault.js` later.

## Setup
Create `.env` (never commit it) or export directly:
```
OBSIDIAN_VAULT_PATH=/Users/you/Documents/Second Brain   # your vault folder — required
OBSIDIAN_PORT=8787                                       # optional, must match vite proxy
```

## Run
```bash
cd mcp-servers/obsidian
OBSIDIAN_VAULT_PATH="/path/to/vault" npm start   # bridge on :8787
npm test                                          # verify vault logic
```
Then run the dashboard (`cd dashboard && npm run dev`). Vite proxies `/api` → `:8787`.
Type in Capture → router sends note intents here → a `.md` appears in the vault.

## HTTP API
- `POST /api/notes` `{title, body}` → `{path}`
- `POST /api/notes/append` `{title, body}` → `{path}`
- `GET  /api/notes/search?q=` → `{results:[{title,path}]}`
