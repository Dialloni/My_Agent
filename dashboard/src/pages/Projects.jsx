import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import { Check } from "lucide-react";
import { getProjects } from "../data/projects.js";

const FILTERS = ["all", "active", "blocked"];

export default function Projects() {
  const { activeId } = useApp();
  const [filter, setFilter] = useState("all");
  const projects = getProjects(activeId).filter((p) => filter === "all" || p.status === filter);

  return (
    <div>
      <PageHeader title="Projects" subtitle="Boards, progress, and open tasks">
        <div className="flex items-center gap-1 bg-surface-2 border border-border rounded-nav p-0.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 h-7 rounded-md text-xs font-medium capitalize transition-colors duration-nav ${
                filter === f ? "bg-accent text-bg" : "text-muted hover:text-text"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.length === 0 && <p className="text-sm text-faint">No projects match this filter.</p>}
        {projects.map((p) => {
          const open = p.tasks.filter((t) => !t.done);
          return (
            <Card key={p.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-card-title leading-snug">{p.name}</h3>
                <Tag kind={p.kind}>{p.kind}</Tag>
              </div>

              <div className="flex items-center gap-2 mb-1 text-xs text-muted">
                <span>{p.progress}%</span>
                <Tag kind={p.status}>{p.status}</Tag>
              </div>
              <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden mb-4">
                <div className="h-full rounded-full bg-accent" style={{ width: `${p.progress}%` }} />
              </div>

              <div className="space-y-1.5 mt-auto">
                {p.tasks.map((t) => (
                  <div key={t.id} className="flex items-center gap-2 text-sm">
                    <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      t.done ? "bg-accent border-accent" : "border-border"
                    }`}>
                      {t.done && <Check size={11} strokeWidth={3} className="text-bg" />}
                    </span>
                    <span className={t.done ? "line-through text-faint" : ""}>{t.title}</span>
                    {t.due && !t.done && <span className="ml-auto text-xs font-mono text-warning">{t.due.slice(5)}</span>}
                  </div>
                ))}
              </div>
              <div className="text-label text-faint mt-3">{open.length} open · updated {p.updatedAt.slice(5)}</div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
