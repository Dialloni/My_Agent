import { useEffect, useState } from "react";
import { GitBranch, CircleDot, Star, ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import Tag from "../components/Tag.jsx";
import { getRepos as getMockRepos, getIssues as getMockIssues } from "../data/misc.js";
import { getReposLive, getIssuesLive } from "../data/github.js";

export default function GitHub() {
  // start on mock so the page renders instantly, then swap in live data.
  const [repos, setRepos] = useState(getMockRepos("all"));
  const [issues, setIssues] = useState(getMockIssues("all"));
  const [source, setSource] = useState("demo"); // "live" once the API answers

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const live = await getReposLive();
        if (!alive || !live.length) return;
        setRepos(live);
        setSource("live");
        const iss = await getIssuesLive(live);
        if (alive) setIssues(iss); // live wins even if empty — never show fake issues alongside real repos
      } catch {
        /* keep mock fallback */
      }
    })();
    return () => { alive = false; };
  }, []);

  const issueCols = [
    { key: "state", label: "", render: () => <CircleDot size={15} strokeWidth={1.75} className="text-success" /> },
    { key: "title", label: "Issue", render: (r) => (
      r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-nav">{r.title}</a> : r.title
    ) },
    { key: "repo", label: "Repo", mono: true, render: (r) => <span className="text-muted">{r.repo}</span> },
    { key: "state2", label: "State", align: "right", render: (r) => <Tag kind={r.state || "open"}>{r.state || "open"}</Tag> },
  ];

  return (
    <div>
      <PageHeader title="GitHub" subtitle="Repositories, pushes, and issues">
        <Tag color={source === "live" ? "success" : "muted"}>
          {source === "live" ? "live · github.com/Dialloni" : "demo data"}
        </Tag>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        {repos.map((r) => (
          <Card key={r.id} as={r.url ? "a" : "div"} {...(r.url ? { href: r.url, target: "_blank", rel: "noopener noreferrer" } : {})}
            className={r.url ? "block hover:border-accent/50 transition-colors duration-nav" : ""}>
            <div className="flex items-center gap-2 mb-3">
              <GitBranch size={18} strokeWidth={1.75} className="text-accent" />
              <span className="font-mono text-sm truncate flex-1">{r.name}</span>
              {r.url && <ArrowUpRight size={14} strokeWidth={2} className="text-faint" />}
            </div>
            <div className="flex items-center gap-4 text-sm text-muted">
              {r.stars != null && <span className="flex items-center gap-1"><Star size={13} strokeWidth={1.75} /><span className="text-text font-mono">{r.stars}</span></span>}
              <span><span className="text-text font-mono">{r.issues}</span> issues</span>
              <Tag color="info" className="ml-auto">{r.lang}</Tag>
            </div>
          </Card>
        ))}
        {repos.length === 0 && <p className="text-sm text-faint">No repos found.</p>}
      </div>

      <Card>
        <h2 className="text-section mb-3">Open issues</h2>
        <Table columns={issueCols} rows={issues} empty="No open issues." />
      </Card>
    </div>
  );
}
