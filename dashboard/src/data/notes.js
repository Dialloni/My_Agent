import { scoped } from "./workspaces.js";

// Mock notes so the page renders fully offline. When the obsidian bridge is
// running, searchVault() returns REAL vault hits on top of these.
const NOTES = [
  { id: "n1", projectId: "thesis", title: "sparse attention for long docs",
    body: "Idea: block-sparse attention keeps O(n) memory. Compare against Longformer sliding window. Try on the thesis eval set." },
  { id: "n2", projectId: "thesis", title: "ablation notes",
    body: "Dropping 30% of attention heads costs <1% val_acc. Worth a figure in the related-work section." },
  { id: "n3", projectId: "dl-final", title: "cnn augment ideas",
    body: "RandAugment + mixup for the DL final. Log runs to the experiments tracker." },
  { id: "n4", projectId: "jobhunt", title: "interview prep — systems",
    body: "Review: sharding, KV-cache, throughput vs latency. Mock with a friend this weekend." },
];

export function getNotes(activeId, query = "") {
  const q = query.trim().toLowerCase();
  return scoped(NOTES, activeId).filter(
    (n) => !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
  );
}

// Live vault search via the obsidian bridge. Returns [] if the bridge is down.
export async function searchVault(query) {
  try {
    const res = await fetch(`/api/notes/search?q=${encodeURIComponent(query || "")}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map((r) => ({ title: r.title, path: r.path }));
  } catch {
    return [];
  }
}
