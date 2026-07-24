import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import StatCard from "../components/StatCard.jsx";
import Tag from "../components/Tag.jsx";
import StatusDot from "../components/StatusDot.jsx";
import { projectStats } from "../data/projects.js";
import { getRuns } from "../data/experiments.js";
import { getBrief } from "../data/misc.js";
import { useCaptures } from "../lib/store.js";

const TONE = { due: "warning", result: "success", focus: "accent" };

export default function Overview() {
  const { activeId, activeWorkspace } = useApp();
  const stats = projectStats(activeId);
  const runs = getRuns(activeId);
  const running = runs.filter((r) => r.status === "running").length;
  const brief = getBrief(activeId);
  const allCaptures = useCaptures();
  const captures = allCaptures
    .filter((c) => activeId === "all" || c.projectId === activeId)
    .slice(0, 4)
    .map((c) => ({ ...c, time: new Date(c.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }));
  const topRun = runs[0];

  return (
    <div>
      <PageHeader
        title="Overview"
        subtitle={activeWorkspace ? activeWorkspace.name : "All workspaces · Diallo, NYU '26"}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
        <StatCard label="Active projects" value={stats.count} delta={`${stats.openTasks} open tasks`} tone="info" />
        <StatCard label="Avg progress" value={`${stats.avgProgress}%`} tone="success" delta="on track" />
        <StatCard label="Running exps" value={running} mono tone="info" delta={`${runs.length} total`} />
        <StatCard label="Best val_acc" value={topRun ? topRun.value.toFixed(3) : "—"} mono tone="success" delta={topRun?.name} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <h2 className="text-section mb-4">Daily brief</h2>
          <div className="space-y-3">
            {brief.length === 0 && <p className="text-sm text-faint">Nothing for this workspace.</p>}
            {brief.map((b, i) => (
              <div key={i} className="pl-3 border-l-2" style={{ borderColor: `var(--${TONE[b.tone]})` }}>
                <div className="text-label" style={{ color: `var(--${TONE[b.tone]})` }}>{b.label}</div>
                <div className="text-sm mt-0.5">{b.detail}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-section mb-4">Recent captures</h2>
          <div className="space-y-2.5">
            {captures.length === 0 && <p className="text-sm text-faint">No captures yet.</p>}
            {captures.map((c) => (
              <div key={c.id} className="flex items-center gap-2 text-sm">
                <span className="font-mono text-xs text-faint w-12 shrink-0">{c.time}</span>
                <span className="truncate flex-1">{c.text}</span>
                <Tag kind={c.intent}>{c.intent}</Tag>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-5">
        <h2 className="text-section mb-4">Active experiments</h2>
        <div className="space-y-2.5">
          {runs.map((r) => (
            <div key={r.id} className="flex items-center gap-3 text-sm">
              <StatusDot status={r.status} />
              <span className="font-mono flex-1 truncate">{r.name}</span>
              <span className="text-muted">{r.metric}</span>
              <span className="font-mono">{r.value}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
