"use client";

import { uiStrings } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import { Container } from "./Container";

interface HeroProps {
  lang: Lang;
  onMoreClick: () => void;
}

export function Hero({ lang, onMoreClick }: HeroProps) {
  const t = uiStrings[lang];
  return (
    <section className="shrink-0 bg-neutral-900/50">
      <Container className="border-b border-neutral-800">
        <div className="min-h-0 py-2.5 pb-2 flex flex-col gap-1.5 max-h-[152px] overflow-hidden">
          {/* Hook */}
          <p className="text-sm md:text-base font-semibold tracking-tight text-neutral-50 line-clamp-1 shrink-0">
            {t.heroHook}
          </p>

          {/* Definition（JPは改行を反映） */}
          <p className="text-xs md:text-sm text-neutral-300 leading-snug line-clamp-2 shrink-0 whitespace-pre-line">
            {t.heroDefinition}
          </p>

          {/* Rules: 境界線キャプション（Definition に寄せる） */}
          <div className="mt-2 flex items-end justify-between gap-4 shrink-0">
            <p className="text-[10px] md:text-[11px] text-neutral-500 leading-tight line-clamp-2 opacity-90">
              {t.heroRules}
            </p>
            <button
              type="button"
              onClick={onMoreClick}
              className="shrink-0 rounded-md px-2 py-1 text-[10px] md:text-[11px] font-medium text-accent hover:bg-neutral-800/40 hover:underline"
            >
              {t.heroMore}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
