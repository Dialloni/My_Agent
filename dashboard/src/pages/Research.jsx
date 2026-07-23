import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import { BookOpen, ArrowUpRight } from "lucide-react";
import { getSources } from "../data/misc.js";

export default function Research() {
  const { activeId } = useApp();
  const sources = getSources(activeId);

  return (
    <div>
      <PageHeader title="Research" subtitle="Sources and synthesized summaries (NotebookLM)" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sources.length === 0 && <p className="text-sm text-faint">No sources for this workspace.</p>}
        {sources.map((s) => (
          <Card key={s.id}>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={16} strokeWidth={1.75} className="text-accent" />
              <span className="text-card-title">{s.title}</span>
              <Tag color="info" className="ml-auto">{s.kind}</Tag>
            </div>
            <p className="text-sm text-muted leading-relaxed">{s.summary}</p>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-accent mt-3 hover:text-accent-hover transition-colors duration-nav"
            >
              Open source <ArrowUpRight size={13} strokeWidth={2} />
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
}
