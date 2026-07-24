import { scoped } from "./workspaces.js";

// Mock projects. Swap this array for a real `projects` MCP call later — keep the shape.
const PROJECTS = [
  {
    id: "thesis", projectId: "thesis", name: "Senior Thesis — Efficient Transformers",
    kind: "ml", status: "active", progress: 42, updatedAt: "2026-07-23",
    tasks: [
      { id: "t1", title: "Run ablation on attention heads", done: false, due: "2026-07-28" },
      { id: "t2", title: "Write related-work section", done: true },
      { id: "t3", title: "Reproduce baseline numbers", done: false },
    ],
  },
  {
    id: "dl-final", projectId: "dl-final", name: "CS-GY Deep Learning — Final Project",
    kind: "course", status: "active", progress: 65, updatedAt: "2026-07-22",
    tasks: [
      { id: "t4", title: "Submit proposal", done: true },
      { id: "t5", title: "Baseline model", done: false, due: "2026-07-25" },
    ],
  },
  {
    id: "gando", projectId: "gando", name: "Gando AI — African-language app builder",
    kind: "personal", status: "active", progress: 40, updatedAt: "2026-07-23",
    tasks: [
      { id: "g1", title: "Move Gemini keys server-side (proxy)", done: false, due: "2026-07-26" },
      { id: "g2", title: "Adlam/Pulaar prompt templates", done: false },
      { id: "g3", title: "MVP app-builder flow", done: true },
    ],
  },
  {
    id: "jobhunt", projectId: "jobhunt", name: "Job Hunt — ML Engineer / Research",
    kind: "job", status: "blocked", progress: 30, updatedAt: "2026-07-23",
    tasks: [
      { id: "t6", title: "Apply: Anthropic (referral)", done: false, due: "2026-07-24" },
      { id: "t7", title: "Polish portfolio site", done: false },
      { id: "t8", title: "Mock interview — systems", done: true },
    ],
  },
];

export function getProjects(activeId) {
  return scoped(PROJECTS, activeId);
}

export function projectStats(activeId) {
  const p = getProjects(activeId);
  const tasks = p.flatMap((x) => x.tasks);
  return {
    count: p.length,
    openTasks: tasks.filter((t) => !t.done).length,
    avgProgress: p.length ? Math.round(p.reduce((s, x) => s + x.progress, 0) / p.length) : 0,
  };
}
