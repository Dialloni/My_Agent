// running = pulsing accent, done = success, failed = danger.
const MAP = {
  running: { var: "--accent", pulse: true },
  done: { var: "--success", pulse: false },
  failed: { var: "--danger", pulse: false },
  blocked: { var: "--warning", pulse: false },
  active: { var: "--accent", pulse: false },
};

export default function StatusDot({ status = "done", className = "" }) {
  const s = MAP[status] || MAP.done;
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full shrink-0 ${s.pulse ? "animate-status-pulse" : ""} ${className}`}
      style={{ background: `var(${s.var})` }}
      aria-label={status}
    />
  );
}
