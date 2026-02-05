"use client";

import { useState, useEffect } from "react";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { MainContent } from "@/components/MainContent";
import { DetailPanel } from "@/components/DetailPanel";
import { productHuntDummy, githubDummy } from "@/lib/dummyData";
import { toListItems } from "@/lib/normalize";
import { getStoredLang, setStoredLang } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import type { ListItemData } from "@/lib/types";

type PanelContent =
  | { type: "site" }
  | { type: "item"; item: ListItemData }
  | { type: "error"; message: string };

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelContent, setPanelContent] = useState<PanelContent | null>(null);
  const [productHuntItems, setProductHuntItems] = useState<ListItemData[]>(productHuntDummy);
  const [githubItems, setGithubItems] = useState<ListItemData[]>(githubDummy);
  const [productHuntError, setProductHuntError] = useState<string | null>(null);
  const [githubError, setGithubError] = useState<string | null>(null);

  useEffect(() => {
    setLang(getStoredLang());
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/data")
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setProductHuntItems((prev) =>
          data.productHunt?.length ? toListItems(data.productHunt) : prev
        );
        setGithubItems((prev) =>
          data.github?.length ? toListItems(data.github) : prev
        );
        setProductHuntError(data.productHuntError ?? null);
        setGithubError(data.githubError ?? null);
      })
      .catch((e) => {
        if (cancelled) return;
        setPanelContent({
          type: "error",
          message: e instanceof Error ? e.message : "Data unavailable. Please check back later.",
        });
        setPanelOpen(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    setStoredLang(newLang);
  };

  const openSitePanel = () => {
    setPanelContent({ type: "site" });
    setPanelOpen(true);
  };

  const openItemPanel = (item: ListItemData) => {
    setPanelContent({ type: "item", item });
    setPanelOpen(true);
  };

  const closePanel = () => {
    setPanelOpen(false);
    setPanelContent(null);
  };

  return (
    <>
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <TopBar lang={lang} onLangChange={handleLangChange} />
        <Hero lang={lang} onMoreClick={openSitePanel} />
        <MainContent
          lang={lang}
          productHuntItems={productHuntItems}
          githubItems={githubItems}
          productHuntError={productHuntError}
          githubError={githubError}
          onItemClick={openItemPanel}
          selectedItemId={panelContent?.type === "item" ? panelContent.item.id : null}
        />
      </div>
      <DetailPanel
        lang={lang}
        open={panelOpen}
        content={panelContent}
        onClose={closePanel}
      />
    </>
  );
}
