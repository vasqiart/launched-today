import type { ListItemData } from "./types";

const longDescription =
  "This is a longer description to verify that truncation works in the list view and that the full text is visible in the Detail Panel. It contains multiple sentences and enough content to overflow a single line. The Detail Panel should display this entire text without truncation.";

const editorOverviewPH = {
  en: "AI Writing Assistant helps creators and teams draft and refine copy with simple prompts. It supports multiple tones and lengths, and keeps your brand voice consistent.",
  jp: "AI Writing Assistant は、クリエイターやチームが簡単なプロンプトで文案を下書き・推敲するためのツールです。複数のトーンや長さに対応し、ブランドの声を統一できます。",
};
const editorOverviewGH = {
  en: "A curated list of AI tools and projects: assistants, code generators, design tools, and research repos. Updated regularly for makers and researchers.",
  jp: "AIツール・プロジェクトの厳選リスト。アシスタント、コード生成、デザイン、研究用リポジトリを掲載。メイカー・研究者向けに随時更新。",
};

const officialDescriptionJaPH =
  "リスト表示での省略とDetail Panelでの全文表示ができることを確認するための、少し長めの説明文です。複数の文を含み、1行に収まらない分量にしています。公式説明は原文のまま表示し、ここにはその日本語訳（参考）を表示します。";

const officialDescriptionJaGH =
  "AIツール・プロジェクトの厳選リスト。アシスタント、コード生成、デザイン、研究用リポジトリを掲載。メイカー・研究者向けに随時更新されています。";

export const productHuntDummy: ListItemData[] = [
  { id: "ph-1", source: "producthunt", rank: 1, title: "AI Writing Assistant", description: longDescription, description_full: longDescription, score: 1240, url: "https://producthunt.com", secondary_url: "https://www.producthunt.com/products/ai-writing-assistant", editor_overview: editorOverviewPH, official_description_ja: officialDescriptionJaPH },
  { id: "ph-2", source: "producthunt", rank: 2, title: "No-Code Dashboard Builder", description: "Build dashboards without code. Connect your data sources and visualize in minutes. Export to PDF or share live links.", score: 980, url: "https://producthunt.com" },
  { id: "ph-3", source: "producthunt", rank: 3, title: "Dev Tools CLI", description: longDescription, score: 856, url: "https://producthunt.com" },
  { id: "ph-4", source: "producthunt", rank: 4, title: "Team Sync Calendar", description: "Sync across timezones. One calendar for distributed teams with smart scheduling suggestions.", score: 720, url: "https://producthunt.com" },
  { id: "ph-5", source: "producthunt", rank: 5, title: "API Monitor", description: "Monitor API health, latency, and errors. Get alerts when something goes wrong.", score: 654, url: "https://producthunt.com" },
  { id: "ph-6", source: "producthunt", rank: 6, title: "Design System Manager", description: longDescription, score: 521, url: "https://producthunt.com" },
  { id: "ph-7", source: "producthunt", rank: 7, title: "Email Warm-up Tool", description: "Improve deliverability by warming up your sending domain. Used by thousands of startups.", score: 487, url: "https://producthunt.com" },
  { id: "ph-8", source: "producthunt", rank: 8, title: "Screenshot to Code", description: "Paste a screenshot and get clean HTML/CSS. Great for quick prototypes.", score: 412, url: "https://producthunt.com" },
  { id: "ph-9", source: "producthunt", rank: 9, title: "Database Backup", description: "Automated backups for Postgres, MySQL, MongoDB. One-click restore.", score: 398, url: "https://producthunt.com" },
  { id: "ph-10", source: "producthunt", rank: 10, title: "Landing Page Generator", description: longDescription, score: 356, url: "https://producthunt.com" },
];

export const githubDummy: ListItemData[] = [
  { id: "gh-1", source: "github", rank: 1, title: "awesome-ai-tools", description: longDescription, description_full: longDescription, score: 3200, url: "https://github.com", secondary_url: "https://github.com/example/awesome-ai-tools", editor_overview: editorOverviewGH, official_description_ja: officialDescriptionJaGH },
  { id: "gh-2", source: "github", rank: 2, title: "next-starter-kit", description: "Production-ready Next.js starter with auth, DB, and deployment config.", score: 2100, url: "https://github.com" },
  { id: "gh-3", source: "github", rank: 3, title: "cli-dashboard", description: longDescription, score: 1850, url: "https://github.com" },
  { id: "gh-4", source: "github", rank: 4, title: "react-hooks-library", description: "A collection of reusable React hooks for forms, fetch, and UI state.", score: 1420, url: "https://github.com" },
  { id: "gh-5", source: "github", rank: 5, title: "api-gateway", description: "Lightweight API gateway with rate limiting and caching. Written in Go.", score: 1180, url: "https://github.com" },
  { id: "gh-6", source: "github", rank: 6, title: "design-tokens", description: longDescription, score: 920, url: "https://github.com" },
  { id: "gh-7", source: "github", rank: 7, title: "e2e-test-runner", description: "Run E2E tests in parallel. Supports Playwright and Cypress.", score: 780, url: "https://github.com" },
  { id: "gh-8", source: "github", rank: 8, title: "monorepo-templates", description: "Turborepo and Nx templates for TypeScript monorepos.", score: 650, url: "https://github.com" },
  { id: "gh-9", source: "github", rank: 9, title: "docs-generator", description: "Generate API docs from OpenAPI or JSDoc. Multiple output formats.", score: 540, url: "https://github.com" },
  { id: "gh-10", source: "github", rank: 10, title: "deploy-scripts", description: longDescription, score: 420, url: "https://github.com" },
];
