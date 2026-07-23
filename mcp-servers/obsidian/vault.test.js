// Runnable check: node --test  (from mcp-servers/obsidian/)
import { test } from "node:test";
import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { createNote, searchNotes } from "./vault.js";

test("createNote writes a real .md into the vault", async () => {
  const vault = await fs.mkdtemp(path.join(os.tmpdir(), "vault-"));
  const { path: p } = await createNote(vault, {
    title: "idea: sparse attention for long docs",
    body: "sparse attention notes",
  });
  assert.equal(path.dirname(p), vault);
  const content = await fs.readFile(p, "utf8");
  assert.match(content, /sparse attention notes/);
  assert.match(content, /source: agent-os/);
  const hits = await searchNotes(vault, "sparse");
  assert.equal(hits.length, 1);
});

test("createNote neutralizes path traversal — file stays in vault", async () => {
  const vault = await fs.mkdtemp(path.join(os.tmpdir(), "vault-"));
  const { path: p } = await createNote(vault, { title: "../../pwned", body: "x" });
  assert.equal(path.dirname(p), vault); // slug strips "../", never escapes
});

test("missing vault fails loud", async () => {
  await assert.rejects(() => createNote("/nope/does/not/exist", { title: "a", body: "b" }), /vault not found/);
});
