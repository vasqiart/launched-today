"use client";

import { useState } from "react";
import { uiStrings } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import type { ListItemData } from "@/lib/types";
import { ListSection } from "./ListSection";
import { Container } from "./Container";

interface MainContentProps {
  lang: Lang;
  productHuntItems: ListItemData[];
  githubItems: ListItemData[];
  productHuntError: string | null;
  githubError: string | null;
  onItemClick: (item: ListItemData) => void;
  /** ID of item open in Detail Panel (for selected row style). */
  selectedItemId?: string | null;
}

export function MainContent({
  lang,
  productHuntItems,
  githubItems,
  productHuntError,
  githubError,
  onItemClick,
  selectedItemId,
}: MainContentProps) {
  const [activeTab, setActiveTab] = useState<"products" | "opensource">(
    "products"
  );
  const t = uiStrings[lang];

  return (
    <main className="flex-1 min-h-0 overflow-hidden pt-4 md:pt-5">
      <Container className="h-full min-h-0 flex flex-col overflow-hidden">
        {/* Wide: 2 columns（コンテンツ高さで終わり、最下部に空セルを残さない） */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:overflow-hidden lg:self-start lg:max-h-full border border-neutral-800/80 rounded-lg bg-neutral-950/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="min-h-0 overflow-y-auto overflow-x-hidden border-r border-neutral-800">
            <ListSection
              fillHeight={false}
              lang={lang}
              title={t.products}
              items={productHuntItems}
              scoreLabel="upvotes"
              variant="producthunt"
              onItemClick={onItemClick}
              selectedItemId={selectedItemId}
              emptyMessage={
                productHuntItems.length === 0 && productHuntError
                  ? t.productHuntUnavailable
                  : undefined
              }
            />
          </div>
          <div className="min-h-0 overflow-y-auto overflow-x-hidden">
            <ListSection
              fillHeight={false}
              lang={lang}
              title={t.openSource}
              items={githubItems}
              scoreLabel="stars"
              variant="github"
              onItemClick={onItemClick}
              selectedItemId={selectedItemId}
              emptyMessage={
                githubItems.length === 0 && githubError
                  ? t.githubUnavailable
                  : undefined
              }
            />
          </div>
        </div>

        {/* Narrow: tabs */}
        <div className="flex flex-col flex-1 min-h-0 lg:hidden border border-neutral-800/80 rounded-lg bg-neutral-950/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] overflow-hidden">
          <div className="shrink-0 flex border-b border-neutral-800">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`flex-1 px-4 py-2.5 text-sm font-medium ${activeTab === "products" ? "bg-neutral-800 text-neutral-100 border-b-2 border-accent" : "text-neutral-400 hover:text-neutral-200"}`}
            >
              {t.products}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("opensource")}
              className={`flex-1 px-4 py-2.5 text-sm font-medium ${activeTab === "opensource" ? "bg-neutral-800 text-neutral-100 border-b-2 border-accent" : "text-neutral-400 hover:text-neutral-200"}`}
            >
              {t.openSource}
            </button>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            {activeTab === "products" && (
              <ListSection
                fillHeight
                lang={lang}
                title={t.products}
                items={productHuntItems}
                scoreLabel="upvotes"
                variant="producthunt"
                onItemClick={onItemClick}
                selectedItemId={selectedItemId}
                emptyMessage={
                  productHuntItems.length === 0 && productHuntError
                    ? t.productHuntUnavailable
                    : undefined
                }
              />
            )}
            {activeTab === "opensource" && (
              <ListSection
                fillHeight
                lang={lang}
                title={t.openSource}
                items={githubItems}
                scoreLabel="stars"
                variant="github"
                onItemClick={onItemClick}
                selectedItemId={selectedItemId}
                emptyMessage={
                  githubItems.length === 0 && githubError
                    ? t.githubUnavailable
                    : undefined
                }
              />
            )}
          </div>
        </div>
      </Container>
    </main>
  );
}
