import { useEffect, useMemo, useState } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import { axisProps, gridProps, ThemedTooltip } from "../components/ChartKit.jsx";
import { CHART_SERIES } from "../lib/theme.js";
import { useCaptures } from "../lib/store.js";
import { getCommitsByDay } from "../data/github.js";

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_OF = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Analytics() {
  const { activeId } = useApp();
  const captures = useCaptures();
  const [commitsByDay, setCommitsByDay] = useState(null); // null until live answers

  useEffect(() => {
    let alive = true;
    getCommitsByDay().then((c) => { if (alive) setCommitsByDay(c); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const scopedCaptures = useMemo(
    () => captures.filter((c) => activeId === "all" || c.projectId === activeId),
    [captures, activeId]
  );

  const prod = useMemo(() => {
    const capByDay = {};
    scopedCaptures.forEach((c) => {
      const d = DAY_OF[new Date(c.at).getDay()];
      capByDay[d] = (capByDay[d] || 0) + 1;
    });
    return WEEK.map((d) => ({ day: d, captures: capByDay[d] || 0, commits: commitsByDay?.[d] || 0 }));
  }, [scopedCaptures, commitsByDay]);

  const intents = useMemo(() => {
    const byIntent = {};
    scopedCaptures.forEach((c) => { byIntent[c.intent] = (byIntent[c.intent] || 0) + 1; });
    return Object.entries(byIntent).map(([name, value]) => ({ name, value }));
  }, [scopedCaptures]);

  const totalCaptures = scopedCaptures.length;
  const totalCommits = prod.reduce((s, d) => s + d.commits, 0);

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Your real captures this week + live GitHub commits">
        <Tag color={commitsByDay ? "success" : "muted"}>{commitsByDay ? "commits · live" : "commits · loading"}</Tag>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-section">Captures &amp; commits</h2>
            <div className="text-xs text-muted font-mono">{totalCaptures} captures · {totalCommits} commits</div>
          </div>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={prod} margin={{ top: 5, right: 8, bottom: 0, left: -18 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="day" {...axisProps} />
                <YAxis allowDecimals={false} {...axisProps} />
                <Tooltip content={<ThemedTooltip />} cursor={{ fill: "var(--surface-2)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="captures" fill={CHART_SERIES[0]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="commits" fill={CHART_SERIES[1]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-section mb-4">Capture intent mix</h2>
          {intents.length === 0 ? (
            <p className="text-sm text-faint">No captures yet — add some on the Capture page.</p>
          ) : (
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={intents} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={2} stroke="none" isAnimationActive={false}>
                    {intents.map((d, i) => <Cell key={d.name} fill={CHART_SERIES[i % CHART_SERIES.length]} />)}
                  </Pie>
                  <Tooltip content={<ThemedTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
