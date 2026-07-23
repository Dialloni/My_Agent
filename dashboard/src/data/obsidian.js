// Dashboard → obsidian bridge. Same shape a future MCP client would expose.
export async function createNote({ title, body }) {
  const res = await fetch("/api/notes", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title, body }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `bridge error ${res.status}`);
  return data; // { path }
}
