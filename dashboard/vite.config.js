import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// /api -> obsidian bridge (:8787); /llm -> linkedin refine bridge (:8788).
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:8787",
      "/llm": "http://localhost:8788",
    },
  },
});
