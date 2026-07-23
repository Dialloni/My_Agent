// Chart series order (from the design system). Recharts reads these in order.
export const CHART_SERIES = ["#6366F1", "#22D3EE", "#34D399", "#FBBF24", "#FB7185"];

// Semantic colors for charts/status, resolved from CSS vars at runtime.
export function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export const THEME_KEY = "agent-os-theme";

export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
}

export function initialTheme() {
  try { return localStorage.getItem(THEME_KEY) || "dark"; } catch { return "dark"; }
}
