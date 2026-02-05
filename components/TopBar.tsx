"use client";

import type { Lang } from "@/lib/i18n";
import { uiStrings } from "@/lib/i18n";
import { useState } from "react";
import { Container } from "./Container";

type LogoSource = "svg" | "png" | "placeholder";

interface TopBarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const LOGO_CLASS =
  "h-12 sm:h-14 md:h-16 lg:h-[72px] max-h-[80px] w-auto min-w-[140px] object-contain object-left select-none";

export function TopBar({ lang, onLangChange }: TopBarProps) {
  const t = uiStrings[lang];
  const [logoSource, setLogoSource] = useState<LogoSource>("svg");
  return (
    <header className="shrink-0 min-h-[72px] md:min-h-[80px] flex items-center bg-neutral-900/80 border-b border-neutral-800">
      <Container className="flex items-center justify-between gap-4 py-4 md:py-5">
        <div className="flex items-center min-w-0 flex-1">
          <a
            href="/"
            className="flex items-center gap-3 py-1 pr-2 -ml-1 rounded-md hover:opacity-90 transition-opacity"
            aria-label={t.siteName}
          >
            {logoSource === "svg" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/brand/launched-today-logo.svg"
                alt="Launched Today"
                className={LOGO_CLASS}
                onError={() => setLogoSource("png")}
              />
            )}
            {logoSource === "png" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/brand/launched-today-logo.png"
                alt="Launched Today"
                className={LOGO_CLASS}
                onError={() => setLogoSource("placeholder")}
              />
            )}
            {logoSource === "placeholder" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/brand/placeholder-logo.svg"
                alt=""
                className={LOGO_CLASS}
                aria-hidden
              />
            )}
            <span className="sr-only">{t.siteName}</span>
          </a>
        </div>
        <div className="flex items-center shrink-0">
          <div className="flex rounded-md border border-neutral-700 bg-neutral-800 p-0.5">
            <button
              type="button"
              onClick={() => onLangChange("en")}
              className={`rounded px-2.5 py-1 text-sm ${lang === "en" ? "bg-accent text-white" : "text-neutral-400 hover:text-neutral-200"}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLangChange("jp")}
              className={`rounded px-2.5 py-1 text-sm ${lang === "jp" ? "bg-accent text-white" : "text-neutral-400 hover:text-neutral-200"}`}
            >
              JP
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
