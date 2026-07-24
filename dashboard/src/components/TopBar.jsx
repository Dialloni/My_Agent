import { useState } from "react";
import { Sparkles, Sun, Moon, Volume2 } from "lucide-react";
import ModelSwitcher from "./ModelSwitcher.jsx";
import MicButton from "./MicButton.jsx";
import { useApp } from "../context/AppContext.jsx";
import { route } from "../core/router.js";
import { createNote } from "../data/obsidian.js";
import { addCapture } from "../lib/store.js";
import { maybeAnswer, speak, buildStatusSpeech } from "../lib/voice.js";
import { askBrain } from "../data/ollama.js";

const DEST = { github: "GitHub", linkedin: "LinkedIn", notebooklm: "NotebookLM", projects: "Projects", obsidian: "Obsidian", null: "Ask Agent OS" };

export default function TopBar() {
  const { theme, toggleTheme, activeId } = useApp();
  const [text, setText] = useState("");
  const [flash, setFlash] = useState(null); // { msg, tone }

  function flashFor(ms = 2600, payload) { setFlash(payload); setTimeout(() => setFlash(null), ms); }

  function submit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    // "what's the update?" → speak status back instead of capturing.
    if (maybeAnswer(value, activeId)) {
      setText("");
      flashFor(2600, { msg: "🔊 speaking…", tone: "accent" });
      return;
    }
    const { intent, server } = route(value);
    setText("");
    // A question → ask the local brain (Ollama), speak the answer.
    if (intent === "question") {
      flashFor(60000, { msg: "🧠 thinking…", tone: "muted" });
      askBrain(value, activeId)
        .then((ans) => { speak(ans); flashFor(4000, { msg: "🔊 answered", tone: "success" }); })
        .catch((err) => flashFor(5000, { msg: `⚠ ${err.message}`, tone: "danger" }));
      return;
    }
    addCapture({ text: value, intent, server }); // persist — feeds Overview + Analytics
    if (server === "obsidian") {
      flashFor(2600, { msg: "saving…", tone: "muted" });
      createNote({ title: value, body: value })
        .then(({ path }) => flashFor(2600, { msg: `✓ ${path.split("/").pop()}`, tone: "success" }))
        .catch((err) => flashFor(4000, { msg: `⚠ ${err.message}`, tone: "danger" }));
    } else {
      flashFor(2600, { msg: `→ ${DEST[server]}`, tone: "accent" });
    }
  }

  return (
    <header className="h-16 shrink-0 bg-surface border-b border-border flex items-center gap-3 px-4">
      <ModelSwitcher />

      <form onSubmit={submit} className="flex-1 min-w-0 relative">
        <Sparkles size={16} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint pointer-events-none" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Quick capture — type or click the mic and talk…"
          className="w-full h-9 bg-surface-2 border border-border rounded-nav pl-9 pr-10 text-sm outline-none focus:border-accent/60 transition-colors duration-nav"
        />
        <MicButton onText={setText} className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6" />
        {flash && (
          <span
            className="absolute right-10 top-1/2 -translate-y-1/2 text-xs font-medium whitespace-nowrap"
            style={{ color: `var(--${flash.tone})` }}
          >
            {flash.msg}
          </span>
        )}
      </form>

      <button
        onClick={() => window.dispatchEvent(new Event("agentos:palette"))}
        aria-label="Open command palette"
        className="hidden md:flex items-center gap-1.5 h-9 px-2.5 rounded-nav bg-surface-2 border border-border text-xs text-muted hover:border-accent/50 transition-colors duration-nav"
      >
        <span>Search</span>
        <kbd className="font-mono text-[11px] border border-border rounded px-1">⌘K</kbd>
      </button>

      <button
        onClick={() => speak(buildStatusSpeech(activeId))}
        aria-label="Brief me — speak my status"
        title="Brief me — hear your status"
        className="p-2 rounded-nav text-muted hover:bg-surface-2 hover:text-accent transition-colors duration-nav"
      >
        <Volume2 size={18} strokeWidth={1.75} />
      </button>

      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="p-2 rounded-nav text-muted hover:bg-surface-2 hover:text-text transition-colors duration-nav"
      >
        {theme === "dark" ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
      </button>
    </header>
  );
}
