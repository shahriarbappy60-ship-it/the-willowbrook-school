"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/cn";

export function LanguageToggle({
  tone = "dark",
  compact = false,
  className,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}) {
  const { lang, setLang } = useLanguage();
  const isLight = tone === "light";

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-[2px] border text-[12px] font-medium overflow-hidden shrink-0",
        isLight ? "border-ivory/35 text-ivory" : "border-rule-strong text-forest",
        className
      )}
    >
      {!compact && (
        <span
          aria-hidden="true"
          className={cn(
            "pl-2.5 pr-1 opacity-70",
            isLight ? "text-ivory" : "text-ink-muted"
          )}
        >
          <Globe className="h-3.5 w-3.5" />
        </span>
      )}
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "min-h-[34px] px-2.5 transition-colors cursor-pointer whitespace-nowrap",
          lang === "en"
            ? isLight
              ? "bg-ivory text-forest"
              : "bg-forest text-ivory"
            : isLight
              ? "text-ivory/85 hover:bg-ivory/15 hover:text-ivory"
              : "text-ink-muted hover:bg-ivory-muted hover:text-forest"
        )}
      >
        EN
      </button>
      <button
        type="button"
        lang="bn"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={cn(
          "font-bengali-sans min-h-[34px] px-2.5 leading-none transition-colors cursor-pointer whitespace-nowrap",
          lang === "bn"
            ? isLight
              ? "bg-ivory text-forest"
              : "bg-forest text-ivory"
            : isLight
              ? "text-ivory/85 hover:bg-ivory/15 hover:text-ivory"
              : "text-ink-muted hover:bg-ivory-muted hover:text-forest"
        )}
      >
        বাংলা
      </button>
    </div>
  );
}
