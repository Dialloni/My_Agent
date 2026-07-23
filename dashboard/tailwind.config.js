/** Agent OS design tokens. Colors resolve to CSS vars (see index.css) so the
 *  light/dark theme swaps with no component changes. Never hardcode hex in JSX. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        border: "var(--border)",
        text: "var(--text)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          soft: "var(--accent-soft)",
        },
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        info: "var(--info)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        // token: [size, {lineHeight, weight, letterSpacing}]
        label: ["11px", { lineHeight: "1.4", letterSpacing: "0.06em", fontWeight: "600" }],
        "card-title": ["14px", { lineHeight: "1.4", fontWeight: "600" }],
        section: ["15px", { lineHeight: "1.4", fontWeight: "600" }],
        page: ["26px", { lineHeight: "1.2", fontWeight: "700" }],
      },
      borderRadius: { nav: "10px", card: "16px" },
      spacing: { sidebar: "240px", "sidebar-collapsed": "64px", nav: "38px" },
      maxWidth: { content: "1200px" },
      transitionDuration: { nav: "150ms", sidebar: "200ms", fade: "120ms" },
      boxShadow: { pop: "0 8px 24px -6px rgba(0,0,0,0.5)" },
      keyframes: {
        "status-pulse": {
          "0%": { boxShadow: "0 0 0 0 var(--accent-soft)" },
          "70%": { boxShadow: "0 0 0 5px rgba(99,102,241,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(99,102,241,0)" },
        },
        "page-fade": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        "status-pulse": "status-pulse 1.6s infinite",
        "page-fade": "page-fade 120ms ease",
      },
    },
  },
  plugins: [],
};
