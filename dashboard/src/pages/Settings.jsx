import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import StatusDot from "../components/StatusDot.jsx";

const INTEGRATIONS = [
  { name: "Obsidian", server: "obsidian", state: "connected", note: "Vault notes via local bridge" },
  { name: "GitHub", server: "github", state: "stub", note: "Repos, pushes, issues" },
  { name: "LinkedIn", server: "linkedin", state: "stub", note: "Draft → refine → post" },
  { name: "NotebookLM", server: "notebooklm", state: "stub", note: "Research synthesis" },
  { name: "Projects", server: "projects", state: "stub", note: "Project + task board" },
  { name: "Analytics", server: "analytics", state: "stub", note: "Productivity metrics" },
];

export default function Settings() {
  const { theme, setTheme } = useApp();

  return (
    <div>
      <PageHeader title="Settings" subtitle="Integrations, vault, and appearance" />

      <Card className="mb-5">
        <h2 className="text-section mb-4">Integrations</h2>
        <div className="space-y-2">
          {INTEGRATIONS.map((it) => (
            <div key={it.server} className="flex items-center gap-3 py-2 border-b border-border/60 last:border-0">
              <StatusDot status={it.state === "connected" ? "done" : "blocked"} />
              <span className="text-sm font-medium w-28">{it.name}</span>
              <span className="text-sm text-muted flex-1">{it.note}</span>
              <Tag color={it.state === "connected" ? "success" : "muted"}>{it.state}</Tag>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <h2 className="text-section mb-3">Obsidian vault</h2>
          <label className="text-label text-faint">Vault path</label>
          <input
            readOnly
            value="$OBSIDIAN_VAULT_PATH"
            className="w-full mt-1.5 bg-surface-2 border border-border rounded-nav px-3 h-10 text-sm font-mono text-muted outline-none"
          />
          <p className="text-xs text-faint mt-2">
            Set on the obsidian bridge via the <span className="font-mono">OBSIDIAN_VAULT_PATH</span> env var — not editable from the browser.
          </p>
        </Card>

        <Card>
          <h2 className="text-section mb-3">Appearance</h2>
          <label className="text-label text-faint">Theme</label>
          <div className="flex items-center gap-1 mt-1.5 bg-surface-2 border border-border rounded-nav p-0.5 w-fit">
            {["dark", "light"].map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-4 h-8 rounded-md text-sm font-medium capitalize transition-colors duration-nav ${
                  theme === t ? "bg-accent text-bg" : "text-muted hover:text-text"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
