// Obsidian HTTP bridge — lets the browser dashboard reach the vault fs logic.
// No deps. Vault path from OBSIDIAN_VAULT_PATH. Vite proxies /api -> here.
import http from "node:http";
import { createNote, appendNote, searchNotes } from "./vault.js";

const PORT = process.env.OBSIDIAN_PORT || 8787;
const VAULT = process.env.OBSIDIAN_VAULT_PATH;

function send(res, code, obj) {
  res.writeHead(code, { "content-type": "application/json" });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => {
      data += c;
      if (data.length > 1e6) reject(new Error("body too large"));
    });
    req.on("end", () => resolve(data ? JSON.parse(data) : {}));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (req.method === "POST" && url.pathname === "/api/notes") {
      const { title, body } = await readBody(req);
      if (!title && !body) return send(res, 400, { error: "title or body required" });
      return send(res, 201, await createNote(VAULT, { title, body }));
    }
    if (req.method === "POST" && url.pathname === "/api/notes/append") {
      const { title, body } = await readBody(req);
      return send(res, 200, await appendNote(VAULT, { title, body }));
    }
    if (req.method === "GET" && url.pathname === "/api/notes/search") {
      return send(res, 200, { results: await searchNotes(VAULT, url.searchParams.get("q")) });
    }
    send(res, 404, { error: "not found" });
  } catch (e) {
    send(res, 500, { error: e.message });
  }
});

server.listen(PORT, () => {
  if (!VAULT) console.warn("[obsidian] WARNING: OBSIDIAN_VAULT_PATH not set — requests will 500");
  console.log(`[obsidian] bridge on http://localhost:${PORT} → vault: ${VAULT || "(unset)"}`);
});
