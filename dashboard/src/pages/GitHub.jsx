import { useApp } from "../context/AppContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import Tag from "../components/Tag.jsx";
import { GitBranch, CircleDot } from "lucide-react";
import { getRepos, getIssues } from "../data/misc.js";

export default function GitHub() {
  const { activeId } = useApp();
  const repos = getRepos(activeId);
  const issues = getIssues(activeId);

  const issueCols = [
    { key: "state", label: "", render: () => <CircleDot size={15} strokeWidth={1.75} className="text-success" /> },
    { key: "title", label: "Issue" },
    { key: "repo", label: "Repo", mono: true, render: (r) => <span className="text-muted">{r.repo}</span> },
    { key: "state2", label: "State", align: "right", render: (r) => <Tag kind={r.state}>{r.state}</Tag> },
  ];

  return (
    <div>
      <PageHeader title="GitHub" subtitle="Repositories, pushes, and issues" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        {repos.map((r) => (
          <Card key={r.id}>
            <div className="flex items-center gap-2 mb-3">
              <GitBranch size={18} strokeWidth={1.75} className="text-accent" />
              <span className="font-mono text-sm truncate">{r.name}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted">
              <span><span className="text-text font-mono">{r.pushes}</span> pushes</span>
              <span><span className="text-text font-mono">{r.issues}</span> issues</span>
              <Tag color="info" className="ml-auto">{r.lang}</Tag>
            </div>
          </Card>
        ))}
        {repos.length === 0 && <p className="text-sm text-faint">No repos for this workspace.</p>}
      </div>

      <Card>
        <h2 className="text-section mb-3">Open issues</h2>
        <Table columns={issueCols} rows={issues} empty="No open issues." />
      </Card>
    </div>
  );
}
