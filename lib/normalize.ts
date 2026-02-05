import type { NormalizedItem, ListItemData } from "./types";

/** Convert NormalizedItem to ListItemData for UI (list uses description_short, panel uses description_full). */
export function toListItemData(item: NormalizedItem): ListItemData {
  return {
    id: item.id,
    source: item.source,
    rank: item.rank,
    title: item.title,
    description: item.description_short,
    description_full: item.description_full,
    score: item.score,
    url: item.primary_url,
    secondary_url: item.secondary_url || undefined,
    date_key: item.date_key,
    editor_overview: item.editor_overview,
    official_description_ja: item.official_description_ja,
  };
}

export function toListItems(data: NormalizedItem[]): ListItemData[] {
  return data.map(toListItemData);
}
