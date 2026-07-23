# Next step — Obsidian integration

**Goal:** the Capture box writes a real `.md` file into the user's Obsidian vault.
First integration that makes the loop do something real: type a thought → a note appears in the vault.

## Scope (v1 — ruthless)
Implement ONE tool end-to-end: `create_note`. Skip `append_note` / `search_notes` until this works.

## Build

### 1. `mcp-servers/obsidian/` — the server
- Node/TypeScript MCP server.
- Reads vault path from **`OBSIDIAN_VAULT_PATH`** env var. Never hardcode. Fail loud if unset.
- Tool `create_note({ title, body })`:
  - Slugify title → `<slug>.md` (fallback to timestamp if no title).
  - Write to `$OBSIDIAN_VAULT_PATH/<slug>.md` with frontmatter (`created`, `source: agent-os`).
  - Refuse to write outside the vault dir (path-traversal guard). Return `{ path }` on success.
- Validate `OBSIDIAN_VAULT_PATH` exists and is a directory at startup.

### 2. Wire into the dashboard
- When router returns `server: "obsidian"`, Capture should actually call `create_note`, not just show the label.
- Show the returned note path in the capture log instead of the static `→ Obsidian` label.
- Handle + surface errors (vault unset, write failed) in the UI — don't swallow them.

## Definition of done
1. `OBSIDIAN_VAULT_PATH` set → type `"idea: sparse attention for long docs"` in Capture → a real `.md` file exists in the vault with that text.
2. Capture log shows the real file path.
3. Path-traversal / missing-vault cases fail safely with a visible error, no crash.
4. One runnable check (assert or minimal test) proves `create_note` writes where expected.

## Before coding
Confirm the plan with the user and ask for their `OBSIDIAN_VAULT_PATH` (their vault folder).
Do not commit the actual path or any `.env` file — only `.env.example`.
