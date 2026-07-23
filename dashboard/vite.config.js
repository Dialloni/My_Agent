import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// /api -> obsidian HTTP bridge (mcp-servers/obsidian/server.js, port 8787).
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:8787" } },
});
