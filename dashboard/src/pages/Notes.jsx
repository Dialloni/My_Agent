import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import { getNotes, searchVault } from "../data/notes.js";

export default function Notes() {
  const { activeId } = useApp();
  const [query, setQuery] = useState("");
  const [vaultHits, setVaultHits] = useState([]);
  const notes = getNotes(activeId, query);
  const [selected, setSelected] = useState(notes[0]?.id ?? null);

  // Live vault search (lights up only when the obsidian bridge is running).
  useEffect(() => {
    let alive = true;
    searchVault(query).then((r) => { if (alive) setVaultHits(r); });
    return () => { alive = false; };
  }, [query]);

  const active = notes.find((n) => n.id === selected) || notes[0] || null;

  return (
    <div>
      <PageHeader title="Notes" subtitle="Your Obsidian vault — search and read" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-1 flex flex-col">
          <div className="relative mb-3">
            <Search size={16} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes…"
              className="w-full h-9 bg-surface-2 border border-border rounded-nav pl-9 pr-3 text-sm outline-none focus:border-accent/60"
            />
          </div>

          <div className="space-y-1 overflow-y-auto">
            {notes.length === 0 && <p className="text-sm text-faint px-1">No notes match.</p>}
            {notes.map((n) => (
              <button
                key={n.id}
                onClick={() => setSelected(n.id)}
                className={`w-full text-left px-3 py-2 rounded-nav transition-colors duration-nav ${
                  active?.id === n.id ? "bg-accent-soft" : "hover:bg-surface-2"
                }`}
              >
                <div className="text-sm font-medium truncate">{n.title}</div>
                <div className="text-xs text-faint truncate">{n.body}</div>
              </button>
            ))}
          </div>

          {vaultHits.length > 0 && (
            <div className="mt-4 pt-3 border-t border-border">
              <div className="text-label text-faint mb-2">Live vault ({vaultHits.length})</div>
              <div className="space-y-1">
                {vaultHits.slice(0, 6).map((h) => (
                  <div key={h.path} className="text-xs font-mono text-muted truncate">{h.title}.md</div>
                ))}
              </div>
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2">
          {active ? (
            <article>
              <h2 className="text-section mb-1">{active.title}</h2>
              <div className="text-label text-faint mb-4">Obsidian note</div>
              <p className="text-sm leading-relaxed text-muted whitespace-pre-wrap">{active.body}</p>
            </article>
          ) : (
            <p className="text-sm text-faint">Select a note to read it.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
