// Live GitHub via the public REST API (no auth needed for public repos).
// CORS is allowed by GitHub. Unauthenticated = 60 req/hr per IP — fine for personal use.
const USER = "Dialloni";

export async function getReposLive(user = USER) {
  const res = await fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=6`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const data = await res.json();
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    url: r.html_url,
    lang: r.language || "—",
    issues: r.open_issues_count,
    stars: r.stargazers_count,
    pushedAt: r.pushed_at?.slice(0, 10),
  }));
}

// Best-effort: pull open issues from the repos that have any. A few small calls.
export async function getIssuesLive(repos, user = USER) {
  const withIssues = repos.filter((r) => r.issues > 0).slice(0, 4);
  const lists = await Promise.all(
    withIssues.map((r) =>
      fetch(`https://api.github.com/repos/${user}/${r.name}/issues?state=open&per_page=5`, {
        headers: { Accept: "application/vnd.github+json" },
      })
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => [])
    )
  );
  return lists.flat()
    .filter((i) => !i.pull_request) // issues API includes PRs; drop them
    .map((i) => ({ id: i.id, repo: i.repository_url.split("/").pop(), title: i.title, url: i.html_url, state: i.state }));
}
