import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useApp, ALL_WORKSPACES } from "../context/AppContext.jsx";

export default function ModelSwitcher() {
  const { workspaces, activeId, setActiveId, activeWorkspace } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const label = activeWorkspace ? activeWorkspace.name : "All workspaces";
  const options = [{ id: ALL_WORKSPACES, name: "All workspaces" }, ...workspaces];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 h-9 max-w-[280px] px-3 rounded-nav bg-surface-2 border border-border text-sm hover:border-accent/50 transition-colors duration-nav"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
        <span className="truncate font-medium">{label}</span>
        <ChevronDown size={16} strokeWidth={1.75} className="text-muted shrink-0" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-1.5 w-72 max-w-[80vw] bg-surface-2 border border-border rounded-xl shadow-pop p-1.5"
        >
          {options.map((w) => (
            <li key={w.id}>
              <button
                role="option"
                aria-selected={activeId === w.id}
                onClick={() => { setActiveId(w.id); setOpen(false); }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-nav text-sm text-left hover:bg-surface transition-colors duration-nav"
              >
                <Check size={15} strokeWidth={2} className={activeId === w.id ? "text-accent" : "opacity-0"} />
                <span className="truncate">{w.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
