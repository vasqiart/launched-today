import type { NormalizedItem } from "./types";
import type { Source } from "./types";

interface GHRepo {
  full_name: string;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  created_at: string;
  fork: boolean;
}

interface GHResponse {
  items?: GHRepo[];
  message?: string;
}

/**
 * Fetch GitHub repos created on dateKey (UTC day).
 * Excludes fork and empty description. Top 10 by stargazers_count (desc).
 * Uses GITHUB_TOKEN if set (recommended for rate limit).
 */
export async function fetchGitHubTop10(dateKey: string): Promise<NormalizedItem[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const q = [
    `created:${dateKey}`,
    "fork:false",
  ].join(" ");
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=30`;

  const res = await fetch(url, {
    headers,
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API error: ${res.status} ${body}`);
  }

  const json: GHResponse = await res.json();
  if (json.message) throw new Error(json.message);

  const items = (json.items ?? []).filter(
    (r) => !r.fork && r.description != null && r.description.trim() !== ""
  );
  const top10 = items.slice(0, 10);

  const source: Source = "github";
  return top10.map((repo, i) => ({
    id: `github-${repo.full_name}`,
    source,
    rank: i + 1,
    title: repo.full_name,
    description_short: (repo.description ?? "").slice(0, 200),
    description_full: repo.description ?? "",
    score: repo.stargazers_count,
    primary_url: repo.html_url,
    secondary_url: repo.homepage ?? repo.html_url,
    date_key: dateKey,
  }));
}
