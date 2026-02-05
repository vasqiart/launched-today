"use client";

import { uiStrings } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import type { ListItemData } from "@/lib/types";

interface ListSectionProps {
  lang: Lang;
  title: string;
  items: ListItemData[];
  scoreLabel: "upvotes" | "stars";
  variant: "producthunt" | "github";
  onItemClick: (item: ListItemData) => void;
  /** When false, section height = content (Top10で終わる). When true, section fills parent and list scrolls (tab). */
  fillHeight?: boolean;
  /** Shown when items is empty (e.g. source failed). Keeps 100vh layout. */
  emptyMessage?: string;
  /** ID of item currently open in Detail Panel (for selected row style). */
  selectedItemId?: string | null;
}

export function ListSection({
  lang,
  title,
  items,
  scoreLabel,
  variant,
  onItemClick,
  fillHeight = false,
  emptyMessage,
  selectedItemId,
}: ListSectionProps) {
  const t = uiStrings[lang];
  const label = scoreLabel === "upvotes" ? t.upvotes : t.stars;

  return (
    <section
      className={[
        "flex flex-col min-h-0",
        fillHeight ? "h-full" : "",
      ].filter(Boolean).join(" ")}
    >
      <h2 className="shrink-0 px-3 py-2 text-sm font-semibold text-neutral-300 border-b border-neutral-800/80 bg-neutral-900/40">
        {title}
      </h2>
      {items.length === 0 && emptyMessage ? (
        <div className="flex-1 min-h-0 flex items-center justify-center px-3 py-4 text-sm text-neutral-500 text-center">
          {emptyMessage}
        </div>
      ) : (
      <ul
        className={[
          "overflow-y-auto list-none p-0 m-0",
          fillHeight ? "flex-1 min-h-0 overflow-hidden" : "min-h-0",
        ].filter(Boolean).join(" ")}
      >
        {items.map((item) => {
          const isTop3 = item.rank <= 3;
          const isSelected = selectedItemId === item.id;
          const isPH = variant === "producthunt";
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onItemClick(item)}
                className={[
                  "w-full flex items-center gap-2 px-3 text-left border-b transition-all duration-[190ms] ease-out",
                  "bg-neutral-900/20 border-neutral-800/70",
                  "hover:-translate-y-px hover:bg-neutral-900/45 hover:border-neutral-700/80",
                  "active:translate-y-0 active:bg-neutral-900/55",
                  "focus:outline-none focus:bg-neutral-800/50",
                  isSelected &&
                    "bg-neutral-900/60 border-neutral-700 ring-inset ring-1 ring-neutral-600/50",
                  isTop3 ? "py-3" : "py-2.5",
                ].filter(Boolean).join(" ")}
              >
                {/* Top3 marker */}
                <span className="shrink-0 w-2 flex items-center justify-center">
                  {isTop3 ? (
                    <span
                      aria-hidden
                      className={[
                        "block h-4 w-1 rounded-full",
                        isSelected ? "bg-accent" : "bg-accent/75",
                        "shadow-[0_0_0_1px_rgba(0,0,0,0.25)]",
                      ].join(" ")}
                    />
                  ) : (
                    <span aria-hidden className="block h-4 w-px bg-neutral-800/70" />
                  )}
                </span>

                <span className="shrink-0 w-5 text-xs text-neutral-500 font-mono">
                  {item.rank}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={[
                      "truncate text-sm text-neutral-200",
                      isTop3 ? "font-semibold" : "font-medium",
                      !isPH && "font-mono tracking-tight",
                    ].join(" ")}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs text-neutral-500 truncate">
                    {item.description}
                  </p>
                </div>
                <span
                  className={[
                    "shrink-0 text-xs tabular-nums",
                    isTop3 ? "font-semibold text-neutral-200" : "font-medium text-neutral-300",
                    isPH ? "tracking-tight" : "tracking-tighter",
                  ].join(" ")}
                >
                  {item.score} {label}
                </span>
                <span className="shrink-0 text-neutral-500" aria-hidden>
                  ↗
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      )}
    </section>
  );
}
