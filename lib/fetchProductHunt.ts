import type { NormalizedItem } from "./types";
import type { Source } from "./types";

const PH_GRAPHQL = "https://api.producthunt.com/v2/api/graphql";

interface PHPost {
  id: string;
  name: string;
  tagline: string;
  description: string | null;
  url: string;
  website: string;
  votesCount: number;
  createdAt: string;
}

interface PHResponse {
  data?: { posts?: { edges?: Array<{ node: PHPost }> } };
  errors?: Array<{ message: string }>;
}

/**
 * Fetch Product Hunt posts for UTC date range (postedAfter <= createdAt < postedBefore).
 * Returns top 10 by votesCount (desc). Uses PRODUCT_HUNT_TOKEN.
 */
export async function fetchProductHuntTop10(
  dateKey: string
): Promise<NormalizedItem[]> {
  const token = process.env.PRODUCT_HUNT_TOKEN;
  if (!token) {
    throw new Error("PRODUCT_HUNT_TOKEN is not set");
  }
  const [y, m, d] = dateKey.split("-").map(Number);
  const postedAfter = new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0)).toISOString();
  const nextDay = new Date(Date.UTC(y, m - 1, d + 1, 0, 0, 0, 0)).toISOString();

  const query = `
    query DailyPosts($postedAfter: DateTime!, $postedBefore: DateTime!) {
      posts(postedAfter: $postedAfter, postedBefore: $postedBefore, order: VOTES, first: 50) {
        edges { node { id name tagline description url website votesCount createdAt } }
      }
    }
  `;

  const res = await fetch(PH_GRAPHQL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      query,
      variables: { postedAfter, postedBefore: nextDay },
    }),
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    throw new Error(`Product Hunt API error: ${res.status}`);
  }

  const json: PHResponse = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }

  const edges = json.data?.posts?.edges ?? [];
  const nodes = edges.map((e) => e.node);
  const sorted = [...nodes].sort((a, b) => b.votesCount - a.votesCount);
  const top10 = sorted.slice(0, 10);

  const source: Source = "producthunt";
  return top10.map((node, i) => ({
    id: `producthunt-${node.id}`,
    source,
    rank: i + 1,
    title: node.name,
    description_short: node.tagline ?? "",
    description_full: node.description ?? node.tagline ?? "",
    score: node.votesCount,
    primary_url: node.website || node.url,
    secondary_url: node.url,
    date_key: dateKey,
  }));
}
