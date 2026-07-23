// Agent OS — shared types. Imported by dashboard AND mcp-servers so payloads never drift.

export type Intent =
  | "note" | "task" | "code" | "post" | "paper" | "question" | "unknown";

export interface CaptureItem {
  id: string;
  text: string;
  intent: Intent;
  createdAt: string;      // ISO
  routedTo?: string;      // mcp server name
  status: "captured" | "routed" | "done" | "error";
}

export interface Project {
  id: string;
  name: string;
  kind: "ml" | "course" | "job" | "personal";
  status: "active" | "blocked" | "done";
  progress: number;       // 0..100
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  done: boolean;
  due?: string;           // ISO
}

export interface ExperimentRun {
  id: string;
  name: string;
  metric: string;         // e.g. "val_acc"
  value: number;
  status: "running" | "done" | "failed";
  updatedAt: string;
}

export interface BriefItem {
  label: string;
  detail: string;
  tone: "due" | "result" | "focus";
}
