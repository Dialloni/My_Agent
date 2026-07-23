# Agent OS — Architecture (Task #1)

> Your personal AI command center. One screen, one voice, many hands.
> Owner: Diallo (NYU '26, ML) · Platform: Cowork plugin + local React dashboard

---

## 1. The idea in one sentence

Agent OS is a single command center where you **capture** a thought (voice or text), a **router** decides what it is, and the right **integration** acts on it — with everything surfaced back on one **dashboard**.

## 2. The three layers

```
┌─────────────────────────────────────────────────────────────┐
│                     FACE  —  Dashboard                       │
│   React + Tailwind. Projects · Capture · Daily Brief ·       │
│   Experiments · Analytics. This is what you look at.         │
└───────────────▲─────────────────────────────┬───────────────┘
                │ state / results             │ actions
┌───────────────┴─────────────────────────────▼───────────────┐
│                     BRAIN  —  Core                           │
│   Capture box → Intent Router → Action dispatch.             │
│   Voice (Web Speech API in, TTS out) feeds the same box.     │
└───────────────▲─────────────────────────────┬───────────────┘
                │ typed results               │ tool calls
┌───────────────┴─────────────────────────────▼───────────────┐
│                     HANDS  —  MCP Servers                    │
│   obsidian · github · linkedin · experiments · projects ·   │
│   notebooklm · analytics.  Each talks to one real service.  │
└─────────────────────────────────────────────────────────────┘
```

**Face** = the screen. **Brain** = capture + routing logic. **Hands** = MCP servers that reach into real apps. Voice is just another way to fill the capture box — it does not get its own pipeline, which keeps the system simple.

## 3. Data flow (the core loop)

1. You speak or type into the **capture box**.
2. Voice is transcribed by Web Speech API → plain text (same as typing).
3. The **Intent Router** classifies the text: is this a *note*, a *task*, a *code push*, a *post draft*, a *paper*, or a *question*?
4. Router dispatches to the matching **MCP server** with a typed payload.
5. The server acts (writes an Obsidian note, opens a GitHub issue, drafts a post…) and returns a result.
6. Dashboard updates its state; TTS reads back a short confirmation.

The key design decision: **capture is destination-agnostic.** You dump the thought; the router figures out where it goes. This is what removes friction and keeps you using it.

## 4. MCP server boundaries

Each server owns exactly one external service and exposes a small, named tool set. No server reaches into another's territory.

| Server | Owns | Core tools (v1) |
|---|---|---|
| `obsidian` | Your vault (notes) | `create_note`, `append_note`, `search_notes` |
| `projects` | Project + task board | `list_projects`, `add_task`, `update_task` |
| `github` | Repos | `push`, `create_issue`, `list_repos` |
| `linkedin` | Post pipeline | `draft_post`, `refine_post`, `publish` |
| `experiments` | W&B / custom tracker | `list_runs`, `get_metrics` |
| `notebooklm` | Research synthesis | `add_source`, `synthesize` |
| `analytics` | Productivity metrics | `rollup`, `get_stats` |

Rule of thumb: **if two features touch the same external account, they live in the same server.** If they touch different accounts, they get separate servers. This keeps auth, rate limits, and failures isolated.

## 5. Refined scope — MVP is ruthless

Additions folded in from planning: a **universal capture layer**, a **daily brief**, and a **job/application tracker** (critical for a senior year).

**Phase 1 — MVP (~2 weeks). Prove the loop end to end:**
- Command Center dashboard shell
- Universal capture box (text first, voice right after)
- Obsidian sync (the one real integration to start)
- Project + task tracker (incl. job-application board)
- Daily brief (what's due / last result / one thing to ship)

**Phase 2 (weeks 3–8) — expand the hands:**
- Voice (Web Speech + TTS) fully wired
- ML experiment tracking (W&B)
- GitHub auto-push
- LinkedIn draft → refine → post
- arXiv/paper queue → summarize → Obsidian
- Analytics dashboard

**Phase 3 — testing, hardening, deploy.**

MVP guiding principle: *a half-built OS you open every day beats a fully-specced one you abandon.* Ship the loop, then widen it.

## 6. Tech stack

- **Dashboard:** React + Vite + Tailwind (single-page, fast HMR).
- **Core/router:** TypeScript module, framework-agnostic so it can run in-browser now and move server-side later.
- **Integrations:** MCP servers (Node/TypeScript), one folder each.
- **Voice:** Web Speech API (recognition) + SpeechSynthesis (TTS), browser-native, zero install.
- **Shared types:** one `shared/` package both dashboard and servers import, so payloads never drift.

## 7. Repo structure

```
agent-os/
├── docs/
│   └── ARCHITECTURE.md        ← this file
├── dashboard/                 ← React + Vite + Tailwind (the Face)
│   ├── src/
│   │   ├── core/              ← capture box + intent router (the Brain)
│   │   ├── panels/            ← Projects, Capture, DailyBrief, Experiments
│   │   ├── data/              ← mock data now, MCP calls later
│   │   └── App.tsx
│   └── ...
├── mcp-servers/               ← the Hands (one folder per service)
│   ├── obsidian/
│   ├── projects/
│   ├── github/
│   └── ...
├── shared/                    ← types shared across dashboard + servers
│   └── types.ts
└── README.md
```

## 8. Why this order

Architecture first (Task #1) means every later feature snaps into a defined slot instead of forcing a redesign. The capture→router→server→dashboard contract is the single most important thing to get right — once it's fixed, adding a new integration is "write one server + register one intent," not "rethink the system."
