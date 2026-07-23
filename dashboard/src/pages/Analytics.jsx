import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import { axisProps, gridProps, ThemedTooltip } from "../components/ChartKit.jsx";
import { CHART_SERIES } from "../lib/theme.js";
import { getProductivity, getIntentBreakdown } from "../data/misc.js";

export default function Analytics() {
  const { activeId } = useApp();
  const prod = getProductivity(activeId);
  const intents = getIntentBreakdown(activeId);
  const totalCaptures = prod.reduce((s, d) => s + d.captures, 0);
  const totalCommits = prod.reduce((s, d) => s + d.commits, 0);

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Productivity across the week" />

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
                <YAxis {...axisProps} />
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
        </Card>
      </div>
    </div>
  );
}
