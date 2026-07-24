import { useState } from "react";
import { Wand2, Send } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Tag from "../components/Tag.jsx";
import { getDrafts } from "../data/misc.js";
import { refinePost } from "../data/linkedinLLM.js";

const STAGES = ["draft", "refine", "post"];

export default function LinkedIn() {
  const { activeId } = useApp();
  const drafts = getDrafts(activeId);
  const [items, setItems] = useState(drafts);
  const [selId, setSelId] = useState(drafts[0]?.id ?? null);
  const [refining, setRefining] = useState(false);
  const [error, setError] = useState(null);

  // reset local editing state when workspace filter changes the list
  if (drafts.length && !items.some((i) => i.id === selId)) {
    setItems(drafts);
    setSelId(drafts[0].id);
  }

  const sel = items.find((i) => i.id === selId) || null;
  function patch(p) { setItems((cur) => cur.map((i) => (i.id === selId ? { ...i, ...p } : i))); }

  async function doRefine() {
    if (!sel || refining) return;
    setRefining(true);
    setError(null);
    try {
      const { body } = await refinePost({ title: sel.title, body: sel.body });
      patch({ body, stage: "refine" });
    } catch (e) {
      setError(e.message);
    } finally {
      setRefining(false);
    }
  }

  return (
    <div>
      <PageHeader title="LinkedIn" subtitle="Draft → refine → post" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="flex flex-col">
          <div className="flex items-center gap-1.5 mb-4 flex-wrap">
            {items.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelId(d.id)}
                className={`px-3 h-8 rounded-nav text-xs font-medium transition-colors duration-nav ${
                  selId === d.id ? "bg-accent-soft text-text" : "bg-surface-2 text-muted hover:text-text"
                }`}
              >
                {d.title.slice(0, 22)}…
              </button>
            ))}
          </div>

          {sel ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                {STAGES.map((s) => (
                  <button
                    key={s}
                    onClick={() => patch({ stage: s })}
                    className={`px-3 h-7 rounded-md text-xs font-medium capitalize border transition-colors duration-nav ${
                      sel.stage === s ? "border-accent text-accent bg-accent-soft" : "border-border text-muted"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <input
                value={sel.title}
                onChange={(e) => patch({ title: e.target.value })}
                className="w-full bg-surface-2 border border-border rounded-nav px-3 h-10 text-sm font-medium mb-2 outline-none focus:border-accent/60"
              />
              <textarea
                value={sel.body}
                onChange={(e) => patch({ body: e.target.value })}
                rows={7}
                className="w-full bg-surface-2 border border-border rounded-nav px-3 py-2 text-sm outline-none focus:border-accent/60 resize-none"
              />
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                <button
                  onClick={doRefine}
                  disabled={refining}
                  className="flex items-center gap-1.5 px-3 h-9 rounded-nav bg-surface-2 border border-border text-sm hover:border-accent/50 transition-colors duration-nav disabled:opacity-60"
                >
                  <Wand2 size={15} strokeWidth={1.75} className={refining ? "animate-spin" : ""} />
                  {refining ? "Refining…" : "Refine with AI"}
                </button>
                <button
                  onClick={() => patch({ stage: "posted" })}
                  className="flex items-center gap-1.5 px-3 h-9 rounded-nav bg-accent text-bg font-semibold text-sm hover:bg-accent-hover transition-colors duration-nav"
                >
                  <Send size={15} strokeWidth={2} /> Post
                </button>
                <span className="text-xs text-faint ml-1">posting stays manual (LinkedIn API is closed)</span>
              </div>
              {error && <p className="text-xs text-danger mt-2">⚠ {error}</p>}
            </>
          ) : (
            <p className="text-sm text-faint">No drafts for this workspace.</p>
          )}
        </Card>

        {/* live preview */}
        <Card>
          <div className="text-label text-faint mb-3">Live preview</div>
          {sel ? (
            <div className="border border-border rounded-xl p-4 bg-surface-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-full bg-accent-soft flex items-center justify-center text-accent font-semibold text-sm">D</div>
                <div>
                  <div className="text-sm font-semibold">Diallo · NYU '26</div>
                  <div className="text-xs text-faint">ML · now</div>
                </div>
                <Tag kind={sel.stage} className="ml-auto capitalize">{sel.stage}</Tag>
              </div>
              <div className="text-sm font-semibold mb-1">{sel.title}</div>
              <p className="text-sm text-muted whitespace-pre-wrap leading-relaxed">{sel.body}</p>
            </div>
          ) : (
            <p className="text-sm text-faint">Nothing to preview.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
