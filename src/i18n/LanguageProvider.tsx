import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { en } from "./dictionaries/en";
import { ar } from "./dictionaries/ar";
import { fa } from "./dictionaries/fa";

export type Lang = "en" | "ar" | "fa";
type Dict = typeof en;

const DICTS: Record<Lang, Dict> = { en, ar, fa };

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("kb-lang")) as Lang | null;
    if (stored && ["en", "ar", "fa"].includes(stored)) setLangState(stored);
  }, []);

  const dir: "ltr" | "rtl" = lang === "en" ? "ltr" : "rtl";

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("kb-lang", l);
  };

  const value = useMemo<LanguageContextValue>(() => {
    const dict = DICTS[lang];
    const t = (key: string) => {
      const parts = key.split(".");
      let cur: unknown = dict;
      for (const p of parts) {
        if (cur && typeof cur === "object" && p in (cur as Record<string, unknown>)) {
          cur = (cur as Record<string, unknown>)[p];
        } else {
          return key;
        }
      }
      return typeof cur === "string" ? cur : key;
    };
    return { lang, dir, setLang, t };
  }, [lang, dir]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useT() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useT must be used inside LanguageProvider");
  return ctx;
}
