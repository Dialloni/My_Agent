// Workspaces = the model/project contexts the TopBar switcher picks between.
// A workspace id is the projectId every other dataset tags its rows with.
const WORKSPACES = [
  { id: "thesis", name: "Senior Thesis — Efficient Transformers", kind: "ml" },
  { id: "gando", name: "Gando AI — African-language app builder", kind: "personal" },
  { id: "dl-final", name: "CS-GY Deep Learning — Final", kind: "course" },
  { id: "jobhunt", name: "Job Hunt — ML Engineer / Research", kind: "job" },
];

export function getWorkspaces() {
  return WORKSPACES;
}

// Shared filter: rows whose projectId is in scope of the active workspace.
export function scoped(rows, activeId) {
  if (!activeId || activeId === "all") return rows;
  return rows.filter((r) => r.projectId === activeId);
}
