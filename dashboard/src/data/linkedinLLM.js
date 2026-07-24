// Dashboard → linkedin refine bridge. Returns improved post body from Claude.
export async function refinePost({ title, body }) {
  const res = await fetch("/llm/refine", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title, body }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `refine bridge error ${res.status}`);
  return data; // { body }
}
