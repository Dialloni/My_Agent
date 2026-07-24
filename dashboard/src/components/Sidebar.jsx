import { NavLink } from "react-router-dom";
import {
  LayoutGrid, Boxes, FolderKanban, FlaskConical, Inbox, NotebookText,
  GitBranch, Contact, BookOpen, BarChart3, Settings, PanelLeftClose, PanelLeft,
} from "lucide-react";

export const NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/models", label: "Models", icon: Boxes },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/experiments", label: "Experiments", icon: FlaskConical },
  { to: "/capture", label: "Capture", icon: Inbox },
  { to: "/notes", label: "Notes", icon: NotebookText },
  { to: "/github", label: "GitHub", icon: GitBranch },
  { to: "/linkedin", label: "LinkedIn", icon: Contact },
  { to: "/research", label: "Research", icon: BookOpen },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className="shrink-0 h-full bg-surface border-r border-border flex flex-col transition-all duration-sidebar"
      style={{ width: collapsed ? "64px" : "240px" }}
    >
      <div className={`flex items-center h-16 px-4 ${collapsed ? "justify-center" : "justify-between"}`}>
        {!collapsed && (
          <span className="font-bold text-[17px] tracking-tight">
            Agent <span className="text-accent">OS</span>
          </span>
        )}
        <button
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="p-1.5 rounded-nav text-muted hover:bg-surface-2 hover:text-text transition-colors duration-nav"
        >
          {collapsed ? <PanelLeft size={18} strokeWidth={1.75} /> : <PanelLeftClose size={18} strokeWidth={1.75} />}
        </button>
      </div>

      <nav className="flex-1 px-2.5 py-2 space-y-0.5 overflow-y-auto">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `relative flex items-center gap-3 h-nav rounded-nav px-3 text-sm font-medium transition-colors duration-nav ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-accent-soft text-text before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:rounded-full before:bg-accent"
                  : "text-muted hover:bg-surface-2 hover:text-text"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} strokeWidth={1.75} className={isActive ? "text-accent" : ""} />
                {!collapsed && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
