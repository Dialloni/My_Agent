import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sun, Moon, CornerDownLeft, Circle } from "lucide-react";
import { NAV } from "./Sidebar.jsx";
import { useApp, ALL_WORKSPACES } from "../context/AppContext.jsx";

// Subsequence fuzzy match: every query char must appear in order. Returns a
// score (lower = better) or null if no match. Empty query matches everything.
function fuzzy(query, text) {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (!q) return 0;
  let ti = 0, first = -1, gaps = 0, prev = -1;
  for (const ch of q) {
    ti = t.indexOf(ch, ti);
    if (ti === -1) return null;
    if (first === -1) first = ti;
    if (prev !== -1 && ti !== prev + 1) gaps++;
    prev = ti;
    ti++;
  }
  return first + gaps * 2 + t.length * 0.01;
}

export default function CommandPalette() {
  const navigate = useNavigate();
  const { workspaces, setActiveId, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // ⌘K / Ctrl+K toggles the palette anywhere.
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    const openEvt = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("agentos:palette", openEvt);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("agentos:palette", openEvt);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  // Command set: pages (nav) + actions (theme, workspace switching).
  const commands = useMemo(() => {
    const run = (fn) => () => { fn(); setOpen(false); };
    const pages = NAV.map((n) => ({
      id: `go:${n.to}`, group: "Go to", label: n.label, icon: n.icon,
      action: run(() => navigate(n.to)),
    }));
    const actions = [
      { id: "theme", group: "Actions", label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        icon: theme === "dark" ? Sun : Moon, action: run(toggleTheme) },
      { id: "ws:all", group: "Switch workspace", label: "All workspaces", icon: Circle,
        action: run(() => setActiveId(ALL_WORKSPACES)) },
      ...workspaces.map((w) => ({
        id: `ws:${w.id}`, group: "Switch workspace", label: w.name, icon: Circle,
        action: run(() => setActiveId(w.id)),
      })),
    ];
    return [...pages, ...actions];
  }, [navigate, workspaces, setActiveId, theme, toggleTheme]);

  const results = useMemo(() => {
    return commands
      .map((c) => ({ c, score: fuzzy(query, c.label) }))
      .filter((r) => r.score !== null)
      .sort((a, b) => a.score - b.score)
      .map((r) => r.c);
  }, [commands, query]);

  useEffect(() => { setSel(0); }, [query]);

  function onKeyDown(e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); results[sel]?.action(); }
  }

  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  if (!open) return null;

  let lastGroup = null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm animate-page-fade"
      onMouseDown={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl mx-4 bg-surface-2 border border-border rounded-xl shadow-pop overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Command palette"
      >
        <div className="flex items-center gap-2 px-4 border-b border-border">
          <Search size={18} strokeWidth={1.75} className="text-faint shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Jump to a page or run a command…"
            className="flex-1 bg-transparent h-12 text-sm outline-none placeholder:text-faint"
          />
          <kbd className="text-[11px] font-mono text-faint border border-border rounded px-1.5 py-0.5">esc</kbd>
        </div>

        <div ref={listRef} className="max-h-80 overflow-y-auto py-1.5">
          {results.length === 0 && <div className="px-4 py-6 text-sm text-faint text-center">No matches.</div>}
          {results.map((c, i) => {
            const showGroup = c.group !== lastGroup;
            lastGroup = c.group;
            const Icon = c.icon;
            const active = i === sel;
            return (
              <div key={c.id}>
                {showGroup && <div className="text-label text-faint px-4 pt-2 pb-1">{c.group}</div>}
                <button
                  data-idx={i}
                  onMouseMove={() => setSel(i)}
                  onClick={c.action}
                  className={`w-full flex items-center gap-3 px-4 h-10 text-sm text-left transition-colors duration-nav ${
                    active ? "bg-accent-soft text-text" : "text-muted hover:bg-surface"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.75} className={active ? "text-accent" : ""} />
                  <span className="flex-1 truncate">{c.label}</span>
                  {active && <CornerDownLeft size={14} strokeWidth={1.75} className="text-faint" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
