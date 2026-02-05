"use client";

import { useEffect } from "react";
import { uiStrings } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import type { ListItemData } from "@/lib/types";

type PanelContent =
  | { type: "site" }
  | { type: "item"; item: ListItemData }
  | { type: "error"; message: string };

interface DetailPanelProps {
  lang: Lang;
  open: boolean;
  content: PanelContent | null;
  onClose: () => void;
}

export function DetailPanel({ lang, open, content, onClose }: DetailPanelProps) {
  const t = uiStrings[lang];

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", handleEsc);
      return () => window.removeEventListener("keydown", handleEsc);
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50"
        aria-hidden
        onClick={onClose}
      />
      <aside
        className="fixed top-0 right-0 z-50 h-full w-full max-w-md border-l border-neutral-800 bg-neutral-900 shadow-xl overflow-y-auto"
        role="dialog"
        aria-label={content?.type === "site" ? t.panelSiteDetail : content?.type === "item" ? t.detail.panelAriaLabel : t.dataUnavailable}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-2 border-b border-neutral-800 bg-neutral-900 p-3">
          {content?.type === "item" && (
            <h2 className="text-base font-semibold text-neutral-100 truncate flex-1 min-w-0">
              {content.item.title}
            </h2>
          )}
          {content?.type === "site" && (
            <h2 className="text-base font-semibold text-neutral-100 flex-1">
              {t.panelSiteDetail}
            </h2>
          )}
          {content?.type === "error" && (
            <h2 className="text-base font-semibold text-red-400 flex-1">
              {t.dataUnavailable}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
            aria-label={t.close}
          >
            <span className="text-lg leading-none">×</span>
          </button>
        </div>

        <div className="p-4">
          {content?.type === "site" && (
            <p className="text-sm text-neutral-300 whitespace-pre-wrap">
              {t.panelSiteDetailBody}
            </p>
          )}

          {content?.type === "error" && (
            <p className="text-sm text-neutral-400 whitespace-pre-wrap">
              {content.message}
            </p>
          )}

          {content?.type === "item" && (
            <>
              {/* [2] Meta */}
              <section className="space-y-1.5">
                <p className="text-xs text-neutral-500">
                  {t.detail.sourceLabel}:{" "}
                  {content.item.source === "producthunt"
                    ? t.detail.sourceProductHunt
                    : t.detail.sourceGitHub}
                </p>
                <p className="text-xs text-neutral-500">
                  {t.detail.scoreLabel}: {content.item.score}{" "}
                  {content.item.source === "producthunt"
                    ? t.detail.upvotesUnit
                    : t.detail.starsUnit}
                </p>
                {content.item.date_key && (
                  <p className="text-xs text-neutral-500">
                    {t.detail.dateLabel}: {content.item.date_key}
                  </p>
                )}
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  <span className="text-neutral-500">{t.detail.linksLabel}:</span>
                  <a
                    href={content.item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    {t.detail.primaryLink} ↗
                  </a>
                  {content.item.secondary_url &&
                    content.item.secondary_url !== content.item.url && (
                      <a
                        href={content.item.secondary_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:underline"
                      >
                        {t.detail.secondaryLink} ↗
                      </a>
                    )}
                </div>
              </section>

              <hr className="my-4 border-neutral-800" />

              {/* [3] Editor Overview */}
              <section>
                <h3 className="text-sm font-semibold text-neutral-300">
                  {lang === "jp"
                    ? `${t.detail.editorOverviewTitle} / ${t.detail.editorOverviewTitleEn}`
                    : t.detail.editorOverviewTitle}
                </h3>
                <div className="mt-1.5 text-sm text-neutral-300 whitespace-pre-wrap">
                  {content.item.editor_overview ? (
                    lang === "jp"
                      ? content.item.editor_overview.jp
                      : content.item.editor_overview.en
                  ) : (
                    <span className="text-neutral-500 italic">
                      {t.detail.editorOverviewMissing}
                    </span>
                  )}
                </div>
              </section>

              <hr className="my-4 border-neutral-800" />

              {/* [4] Official Description */}
              <section className="space-y-4">
                {lang === "jp" ? (
                  <>
                    {/* JP: 1) 原文（一次情報） */}
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-300">
                        {`${t.detail.originalTitle} / ${t.detail.originalTitleEn}`}
                      </h3>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {content.item.source === "producthunt"
                          ? t.detail.fromProductHunt
                          : t.detail.fromGitHub}
                      </p>
                      <div className="mt-2 text-sm text-neutral-300 whitespace-pre-wrap">
                        {content.item.description_full ?? content.item.description ? (
                          content.item.description_full ?? content.item.description
                        ) : (
                          <span className="text-neutral-500 italic">
                            {t.detail.officialMissing}
                          </span>
                        )}
                      </div>
                    </div>
                    {/* JP: 2) 日本語訳（参考） */}
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-300">
                        {`${t.detail.translationTitle} / ${t.detail.translationTitleEn}`}
                      </h3>
                      <div className="mt-1.5 text-sm text-neutral-300 whitespace-pre-wrap">
                        {content.item.official_description_ja ? (
                          content.item.official_description_ja
                        ) : (
                          <span className="text-neutral-500 italic">
                            {t.detail.translationMissing}
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  /* EN: 原文のみ */
                  <>
                    <h3 className="text-sm font-semibold text-neutral-300">
                      {t.detail.officialTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      {content.item.source === "producthunt"
                        ? t.detail.fromProductHunt
                        : t.detail.fromGitHub}
                    </p>
                    <div className="mt-2 text-sm text-neutral-300 whitespace-pre-wrap">
                      {content.item.description_full ?? content.item.description ? (
                        content.item.description_full ?? content.item.description
                      ) : (
                        <span className="text-neutral-500 italic">
                          {t.detail.officialMissing}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </section>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
