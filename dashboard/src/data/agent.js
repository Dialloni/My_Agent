// Agentic layer: command Agent OS to DO something. The local brain (Ollama)
// picks a tool + args as JSON; we execute it locally. Bounded + safe — the only
// side effects are writing a note to your vault or adding a task. No cloud.
import { createNote } from "./obsidian.js";
import { buildContext } from "./ollama.js";
import { addTask } from "../lib/store.js";
import { speak } from "../lib/voice.js";

const MODEL = "llama3.2:latest";

const SYSTEM = `You are Agent OS's action router for Diallo (NYU '26 ML student).
Given a command, respond with ONE JSON object and nothing else:
{"tool":"create_note","args":{"title":"short title","body":"the full note content"}}  — write a note to his Obsidian vault
{"tool":"add_task","args":{"title":"the task"}}  — add a to-do item
{"tool":"answer","args":{"text":"a short spoken answer"}}  — for questions, or when no action fits
For create_note, actually write useful body content based on the command and the context.
Keep titles short. Output only the JSON object.`;

// Pull the first {...} JSON object out of a model reply (tolerates prose/fences).
function extractJson(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try { return JSON.parse(text.slice(start, end + 1)); } catch { return null; }
}

async function classify(command, activeId) {
  // No format:"json" — grammar-constrained decoding stalls on llama3.2. We ask
  // for JSON in the prompt and parse leniently instead (fast + reliable).
  const res = await fetch("/ollama/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      messages: [
        { role: "system", content: `${SYSTEM}\n\nCONTEXT:\n${buildContext(activeId)}` },
        { role: "user", content: command },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Ollama ${res.status} — is it running?`);
  const data = await res.json();
  const plan = extractJson(data.message?.content || "");
  // Fallback: if the model didn't return usable JSON, treat the reply as an answer.
  return plan || { tool: "answer", args: { text: data.message?.content?.trim() || "I couldn't parse that." } };
}

// Returns { tool, summary, speak } — summary shown, speak read aloud.
export async function runCommand(command, activeId = "all") {
  const plan = await classify(command, activeId);
  const args = plan.args || {};
  switch (plan.tool) {
    case "create_note": {
      const title = args.title || command.slice(0, 60);
      const { path } = await createNote({ title, body: args.body || title });
      const file = path.split("/").pop();
      const line = `Done. I wrote a note called “${title}” to your vault.`;
      speak(line);
      return { tool: "create_note", summary: `📝 created ${file}` };
    }
    case "add_task": {
      const title = args.title || command;
      addTask({ title, projectId: activeId === "all" ? null : activeId });
      const line = `Added a task: ${title}.`;
      speak(line);
      return { tool: "add_task", summary: `✅ added task: ${title}` };
    }
    default: {
      const text = args.text || "I couldn't figure out an action for that.";
      speak(text);
      return { tool: "answer", summary: `💬 ${text}` };
    }
  }
}
