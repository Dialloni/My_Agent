// Intent Router — classifies captured text and picks a destination MCP server.
// Phase 1: keyword heuristics. Phase 2: swap in a model call, same interface.

const RULES = [
  { intent: "code",     server: "github",     re: /\b(push|commit|repo|issue|bug|PR|merge)\b/i },
  { intent: "post",     server: "linkedin",   re: /\b(post|linkedin|publish|draft|announce|build in public)\b/i },
  { intent: "paper",    server: "notebooklm", re: /\b(paper|arxiv|read|citation|abstract)\b/i },
  { intent: "task",     server: "projects",   re: /\b(todo|task|remind|due|deadline|finish|apply)\b/i },
  { intent: "note",     server: "obsidian",   re: /\b(note|idea|thought|log|jot)\b/i },
  { intent: "question", server: null,         re: /\?$|\b(what|how|why|when|who)\b/i },
];

export function route(text) {
  for (const r of RULES) if (r.re.test(text)) return { intent: r.intent, server: r.server };
  return { intent: "note", server: "obsidian" }; // default: capture as a note, never lose it
}
