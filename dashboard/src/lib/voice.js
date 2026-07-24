// Voice OUT (text-to-speech) + a free "what's the update?" answerer built from
// local data — no LLM, no key, no cost. The smart/conversational brain (answer
// anything, auto-do tasks) plugs in later behind maybeAnswer().
import { projectStats, getProjects } from "../data/projects.js";
import { getModels } from "../data/models.js";
import { getBrief } from "../data/misc.js";
import { getCaptures } from "./store.js";

export function speak(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 1.02;
  u.pitch = 1;
  window.speechSynthesis.speak(u);
}

// Is the utterance a status/brief question rather than something to capture?
export function isStatusQuery(text) {
  return /\b(update|status|brief|what('| a)?s (going on|the update|new|up)|catch me up|where (are|am) (we|i))\b/i.test(text);
}

// Compose a spoken status from real local data.
export function buildStatusSpeech(activeId = "all") {
  const s = projectStats(activeId);
  const models = getModels(activeId);
  const running = models.filter((m) => m.status === "running");
  const best = [...models].sort((a, b) => (b.evals?.[0]?.value ?? 0) - (a.evals?.[0]?.value ?? 0))[0];
  const brief = getBrief(activeId);
  const due = brief.find((b) => b.tone === "due");
  const ship = brief.find((b) => b.tone === "focus");
  const captures = getCaptures().length;

  const parts = [
    `Here's your update. You have ${s.count} active project${s.count === 1 ? "" : "s"} with ${s.openTasks} open task${s.openTasks === 1 ? "" : "s"}, averaging ${s.avgProgress} percent.`,
  ];
  if (running.length) parts.push(`${running.length} model${running.length === 1 ? " is" : "s are"} training right now.`);
  if (best) parts.push(`Your best model is ${best.name.replace(/-/g, " ")} at ${best.evals[0].value} ${best.evals[0].metric.replace("_", " ")}.`);
  if (due) parts.push(`Due soon: ${due.detail}.`);
  if (ship) parts.push(`Today, focus on: ${ship.detail}.`);
  parts.push(`You've captured ${captures} thought${captures === 1 ? "" : "s"} so far.`);
  return parts.join(" ");
}

// If the text is a status question, speak the answer and return true.
// Otherwise return false so the caller captures it as usual.
export function maybeAnswer(text, activeId = "all") {
  if (!isStatusQuery(text)) return false;
  speak(buildStatusSpeech(activeId));
  return true;
}
