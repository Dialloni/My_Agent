// Local persistence for the things the user actually does: captures + task state.
// No backend — survives reload via localStorage. React subscribes via useSyncExternalStore.
import { useSyncExternalStore } from "react";

const CAP_KEY = "agent-os-captures";
const TASK_KEY = "agent-os-tasks";

// ---- captures ----
function loadCaptures() {
  try { return JSON.parse(localStorage.getItem(CAP_KEY)) || null; } catch { return null; }
}

// Seed a few examples on first run so the dashboard isn't empty; real captures append.
const SEED = [
  { id: 1, text: "idea: sparse attention for long docs", intent: "note", server: "obsidian", projectId: "thesis", at: "2026-07-23T10:42:00Z" },
  { id: 2, text: "push my latest code to the repo", intent: "code", server: "github", projectId: "thesis", at: "2026-07-23T09:15:00Z" },
  { id: 3, text: "todo: finish portfolio site", intent: "task", server: "projects", projectId: "jobhunt", at: "2026-07-22T16:03:00Z" },
];

let captures = loadCaptures() ?? SEED;
const capSubs = new Set();

function saveCaptures() {
  try { localStorage.setItem(CAP_KEY, JSON.stringify(captures)); } catch {}
  capSubs.forEach((f) => f());
}

export function addCapture({ text, intent, server, projectId }) {
  captures = [{ id: Date.now(), text, intent, server, projectId: projectId || null, at: new Date().toISOString() }, ...captures].slice(0, 200);
  saveCaptures();
}

export function getCaptures() {
  return captures;
}

export function useCaptures() {
  return useSyncExternalStore(
    (cb) => { capSubs.add(cb); return () => capSubs.delete(cb); },
    () => captures
  );
}

// ---- agent-added tasks (things you command the agent to remember) ----
const ADDED_KEY = "agent-os-added-tasks";
let addedTasks = (() => { try { return JSON.parse(localStorage.getItem(ADDED_KEY)) || []; } catch { return []; } })();
const addedSubs = new Set();

export function addTask({ title, projectId = null }) {
  addedTasks = [{ id: Date.now(), title, projectId, done: false, at: new Date().toISOString() }, ...addedTasks].slice(0, 100);
  try { localStorage.setItem(ADDED_KEY, JSON.stringify(addedTasks)); } catch {}
  addedSubs.forEach((f) => f());
}

export function getAddedTasks() {
  return addedTasks;
}

export function useAddedTasks() {
  return useSyncExternalStore(
    (cb) => { addedSubs.add(cb); return () => addedSubs.delete(cb); },
    () => addedTasks
  );
}

// ---- task done-state overrides (projectId-agnostic, keyed by task id) ----
function loadTasks() {
  try { return JSON.parse(localStorage.getItem(TASK_KEY)) || {}; } catch { return {}; }
}

let taskOverrides = loadTasks();
const taskSubs = new Set();

export function toggleTask(id, done) {
  taskOverrides = { ...taskOverrides, [id]: done };
  try { localStorage.setItem(TASK_KEY, JSON.stringify(taskOverrides)); } catch {}
  taskSubs.forEach((f) => f());
}

export function useTaskOverrides() {
  return useSyncExternalStore(
    (cb) => { taskSubs.add(cb); return () => taskSubs.delete(cb); },
    () => taskOverrides
  );
}
