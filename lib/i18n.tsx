import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";
export type L = { en: string; ar: string };

type Ctx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  isAr: boolean;
  t: (l: L | string) => string;
  toggle: () => void;
  setLang: (l: Lang) => void;
};

const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const s = localStorage.getItem("alkhazar-lang");
      if (s === "ar" || s === "en") return s;
    } catch {
      /* ignore */
    }
    return "en";
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem("alkhazar-lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  const t = useCallback((l: L | string) => (typeof l === "string" ? l : l[lang]), [lang]);
  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggle = useCallback(() => setLangState((p) => (p === "en" ? "ar" : "en")), []);

  const value = useMemo(() => ({ lang, dir, isAr: lang === "ar", t, toggle, setLang }) as Ctx, [lang, dir, t, toggle, setLang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang outside provider");
  return c;
}
