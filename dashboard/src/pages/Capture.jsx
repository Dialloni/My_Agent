import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import { route } from "../core/router.js";
import { createNote } from "../data/obsidian.js";
import { addCapture } from "../lib/store.js";
import MicButton from "../components/MicButton.jsx";
import { maybeAnswer, speak } from "../lib/voice.js";
import { askBrain } from "../data/ollama.js";
import { useApp } from "../context/AppContext.jsx";

const DEST_LABEL = {
  github: "GitHub", linkedin: "LinkedIn", notebooklm: "NotebookLM",
  projects: "Project tracker", obsidian: "Obsidian", null: "Ask Agent OS",
};

export default function Capture() {
  const { activeId } = useApp();
  const [text, setText] = useState("");
  const [log, setLog] = useState([]);

  function update(id, patch) {
    setLog((cur) => cur.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  function submit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    // "what's the update?" → agent speaks your status back instead of capturing.
    if (maybeAnswer(value, activeId)) {
      setLog((cur) => [{ id: Date.now(), text: value, intent: "question", server: null, status: "spoken" }, ...cur].slice(0, 12));
      setText("");
      return;
    }
    const id = Date.now();
    const { intent, server } = route(value);
    setText("");
    // A question → ask the local brain (Ollama), speak the answer.
    if (intent === "question") {
      setLog((cur) => [{ id, text: value, intent, server: null, status: "thinking" }, ...cur].slice(0, 12));
      askBrain(value, activeId)
        .then((answer) => { update(id, { status: "answered", answer }); speak(answer); })
        .catch((err) => update(id, { status: "error", error: err.message }));
      return;
    }
    setLog((cur) => [{ id, text: value, intent, server, status: "routed" }, ...cur].slice(0, 12));
    addCapture({ text: value, intent, server }); // persist — feeds Overview + Analytics
    if (server === "obsidian") {
      update(id, { status: "saving" });
      createNote({ title: value, body: value })
        .then(({ path }) => update(id, { status: "done", path }))
        .catch((err) => update(id, { status: "error", error: err.message }));
    }
  }

  function dest(i) {
    if (i.status === "spoken") return "🔊 spoke your update";
    if (i.status === "thinking") return "🧠 thinking…";
    if (i.status === "answered") return "🔊 answered";
    if (i.status === "saving") return "saving…";
    if (i.status === "error") return `⚠ ${i.error}`;
    if (i.status === "done" && i.path) return `✓ ${i.path.split("/").pop()}`;
    return `→ ${DEST_LABEL[i.server]}`;
  }

  return (
    <div>
      <PageHeader title="Capture" subtitle="Dump a thought — the router decides where it goes" />

      <Card className="mb-5">
        <form onSubmit={submit} className="flex gap-2">
          <div className="flex-1 flex items-center gap-1 bg-surface-2 border border-border rounded-nav px-2 pl-4 h-11 focus-within:border-accent/60 transition-colors duration-nav">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type, or click the mic and talk…"
              className="flex-1 bg-transparent text-sm outline-none"
            />
            <MicButton onText={setText} className="w-8 h-8" />
          </div>
          <button className="bg-accent text-bg font-semibold rounded-nav px-5 h-11 text-sm hover:bg-accent-hover transition-colors duration-nav">
            Capture
          </button>
        </form>
        <p className="text-xs text-faint mt-3">
          🎙️ Click the mic and speak — it transcribes, routes, and (for notes) writes to your Obsidian vault. Try “idea: sparse attention for long docs”.
        </p>
      </Card>

      <Card>
        <h2 className="text-section mb-3">Routing log</h2>
        {log.length === 0 && <p className="text-sm text-faint">Nothing captured yet.</p>}
        <div className="space-y-2">
          {log.map((i) => (
            <div key={i.id} className="bg-surface-2/60 border border-border rounded-lg px-3 py-2">
              <div className="flex items-center gap-3 text-sm">
                <Tag kind={i.intent}>{i.intent}</Tag>
                <span className="truncate flex-1">{i.text}</span>
                <span className="text-xs whitespace-nowrap font-medium" style={{ color: i.status === "error" ? "var(--danger)" : "var(--accent)" }}>
                  {dest(i)}
                </span>
              </div>
              {i.answer && <p className="text-sm text-muted mt-2 leading-relaxed">{i.answer}</p>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
