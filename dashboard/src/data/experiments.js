import { scoped } from "./workspaces.js";

// step-wise metric history per run, for the metric-over-time chart.
const RUNS = [
  {
    id: "e1", projectId: "thesis", name: "transformer-ablation-v3", metric: "val_acc",
    value: 0.913, status: "running", updatedAt: "2026-07-23T14:02:00Z",
    history: [0.62, 0.74, 0.81, 0.86, 0.89, 0.905, 0.913],
  },
  {
    id: "e2", projectId: "thesis", name: "baseline-resnet", metric: "val_acc",
    value: 0.887, status: "done", updatedAt: "2026-07-22T19:40:00Z",
    history: [0.60, 0.71, 0.79, 0.83, 0.86, 0.877, 0.887],
  },
  {
    id: "e3", projectId: "thesis", name: "lr-sweep-cosine", metric: "loss",
    value: 0.204, status: "failed", updatedAt: "2026-07-22T08:11:00Z",
    history: [1.9, 1.2, 0.8, 0.5, 0.34, 0.26, 0.204],
  },
  {
    id: "e4", projectId: "dl-final", name: "cnn-augment-v2", metric: "val_acc",
    value: 0.842, status: "running", updatedAt: "2026-07-23T11:20:00Z",
    history: [0.55, 0.68, 0.74, 0.79, 0.81, 0.83, 0.842],
  },
];

export function getRuns(activeId) {
  return scoped(RUNS, activeId);
}

// [{ step, <runName>: value, ... }] for a multi-line metric-over-time chart.
export function metricSeries(activeId) {
  const runs = getRuns(activeId).filter((r) => r.metric === "val_acc");
  const steps = Math.max(0, ...runs.map((r) => r.history.length));
  return Array.from({ length: steps }, (_, i) => {
    const row = { step: i + 1 };
    runs.forEach((r) => { if (r.history[i] != null) row[r.name] = r.history[i]; });
    return row;
  });
}

export function runNames(activeId) {
  return getRuns(activeId).filter((r) => r.metric === "val_acc").map((r) => r.name);
}
