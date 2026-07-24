import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import TopBar from "./components/TopBar.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import Overview from "./pages/Overview.jsx";
import Models from "./pages/Models.jsx";
import Projects from "./pages/Projects.jsx";
import Experiments from "./pages/Experiments.jsx";
import Capture from "./pages/Capture.jsx";
import Notes from "./pages/Notes.jsx";
import GitHub from "./pages/GitHub.jsx";
import LinkedIn from "./pages/LinkedIn.jsx";
import Research from "./pages/Research.jsx";
import Analytics from "./pages/Analytics.jsx";
import Settings from "./pages/Settings.jsx";

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  // Auto-collapse under ~1024px; expand again above it.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const apply = () => setCollapsed(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="flex h-full">
      <CommandPalette />
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          <div key={location.pathname} className="animate-page-fade max-w-content mx-auto px-8 py-8">
            <Routes location={location}>
              <Route path="/" element={<Overview />} />
              <Route path="/models" element={<Models />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experiments" element={<Experiments />} />
              <Route path="/capture" element={<Capture />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/github" element={<GitHub />} />
              <Route path="/linkedin" element={<LinkedIn />} />
              <Route path="/research" element={<Research />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Overview />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
