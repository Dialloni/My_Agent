# Agent OS — Claude Code Context

Personal AI command center. **One screen, one voice, many hands.**
Owner: Diallo (NYU '26, ML). Read `docs/ARCHITECTURE.md` for the full design.

## The loop
Capture (voice/text) → Router classifies intent → MCP server acts → Dashboard shows result.
Capture is **destination-agnostic**: you dump a thought, the router decides where it goes.

## Three layers
- **Face** — `dashboard/` React + Vite + Tailwind. What you look at.
- **Brain** — `dashboard/src/core/router.js` capture + intent routing.
- **Hands** — `mcp-servers/<name>/` one folder per external service.

## Layout
```
dashboard/            React + Vite + Tailwind
  src/
    App.jsx           layout: Capture+Projects (left), Brief+Experiments (right)
    core/router.js    intent classifier (regex now, model call later)
    panels/           Capture, Projects, DailyBrief, Experiments
    data/mock.js      static demo data (projects, experiments, brief)
mcp-servers/          obsidian github linkedin experiments projects notebooklm analytics
shared/               types shared across everything
docs/ARCHITECTURE.md  full design
```

## Current status (Phase 1 MVP)
**Working:**
- Dashboard shell renders. Run: `cd dashboard && npm install && npm run dev` → localhost:5173.
- `router.js` — 6 keyword regex rules classify text → pick server. Defaults to obsidian (never lose a capture).
- `Capture.jsx` — routes typed text, shows destination label, logs last 6 in React state.

**NOT built yet:**
- No MCP server is implemented — every `mcp-servers/*/` folder is a README stub.
- Router picks a destination but **does not dispatch** — the label is display-only.
- No persistence: capture log is React state, gone on refresh.
- Projects / Brief / Experiments panels read `data/mock.js` — static, not real.
- Voice (Web Speech + TTS) is Phase 2.

## Conventions
- Router lives in `router.js` (plain JS, not TS — the obsidian README saying `.ts` is stale).
- Each MCP server owns exactly ONE external service. Never reach across servers.
- Secrets via env vars only — never hardcode paths or keys. See `.env.example` per server.
- Keep files small. Match existing style (Tailwind utility classes, minimal deps).
- Don't add mock data as if it were real — wire the real source or leave it labeled.

## Next task
See `NEXT_STEP.md` — implement the `obsidian` MCP server and wire Capture to write real `.md` files to the vault. First integration that closes the loop end-to-end.
