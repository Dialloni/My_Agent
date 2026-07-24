import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import StatusDot from "../components/StatusDot.jsx";
import { FlaskConical, GitBranch, ArrowUpRight } from "lucide-react";
import { getModels } from "../data/models.js";

export default function Models() {
  const { activeId } = useApp();
  const navigate = useNavigate();
  const models = getModels(activeId);

  return (
    <div>
      <PageHeader title="Models" subtitle="Registry — architecture, data, checkpoints, and eval scores" />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {models.length === 0 && <p className="text-sm text-faint">No models for this workspace.</p>}
        {models.map((m) => (
          <Card key={m.id} className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <StatusDot status={m.status} />
              <span className="font-mono text-sm truncate flex-1">{m.name}</span>
              <Tag kind={m.status}>{m.status}</Tag>
            </div>
            <div className="text-sm text-muted mb-3">{m.architecture}</div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-3 text-sm">
              <div>
                <div className="text-label text-faint">Dataset</div>
                <div className="text-muted">{m.dataset}</div>
              </div>
              <div>
                <div className="text-label text-faint">Best eval</div>
                <div className="font-mono">
                  {m.evals[0] ? `${m.evals[0].metric} ${m.evals[0].value}` : "—"}
                </div>
              </div>
            </div>

            <div className="mb-3">
              <div className="text-label text-faint mb-1.5">Hyperparameters</div>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(m.params).map(([k, v]) => (
                  <span key={k} className="font-mono text-xs bg-surface-2 border border-border rounded px-2 py-0.5 text-muted">
                    {k}=<span className="text-text">{v}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <div className="text-label text-faint mb-1.5">Checkpoints</div>
              {m.checkpoints.length === 0 ? (
                <span className="text-xs text-faint">none yet</span>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {m.checkpoints.map((c) => (
                    <span key={c} className="flex items-center gap-1 font-mono text-xs text-muted">
                      <GitBranch size={12} strokeWidth={1.75} className="text-accent" />{c}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <p className="text-sm text-muted leading-relaxed">{m.notes}</p>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <span className="text-label text-faint">updated {m.updatedAt.slice(5)}</span>
              <button
                onClick={() => navigate("/experiments")}
                className="flex items-center gap-1 text-xs text-accent hover:text-accent-hover transition-colors duration-nav"
              >
                <FlaskConical size={13} strokeWidth={1.75} /> View runs <ArrowUpRight size={12} strokeWidth={2} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
