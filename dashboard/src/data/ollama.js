// The free on-device brain. Talks to Ollama on your Mac (localhost:11434),
// proxied via /ollama. No cloud, no key, no cost. Context is built from your
// own Agent OS data so it can answer "what have I built / what's next".
import { getProjects } from "./projects.js";
import { getModels } from "./models.js";
import { getNotes } from "./notes.js";
import { getCaptures } from "../lib/store.js";

const MODEL = "llama3.2:latest"; // any pulled Ollama model; llama3.2 is fast + reliable for voice

const SYSTEM = `You are Agent OS, Diallo's personal AI command center (Diallo is an NYU '26 ML student).
Answer as a concise, helpful assistant that knows his projects, ML models, and notes.
Keep answers short and spoken-friendly (2-4 sentences) — the reply is read aloud.
Use ONLY the context provided; if you don't know, say so briefly.`;

export function buildContext(activeId = "all") {
  const projects = getProjects(activeId).map((p) => {
    const open = p.tasks.filter((t) => !t.done).map((t) => t.title);
    return `- ${p.name} (${p.status}, ${p.progress}%). Open: ${open.join("; ") || "none"}`;
  });
  const models = getModels(activeId).map(
    (m) => `- ${m.name}: ${m.architecture}, best ${m.evals?.[0]?.metric} ${m.evals?.[0]?.value ?? "?"} (${m.status})`
  );
  const notes = getNotes(activeId).slice(0, 6).map((n) => `- ${n.title}`);
  const captures = getCaptures().slice(0, 6).map((c) => `- ${c.text}`);
  return [
    "PROJECTS:", ...projects,
    "\nML MODELS:", ...models,
    "\nNOTES:", ...notes,
    "\nRECENT CAPTURES:", ...captures,
  ].join("\n");
}

export async function askBrain(question, activeId = "all") {
  const res = await fetch("/ollama/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      messages: [
        { role: "system", content: `${SYSTEM}\n\nCONTEXT:\n${buildContext(activeId)}` },
        { role: "user", content: question },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Ollama ${res.status} — is it running? (ollama serve)`);
  const data = await res.json();
  return (data.message?.content || "").trim();
}

export async function brainUp() {
  try {
    const res = await fetch("/ollama/api/tags");
    return res.ok;
  } catch {
    return false;
  }
}
