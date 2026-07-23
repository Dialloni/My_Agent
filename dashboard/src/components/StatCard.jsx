import Card from "./Card.jsx";

// label + big value (mono for metrics) + optional delta with semantic tone.
export default function StatCard({ label, value, delta, tone = "success", mono = false }) {
  const toneVar = { success: "--success", danger: "--danger", warning: "--warning", info: "--info" }[tone];
  return (
    <Card>
      <div className="text-label text-faint">{label}</div>
      <div className={`text-[26px] font-bold mt-1.5 leading-none ${mono ? "font-mono" : ""}`}>{value}</div>
      {delta != null && (
        <div className="text-xs mt-1" style={{ color: `var(${toneVar})` }}>{delta}</div>
      )}
    </Card>
  );
}
