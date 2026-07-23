// Shared recharts theming. SVG accepts CSS vars for stroke/fill, so charts
// follow the light/dark theme automatically.
export const axisProps = {
  stroke: "var(--faint)",
  tick: { fill: "var(--muted)", fontSize: 12 },
  tickLine: false,
  axisLine: { stroke: "var(--border)" },
};

export const gridProps = { stroke: "var(--border)", strokeDasharray: "3 3", vertical: false };

export function ThemedTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-2 border border-border rounded-lg shadow-pop px-3 py-2 text-xs">
      {label != null && <div className="text-faint mb-1">{label}</div>}
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 font-mono">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
          <span className="text-muted">{p.name}</span>
          <span className="ml-auto text-text">{typeof p.value === "number" ? p.value : p.value}</span>
        </div>
      ))}
    </div>
  );
}
