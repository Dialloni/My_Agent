import { scoped } from "./workspaces.js";

// ML model registry — the catalog the dashboard is really about.
// Swap this array for a real registry (SQLite / MLflow) later; keep the shape.
const MODELS = [
  {
    id: "m1", projectId: "thesis", name: "transformer-ablation-v3",
    architecture: "Efficient Transformer · block-sparse attention",
    dataset: "thesis-eval-v2 (long-doc QA)", status: "running",
    params: { lr: "3e-4", batch: 32, heads: 8, layers: 12, seq_len: 4096 },
    checkpoints: ["ckpt-6800", "ckpt-7200 (best)"],
    evals: [{ metric: "val_acc", value: 0.913 }, { metric: "params", value: "41M" }],
    notes: "Dropping 30% of heads costs <1% val_acc. Best checkpoint at step 7200.",
    updatedAt: "2026-07-23",
  },
  {
    id: "m2", projectId: "thesis", name: "baseline-resnet",
    architecture: "ResNet-50", dataset: "CIFAR-100", status: "done",
    params: { lr: "1e-3", batch: 128, epochs: 90 },
    checkpoints: ["ckpt-final"],
    evals: [{ metric: "val_acc", value: 0.887 }, { metric: "params", value: "25M" }],
    notes: "Reference baseline for the thesis ablation table.",
    updatedAt: "2026-07-22",
  },
  {
    id: "m3", projectId: "dl-final", name: "cnn-augment-v2",
    architecture: "CNN + RandAugment + mixup", dataset: "CIFAR-100", status: "running",
    params: { lr: "5e-4", batch: 256, epochs: 120 },
    checkpoints: ["ckpt-4400"],
    evals: [{ metric: "val_acc", value: 0.842 }],
    notes: "DL final project. Log runs to the experiments tracker.",
    updatedAt: "2026-07-23",
  },
  {
    id: "m4", projectId: "thesis", name: "longformer-repro",
    architecture: "Longformer · sliding-window + global attention", dataset: "thesis-eval-v2",
    status: "blocked",
    params: { lr: "3e-4", batch: 16, window: 512, seq_len: 4096 },
    checkpoints: [],
    evals: [{ metric: "val_acc", value: 0.890 }],
    notes: "Reproduction for related-work comparison. Blocked on OOM at seq_len 4096.",
    updatedAt: "2026-07-21",
  },
];

export function getModels(activeId) {
  return scoped(MODELS, activeId);
}
