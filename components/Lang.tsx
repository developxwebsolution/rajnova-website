"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "hi";
const KEY = "rajnova_lang";
const Ctx = createContext<{ lang: Lang; set: (l: Lang) => void }>({ lang: "en", set: () => {} });

/**
 * English is always what the server (and Google) sees. A visitor's choice of Hindi is remembered
 * in this browser and applied after load.
 */
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s === "hi" || s === "en") setLang(s); } catch { /* storage blocked */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "hi" ? "hi" : "en-IN"; }, [lang]);
  const set = (l: Lang) => { setLang(l); try { localStorage.setItem(KEY, l); } catch { /* storage blocked */ } };
  return <Ctx.Provider value={{ lang, set }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
/** Pick the Hindi or English string for the current language. */
export const useT = () => { const { lang } = useLang(); return (en: string, hi: string) => (lang === "hi" ? hi : en); };
/** Inline text that switches language: <T en="Home" hi="होम" /> */
export function T({ en, hi }: { en: string; hi: string }) { return <>{useLang().lang === "hi" ? hi : en}</>; }

export function LangToggle() {
  const { lang, set } = useLang();
  const next: Lang = lang === "hi" ? "en" : "hi";
  return (
    <button type="button" className="toolbtn lang" onClick={() => set(next)} aria-label={lang === "hi" ? "Switch to English" : "हिन्दी में देखें"} title={lang === "hi" ? "English" : "हिन्दी"}>
      <span aria-hidden="true">{lang === "hi" ? "EN" : "हि"}</span>
    </button>
  );
}
