export type Source = "producthunt" | "github";

/** Editor overview (editorial copy). Optional; when missing show placeholder. */
export interface EditorOverview {
  en: string;
  jp: string;
}

/** Normalized item from API (Task 2). */
export interface NormalizedItem {
  id: string;
  source: Source;
  rank: number;
  title: string;
  description_short: string;
  description_full: string;
  score: number;
  primary_url: string;
  secondary_url: string;
  date_key: string;
  editor_overview?: EditorOverview;
  /** Japanese translation of description_full (reference only). */
  official_description_ja?: string;
}

/** UI list/panel item. Compatible with NormalizedItem (description = description_short, url = primary_url). */
export interface ListItemData {
  id: string;
  source: Source;
  rank: number;
  title: string;
  description: string;
  description_full?: string;
  score: number;
  url: string;
  secondary_url?: string;
  date_key?: string;
  editor_overview?: EditorOverview;
  /** Japanese translation of official description (reference only). */
  official_description_ja?: string;
}
