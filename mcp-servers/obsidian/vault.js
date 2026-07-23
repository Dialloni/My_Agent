// Obsidian vault core — plain fs logic, no server/transport concerns.
// Reused by the HTTP bridge (server.js) and, later, a stdio MCP wrapper.
import { promises as fs } from "node:fs";
import path from "node:path";

function slugify(title) {
  const s = String(title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return s || `note-${Date.now()}`;
}

// Resolve a note filename to an absolute path INSIDE the vault, or throw.
// Guards against path traversal (e.g. title "../../etc/passwd").
function notePath(vaultDir, name) {
  const root = path.resolve(vaultDir);
  const file = `${slugify(name)}.md`;
  const full = path.resolve(root, file);
  if (full !== path.join(root, file) || !full.startsWith(root + path.sep)) {
    throw new Error("refusing to write outside the vault");
  }
  return full;
}

async function assertVault(vaultDir) {
  if (!vaultDir) throw new Error("OBSIDIAN_VAULT_PATH is not set");
  const st = await fs.stat(vaultDir).catch(() => null);
  if (!st || !st.isDirectory()) throw new Error(`vault not found: ${vaultDir}`);
}

export async function createNote(vaultDir, { title, body }) {
  await assertVault(vaultDir);
  const full = notePath(vaultDir, title);
  const frontmatter = `---\ncreated: ${new Date().toISOString()}\nsource: agent-os\n---\n\n`;
  const content = frontmatter + `# ${title || "Untitled"}\n\n${body || ""}\n`;
  await fs.writeFile(full, content, { flag: "wx" }).catch(async (e) => {
    if (e.code === "EEXIST") return fs.writeFile(full, content); // overwrite same-titled
    throw e;
  });
  return { path: full };
}

export async function appendNote(vaultDir, { title, body }) {
  await assertVault(vaultDir);
  const full = notePath(vaultDir, title);
  const exists = await fs.stat(full).then(() => true).catch(() => false);
  if (!exists) return createNote(vaultDir, { title, body });
  await fs.appendFile(full, `\n${body || ""}\n`);
  return { path: full };
}

export async function searchNotes(vaultDir, query) {
  await assertVault(vaultDir);
  const q = String(query || "").toLowerCase();
  const files = (await fs.readdir(vaultDir)).filter((f) => f.endsWith(".md"));
  const hits = files.filter((f) => f.toLowerCase().includes(q));
  return hits.map((f) => ({ title: f.replace(/\.md$/, ""), path: path.join(vaultDir, f) }));
}
