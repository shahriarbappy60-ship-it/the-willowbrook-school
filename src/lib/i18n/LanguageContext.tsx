"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS, type Lang } from "./dictionary";

const LANG_KEY = "willowbrook_lang";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (typeof TRANSLATIONS)["en"] | (typeof TRANSLATIONS)["bn"];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Restore saved preference asynchronously after hydration (React 19 lint-clean)
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(LANG_KEY);
        if (stored === "bn" || stored === "en") {
          setLangState(stored);
          document.documentElement.lang = stored;
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "bn" : "en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
