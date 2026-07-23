import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import { route } from "../core/router.js";
import { createNote } from "../data/obsidian.js";
import { addCapture } from "../lib/store.js";

const DEST_LABEL = {
  github: "GitHub", linkedin: "LinkedIn", notebooklm: "NotebookLM",
  projects: "Project tracker", obsidian: "Obsidian", null: "Ask Agent OS",
};

export default function Capture() {
  const [text, setText] = useState("");
  const [log, setLog] = useState([]);

  function update(id, patch) {
    setLog((cur) => cur.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  function submit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    const id = Date.now();
    const { intent, server } = route(value);
    setLog((cur) => [{ id, text: value, intent, server, status: "routed" }, ...cur].slice(0, 12));
    addCapture({ text: value, intent, server }); // persist — feeds Overview + Analytics
    setText("");
    if (server === "obsidian") {
      update(id, { status: "saving" });
      createNote({ title: value, body: value })
        .then(({ path }) => update(id, { status: "done", path }))
        .catch((err) => update(id, { status: "error", error: err.message }));
    }
  }

  function dest(i) {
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
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="A note, task, code push, post idea…"
            className="flex-1 bg-surface-2 border border-border rounded-nav px-4 h-11 text-sm outline-none focus:border-accent/60 transition-colors duration-nav"
          />
          <button className="bg-accent text-bg font-semibold rounded-nav px-5 h-11 text-sm hover:bg-accent-hover transition-colors duration-nav">
            Capture
          </button>
        </form>
        <p className="text-xs text-faint mt-3">
          Notes write to your Obsidian vault when the bridge is running. Try “push my latest code” or “idea: sparse attention”.
        </p>
      </Card>

      <Card>
        <h2 className="text-section mb-3">Routing log</h2>
        {log.length === 0 && <p className="text-sm text-faint">Nothing captured yet.</p>}
        <div className="space-y-2">
          {log.map((i) => (
            <div key={i.id} className="flex items-center gap-3 text-sm bg-surface-2/60 border border-border rounded-lg px-3 py-2">
              <Tag kind={i.intent}>{i.intent}</Tag>
              <span className="truncate flex-1">{i.text}</span>
              <span className="text-xs whitespace-nowrap font-medium" style={{ color: i.status === "error" ? "var(--danger)" : "var(--accent)" }}>
                {dest(i)}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
