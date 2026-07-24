# Agent OS — Build Roadmap

The living spec for turning Agent OS into a full, launchable command center.
Build in **thin, verified slices** — one running, committed feature at a time.

## Already built
- Design system in `tailwind.config.js` (CSS-var tokens) → live light/dark themes
- Collapsible sidebar + top bar + global workspace switcher, `react-router-dom`
- 10 pages: Overview, Projects, Experiments, Capture, Notes, GitHub, LinkedIn, Research, Analytics, Settings
- **Real:** GitHub live repos/commits (public API), captures+tasks store (localStorage), Obsidian vault read/write (bridge), LinkedIn refine via Claude (bridge, needs `ANTHROPIC_API_KEY` + credits)
- **⌘K command palette** — fuzzy jump to pages + fire actions

## Backlog (by ROI ÷ effort ÷ risk)
1. **Models registry** — catalog of ML models: architecture, dataset, hyperparams, checkpoints, eval scores, status, notes. New `Models` page. Later: back the top-bar switcher with it so selecting a model scopes Experiments/Overview.
2. **SQLite persistence** — stand up a `better-sqlite3` backend + swap `src/data/*` off localStorage/mock behind the same function shapes. Foundational; do before more state piles up.
3. **Experiment compare + leaderboard** — multi-run compare + sortable leaderboard on the Experiments page.
4. **Job pipeline kanban** — applied → interviewing → offer board on Projects.
5. **Global search + notifications feed** — search across notes/projects/experiments/models/repos; unified activity bell.
6. **Chat-with-your-OS (RAG)** — retrieval over Obsidian notes + projects. Blocked on API credits; stub UI, wire the call later.
7. **Tauri desktop packaging** — launch Agent OS as a real app instead of `npm run dev`. Do last (new toolchain).

## Design tokens (authoritative — in `tailwind.config.js`, no raw hex in components)
bg `#0A0B0E` · surface `#131519` · surface-2 `#1B1E24` · border `#262A31` ·
text `#ECEDEE` · muted `#9BA1A6` · faint `#6B7076` · accent `#6366F1` /
hover `#818CF8` / soft `rgba(99,102,241,0.12)` · success `#34D399` ·
warning `#FBBF24` · danger `#F87171` · info `#38BDF8`.
Chart series: `#6366F1`, `#22D3EE`, `#34D399`, `#FBBF24`, `#FB7185`.
Fonts: Inter (UI) + JetBrains Mono (metrics/code).

## Conventions
- Pages read `src/data/*` behind clean functions — swap mock → localStorage → DB → MCP without touching components.
- `src/core/router.js` intent contract stays stable.
- Each MCP bridge owns one service; keys live server-side, never in the browser.
- Small commits; verify `npm run dev` after each slice.
