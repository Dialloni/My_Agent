import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { applyTheme, initialTheme } from "../lib/theme.js";
import { getWorkspaces } from "../data/workspaces.js";

// Global app state: theme + active workspace (the model/project the whole
// dashboard is scoped to). ALL_WORKSPACES means "no filter".
export const ALL_WORKSPACES = "all";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setThemeState] = useState(initialTheme);
  const [activeId, setActiveId] = useState(ALL_WORKSPACES);
  const workspaces = getWorkspaces();

  useEffect(() => { applyTheme(theme); }, [theme]);

  const value = useMemo(() => ({
    theme,
    toggleTheme: () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
    setTheme: setThemeState,
    workspaces,
    activeId,
    setActiveId,
    activeWorkspace: workspaces.find((w) => w.id === activeId) || null,
    // true when an item's projectId passes the active filter
    inScope: (projectId) => activeId === ALL_WORKSPACES || projectId === activeId,
  }), [theme, activeId, workspaces]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
