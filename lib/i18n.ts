export type Lang = "en" | "jp";

export const uiStrings: Record<
  Lang,
  {
    siteName: string;
    yesterday: string;
    heroHook: string;
    heroDefinition: string;
    heroRules: string;
    heroMore: string;
    more: string;
    close: string;
    products: string;
    openSource: string;
    upvotes: string;
    stars: string;
    source: string;
    panelDescription: string;
    panelLink: string;
    panelScore: string;
    panelSiteDetail: string;
    panelSiteDetailBody: string;
    dataUnavailable: string;
    productHuntUnavailable: string;
    githubUnavailable: string;
    detail: {
      sourceLabel: string;
      scoreLabel: string;
      upvotesUnit: string;
      starsUnit: string;
      linksLabel: string;
      primaryLink: string;
      secondaryLink: string;
      editorOverviewTitle: string;
      editorOverviewTitleEn: string;
      editorOverviewMissing: string;
      officialTitle: string;
      officialTitleEn: string;
      translationTitle: string;
      translationTitleEn: string;
      translationMissing: string;
      originalTitle: string;
      originalTitleEn: string;
      fromProductHunt: string;
      fromGitHub: string;
      officialMissing: string;
      yesterdayLabel: string;
      dateLabel: string;
      sourceProductHunt: string;
      sourceGitHub: string;
      panelAriaLabel: string;
    };
  }
> = {
  en: {
    siteName: "Launched Today",
    yesterday: "Yesterday",
    heroHook: "What the world shipped yesterday.",
    heroDefinition:
      "A daily snapshot: Product Hunt Top 10 and GitHub Top 10, ranked by yesterday’s votes/stars.",
    heroRules:
      "UTC yesterday (00:00–23:59) • Top 10 each • No reviews • Official links • Refreshes once per day",
    heroMore: "More",
    more: "More",
    close: "Close",
    products: "Product Hunt Top 10",
    openSource: "GitHub Top 10",
    upvotes: "Upvotes",
    stars: "Stars",
    source: "Source",
    panelDescription: "Description",
    panelLink: "Link",
    panelScore: "Score",
    panelSiteDetail: "About this site",
    panelSiteDetailBody:
      "Launched Today shows the top 10 launches from Product Hunt and the top 10 new repositories from GitHub for yesterday. Data is updated once per day. No reviews or recommendations—just makers' descriptions and official links. Use the EN/JP toggle to switch the UI language.",
    dataUnavailable: "Data unavailable. Please check back later.",
    productHuntUnavailable: "Product Hunt data unavailable.",
    githubUnavailable: "GitHub data unavailable.",
    detail: {
      sourceLabel: "Source",
      scoreLabel: "Score",
      upvotesUnit: "Upvotes",
      starsUnit: "Stars",
      linksLabel: "Links",
      primaryLink: "Primary",
      secondaryLink: "Secondary",
      editorOverviewTitle: "Editor Overview",
      editorOverviewTitleEn: "Editor Overview",
      editorOverviewMissing: "No editor overview yet.",
      officialTitle: "Official description (original)",
      officialTitleEn: "Official description",
      translationTitle: "Japanese translation (reference)",
      translationTitleEn: "Japanese translation",
      translationMissing: "Translation in progress.",
      originalTitle: "Original",
      originalTitleEn: "Original",
      fromProductHunt: "From Product Hunt",
      fromGitHub: "From GitHub",
      officialMissing: "No official description provided.",
      yesterdayLabel: "Yesterday",
      dateLabel: "Date",
      sourceProductHunt: "Product Hunt",
      sourceGitHub: "GitHub",
      panelAriaLabel: "Detail",
    },
  },
  jp: {
    siteName: "Launched Today",
    yesterday: "昨日",
    heroHook: "昨日のProduct HuntとGitHubの人気Top10",
    heroDefinition:
      "投票数とスター数を基準に、昨日1日分の結果だけを一覧で表示します。",
    heroRules:
      "UTCの昨日（00:00–23:59）／各Top10／レビューなし／公式リンクのみ／1日1回更新",
    heroMore: "More",
    more: "More",
    close: "閉じる",
    products: "Product Hunt トップ10",
    openSource: "GitHub トップ10",
    upvotes: "投票",
    stars: "スター",
    source: "ソース",
    panelDescription: "説明",
    panelLink: "リンク",
    panelScore: "スコア",
    panelSiteDetail: "このサイトについて",
    panelSiteDetailBody:
      "Launched Today は、昨日の Product Hunt Top 10 と GitHub の新着リポジトリ Top 10 を表示します。データは1日1回更新されます。レビューやおすすめは行わず、作り手の説明と公式リンクのみです。EN/JP トグルで UI の言語を切り替えられます。",
    dataUnavailable: "データを取得できません。しばらくしてからお試しください。",
    productHuntUnavailable: "Product Hunt のデータを取得できません。",
    githubUnavailable: "GitHub のデータを取得できません。",
    detail: {
      sourceLabel: "ソース",
      scoreLabel: "スコア",
      upvotesUnit: "投票",
      starsUnit: "スター",
      linksLabel: "リンク",
      primaryLink: "メイン",
      secondaryLink: "補助",
      editorOverviewTitle: "プロダクト概要",
      editorOverviewTitleEn: "Editor Overview",
      editorOverviewMissing: "プロダクト概要は準備中です。",
      officialTitle: "公式説明（原文）",
      officialTitleEn: "Official description",
      translationTitle: "日本語訳（参考）",
      translationTitleEn: "Japanese translation",
      translationMissing: "翻訳は準備中です。",
      originalTitle: "原文",
      originalTitleEn: "Original",
      fromProductHunt: "Product Hunt より",
      fromGitHub: "GitHub より",
      officialMissing: "公式説明が見つかりませんでした。",
      yesterdayLabel: "昨日",
      dateLabel: "日付",
      sourceProductHunt: "Product Hunt",
      sourceGitHub: "GitHub",
      panelAriaLabel: "詳細",
    },
  },
};

const STORAGE_KEY = "launched-today-lang";

export function getStoredLang(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "jp" || stored === "en") return stored;
  return "en";
}

export function setStoredLang(lang: Lang): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, lang);
}
