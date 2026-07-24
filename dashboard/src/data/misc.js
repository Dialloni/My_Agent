import { scoped } from "./workspaces.js";

// --- Daily brief -----------------------------------------------------------
export function getBrief(activeId) {
  const all = [
    { projectId: "jobhunt", label: "Due tomorrow", detail: "Apply: Anthropic (referral) — Job Hunt", tone: "due" },
    { projectId: "thesis", label: "Last result", detail: "transformer-ablation-v3 hit 91.3% val_acc (running)", tone: "result" },
    { projectId: "thesis", label: "Ship today", detail: "Finish attention-head ablation, log to W&B", tone: "focus" },
  ];
  return scoped(all, activeId);
}

// --- Recent captures (Overview + Capture seed) -----------------------------
export function getRecentCaptures(activeId) {
  const all = [
    { id: "c1", projectId: "thesis", text: "idea: sparse attention for long docs", intent: "note", server: "obsidian", at: "10:42" },
    { id: "c2", projectId: "thesis", text: "push my latest code to the repo", intent: "code", server: "github", at: "09:15" },
    { id: "c3", projectId: "jobhunt", text: "todo: finish portfolio site", intent: "task", server: "projects", at: "08:03" },
  ];
  return scoped(all, activeId);
}

// --- GitHub ----------------------------------------------------------------
export function getRepos(activeId) {
  const all = [
    { id: "r1", projectId: "thesis", name: "efficient-transformers", pushes: 42, issues: 3, lang: "Python" },
    { id: "r2", projectId: "dl-final", name: "dl-final-project", pushes: 17, issues: 1, lang: "Python" },
    { id: "r3", projectId: "jobhunt", name: "portfolio-site", pushes: 9, issues: 2, lang: "TypeScript" },
  ];
  return scoped(all, activeId);
}

export function getIssues(activeId) {
  const all = [
    { id: "i1", projectId: "thesis", repo: "efficient-transformers", title: "OOM at seq_len 4096", state: "open" },
    { id: "i2", projectId: "thesis", repo: "efficient-transformers", title: "Add gradient checkpointing", state: "open" },
    { id: "i3", projectId: "jobhunt", repo: "portfolio-site", title: "Mobile nav overlaps hero", state: "open" },
  ];
  return scoped(all, activeId);
}

// --- LinkedIn drafts (draft → refine → post) -------------------------------
export function getDrafts(activeId) {
  const all = [
    { id: "d1", projectId: "thesis", stage: "draft", title: "What I learned building efficient attention",
      body: "Spent the week on attention-head ablations. Turns out you can drop 30% of heads with <1% val_acc loss…" },
    { id: "d2", projectId: "jobhunt", stage: "refine", title: "Open to ML Engineer / Research roles",
      body: "Graduating NYU '26. Looking for teams working on efficient training and long-context models." },
  ];
  return scoped(all, activeId);
}

// --- Research (NotebookLM) --------------------------------------------------
export function getSources(activeId) {
  const all = [
    { id: "s1", projectId: "thesis", title: "FlashAttention-2", kind: "arXiv", url: "https://arxiv.org/abs/2307.08691", summary: "IO-aware exact attention; ~2x faster than v1 via better work partitioning." },
    { id: "s2", projectId: "thesis", title: "Longformer", kind: "arXiv", url: "https://arxiv.org/abs/2004.05150", summary: "Sliding-window + global attention scales linearly with sequence length." },
    { id: "s3", projectId: "dl-final", title: "Deep Residual Learning", kind: "paper", url: "https://arxiv.org/abs/1512.03385", summary: "Residual connections let very deep CNNs train without degradation." },
  ];
  return scoped(all, activeId);
}

// --- Analytics -------------------------------------------------------------
export function getProductivity(activeId) {
  // captures + commits per day, filtered when a workspace scopes it.
  const base = [
    { day: "Mon", captures: 5, commits: 3 },
    { day: "Tue", captures: 8, commits: 6 },
    { day: "Wed", captures: 4, commits: 2 },
    { day: "Thu", captures: 9, commits: 7 },
    { day: "Fri", captures: 6, commits: 5 },
    { day: "Sat", captures: 2, commits: 1 },
    { day: "Sun", captures: 3, commits: 2 },
  ];
  if (!activeId || activeId === "all") return base;
  // deterministic per-workspace scaling so filtering visibly changes the chart
  const factor = { thesis: 0.6, "dl-final": 0.3, jobhunt: 0.25 }[activeId] ?? 1;
  return base.map((d) => ({ ...d, captures: Math.round(d.captures * factor), commits: Math.round(d.commits * factor) }));
}

export function getIntentBreakdown(activeId) {
  const base = [
    { name: "note", value: 24 }, { name: "task", value: 16 },
    { name: "code", value: 12 }, { name: "post", value: 5 }, { name: "paper", value: 8 },
  ];
  if (!activeId || activeId === "all") return base;
  const factor = { thesis: 0.6, "dl-final": 0.3, jobhunt: 0.25 }[activeId] ?? 1;
  return base.map((d) => ({ ...d, value: Math.max(1, Math.round(d.value * factor)) }));
}
