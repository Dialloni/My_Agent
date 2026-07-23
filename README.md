# Agent OS

Personal AI command center — one screen, one voice, many hands.
See `docs/ARCHITECTURE.md` for the full design.

## Quick start (dashboard)
```bash
cd dashboard
npm install
npm run dev
```
Open the printed localhost URL.

## Layout
- `dashboard/` — React + Vite + Tailwind (the Face) + core router (the Brain)
- `mcp-servers/` — one folder per integration (the Hands)
- `shared/` — types shared across everything
- `docs/` — architecture

## Roadmap
- **Phase 1 (MVP):** dashboard · capture · Obsidian sync · project/job tracker · daily brief
- **Phase 2:** voice · experiments · GitHub · LinkedIn · arXiv queue · analytics
- **Phase 3:** testing, hardening, deploy
