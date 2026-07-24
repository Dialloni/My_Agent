import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// /api -> obsidian bridge (:8787); /llm -> linkedin refine (:8788);
// /ollama -> local Ollama (:11434) = the free on-device brain.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:8787",
      "/llm": "http://localhost:8788",
      "/ollama": { target: "http://localhost:11434", changeOrigin: true, rewrite: (p) => p.replace(/^\/ollama/, "") },
    },
  },
});
