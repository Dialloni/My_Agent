// LinkedIn draft/refine bridge. Real LLM refine via Claude — key stays here,
// never in the browser. Vite proxies /llm -> this server.
// Posting is NOT here: LinkedIn's API is closed to indie apps; users paste manually.
import http from "node:http";
import Anthropic from "@anthropic-ai/sdk";

const PORT = process.env.LINKEDIN_PORT || 8788;
const MODEL = "claude-opus-4-8";

// Reads ANTHROPIC_API_KEY (or an `ant auth login` profile) from the environment.
const client = new Anthropic();

const SYSTEM = `You are a LinkedIn ghostwriter for an ML student/engineer.
Rewrite the draft into a stronger LinkedIn post: a scroll-stopping first line,
concrete specifics, a clear takeaway, and 2-4 relevant hashtags at the end.
Keep it authentic and first-person; no emojis unless they add value; under 1300 characters.
Return ONLY the finished post text — no preamble, no quotes, no commentary.`;

function send(res, code, obj) {
  res.writeHead(code, { "content-type": "application/json" });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => { data += c; if (data.length > 1e6) reject(new Error("body too large")); });
    req.on("end", () => resolve(data ? JSON.parse(data) : {}));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/llm/refine") {
      const { title, body } = await readBody(req);
      if (!body && !title) return send(res, 400, { error: "nothing to refine" });
      const msg = await client.messages.create({
        model: MODEL,
        max_tokens: 1024,
        system: SYSTEM,
        messages: [{ role: "user", content: `Title: ${title || "(none)"}\n\nDraft:\n${body || ""}` }],
      });
      const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
      return send(res, 200, { body: text });
    }
    send(res, 404, { error: "not found" });
  } catch (e) {
    // Missing/invalid key surfaces here (401) — pass the message to the UI.
    send(res, 500, { error: e.message || "refine failed" });
  }
});

server.listen(PORT, () => {
  console.log(`[linkedin] refine bridge on http://localhost:${PORT} (model: ${MODEL})`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn("[linkedin] ANTHROPIC_API_KEY not set — refine will 500 until you export a key or run `ant auth login`");
  }
});
