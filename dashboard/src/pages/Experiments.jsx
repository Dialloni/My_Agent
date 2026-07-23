import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import Tag from "../components/Tag.jsx";
import StatusDot from "../components/StatusDot.jsx";
import { axisProps, gridProps, ThemedTooltip } from "../components/ChartKit.jsx";
import { CHART_SERIES } from "../lib/theme.js";
import { getRuns, metricSeries, runNames } from "../data/experiments.js";

export default function Experiments() {
  const { activeId } = useApp();
  const runs = getRuns(activeId);
  const series = metricSeries(activeId);
  const names = runNames(activeId);
  const [compare, setCompare] = useState(() => names.slice(0, 3));

  function toggle(name) {
    setCompare((c) => (c.includes(name) ? c.filter((n) => n !== name) : [...c, name]));
  }

  const columns = [
    { key: "status", label: "", render: (r) => <StatusDot status={r.status} /> },
    { key: "name", label: "Run", mono: true },
    { key: "metric", label: "Metric", render: (r) => <span className="text-muted">{r.metric}</span> },
    { key: "value", label: "Value", mono: true, align: "right" },
    { key: "state", label: "Status", align: "right", render: (r) => <Tag kind={r.status}>{r.status}</Tag> },
  ];

  return (
    <div>
      <PageHeader title="Experiments" subtitle="Runs, metric history, and comparison" />

      <Card className="mb-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h2 className="text-section">val_acc over time</h2>
          <div className="flex items-center gap-1.5 flex-wrap">
            {names.map((n, i) => (
              <button
                key={n}
                onClick={() => toggle(n)}
                className="flex items-center gap-1.5 px-2 h-7 rounded-md text-xs font-mono border transition-colors duration-nav"
                style={{
                  borderColor: compare.includes(n) ? CHART_SERIES[i % CHART_SERIES.length] : "var(--border)",
                  color: compare.includes(n) ? "var(--text)" : "var(--faint)",
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: CHART_SERIES[i % CHART_SERIES.length] }} />
                {n}
              </button>
            ))}
          </div>
        </div>
        <div style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer>
            <LineChart data={series} margin={{ top: 5, right: 12, bottom: 0, left: -12 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="step" {...axisProps} />
              <YAxis domain={[0.5, 1]} {...axisProps} />
              <Tooltip content={<ThemedTooltip />} cursor={{ stroke: "var(--border)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {names.filter((n) => compare.includes(n)).map((n) => {
                const idx = names.indexOf(n);
                return (
                  <Line key={n} type="monotone" dataKey={n} stroke={CHART_SERIES[idx % CHART_SERIES.length]}
                    strokeWidth={2} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h2 className="text-section mb-3">All runs</h2>
        <Table columns={columns} rows={runs} empty="No runs for this workspace." />
      </Card>
    </div>
  );
}
