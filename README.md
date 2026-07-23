# Agent OS

Personal AI command center — **one screen, one voice, many hands.**
Capture a thought (voice or text) → a router decides what it is → the right integration acts on it → everything surfaces on one dashboard.

Built by Diallo (NYU '26, ML). Full design in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Quick start

```bash
# 1. dashboard (the Face + Brain)
cd dashboard
npm install
npm run dev            # → http://localhost:5173

# 2. obsidian bridge (the one real integration) — separate terminal
cd mcp-servers/obsidian
OBSIDIAN_VAULT_PATH="/path/to/your/vault" npm start   # → :8787
```

The dashboard proxies `/api` to the bridge, so notes you capture land as real `.md` files in your vault. The bridge is optional — every page renders on mock data without it.

## The three layers

| Layer | Where | What |
|-------|-------|------|
| **Face** | `dashboard/` | React + Vite + Tailwind. What you look at. |
| **Brain** | `dashboard/src/core/router.js` | Capture → intent router → dispatch. |
| **Hands** | `mcp-servers/*` | One server per external service. |

## Dashboard

Multi-page command center (`react-router-dom`) with a collapsible sidebar and a top bar carrying a global **model/project switcher** (scopes every page), a quick-capture input, and a theme toggle.

**Pages:** Overview · Projects · Experiments · Capture · Notes · GitHub · LinkedIn · Research · Analytics · Settings.

- **Design tokens** live in `tailwind.config.js` as CSS variables (`src/index.css`) → live **light / dark** themes, no hardcoded hex in components.
- **Charts** via `recharts`; **icons** via `lucide-react`; fonts **Inter + JetBrains Mono** (self-hosted `@fontsource`).
- Pages read from `dashboard/src/data/*` behind clean functions, so real MCP calls drop in later without touching components.

```
dashboard/src/
  components/   Sidebar, TopBar, ModelSwitcher, Card, PageHeader, StatCard, Table, Tag, StatusDot, ChartKit
  context/      AppContext — theme + active workspace
  core/         router.js — keyword intent classifier
  data/         mock datasets + obsidian client (swap for MCP later)
  pages/        the 10 pages
  lib/          theme helpers, chart series
```

## MCP servers (`mcp-servers/`)

One folder per external service. Only **obsidian** is implemented; the rest are stubs.

| Server | Owns | Status |
|--------|------|--------|
| `obsidian` | Vault notes | ✅ `create_note` / `append_note` / `search_notes` over an HTTP bridge |
| `github` · `linkedin` · `experiments` · `projects` · `notebooklm` · `analytics` | one service each | stub |

Why HTTP, not stdio MCP: the dashboard is browser JS and can't speak MCP stdio. The bridge exposes the same `vault.js` logic over `/api`; a stdio MCP wrapper can reuse it later. Test it: `cd mcp-servers/obsidian && npm test`.

## Layout

```
dashboard/     React + Vite + Tailwind (Face + Brain)
mcp-servers/   one folder per integration (Hands)
shared/        types shared across everything
docs/          architecture
```

## Roadmap

- **Phase 1 (MVP):** dashboard · capture · Obsidian sync · project/job tracker · daily brief ← *here*
- **Phase 2:** voice (Web Speech + TTS) · experiments (W&B) · GitHub · LinkedIn · arXiv queue · analytics
- **Phase 3:** testing, hardening, deploy
