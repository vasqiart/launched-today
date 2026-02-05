import { unstable_cache } from "next/cache";
import { getYesterdayDateKey } from "./yesterday";
import { fetchProductHuntTop10 } from "./fetchProductHunt";
import { fetchGitHubTop10 } from "./fetchGitHub";
import { translateToJa } from "./translate";
import type { NormalizedItem } from "./types";

export interface YesterdayData {
  date_key: string;
  productHunt: NormalizedItem[];
  github: NormalizedItem[];
  /** Set when Product Hunt fetch failed; productHunt may be []. */
  productHuntError?: string;
  /** Set when GitHub fetch failed; github may be []. */
  githubError?: string;
}

async function fetchYesterdayDataUncached(dateKey: string): Promise<YesterdayData> {
  let productHuntError: string | undefined;
  let githubError: string | undefined;

  const [productHuntRaw, githubRaw] = await Promise.all([
    fetchProductHuntTop10(dateKey).catch((e) => {
      console.error("[getYesterdayData] Product Hunt error:", e.message);
      productHuntError = e instanceof Error ? e.message : "Product Hunt unavailable";
      return [] as NormalizedItem[];
    }),
    fetchGitHubTop10(dateKey).catch((e) => {
      console.error("[getYesterdayData] GitHub error:", e.message);
      githubError = e instanceof Error ? e.message : "GitHub unavailable";
      return [] as NormalizedItem[];
    }),
  ]);

  const productHunt = await Promise.all(
    productHuntRaw.map(async (item) => ({
      ...item,
      official_description_ja: (await translateToJa(item.description_full)) ?? undefined,
    }))
  );
  const github = await Promise.all(
    githubRaw.map(async (item) => ({
      ...item,
      official_description_ja: (await translateToJa(item.description_full)) ?? undefined,
    }))
  );

  return {
    date_key: dateKey,
    productHunt,
    github,
    ...(productHuntError && { productHuntError }),
    ...(githubError && { githubError }),
  };
}

const REVALIDATE_SECONDS = 86400; // 24h

/**
 * Returns yesterday's Top 10 data (PH + GitHub). Cached per date_key for 24h.
 * Use revalidateTag(`yesterday-${dateKey}`) in /api/refresh to invalidate.
 */
export async function getYesterdayData(): Promise<YesterdayData> {
  const dateKey = getYesterdayDateKey();
  return unstable_cache(
    () => fetchYesterdayDataUncached(dateKey),
    ["yesterday-data", dateKey],
    { revalidate: REVALIDATE_SECONDS, tags: ["yesterday-data", `yesterday-${dateKey}`] }
  )();
}
