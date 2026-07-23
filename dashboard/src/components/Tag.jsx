// Soft-tinted pill. `color` is a semantic token name; bg is a 14% tint of it.
const KIND_COLOR = {
  ml: "accent", course: "info", job: "warning", personal: "muted",
  active: "accent", done: "success", failed: "danger", blocked: "warning", running: "accent",
  open: "info", closed: "muted",
};

export default function Tag({ children, color, kind, className = "" }) {
  const name = color || KIND_COLOR[kind] || KIND_COLOR[children] || "muted";
  const v = `var(--${name})`;
  return (
    <span
      className={`inline-flex items-center h-[22px] px-2.5 rounded-full text-xs font-semibold whitespace-nowrap ${className}`}
      style={{ color: v, background: `color-mix(in srgb, ${v} 14%, transparent)` }}
    >
      {children}
    </span>
  );
}
