"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { dictionaries, type Dictionary, type Lang } from "./dictionaries";

export const LANG_STORAGE_KEY = "nazar-lang";
const DEFAULT_LANG: Lang = "kk";

type Ctx = { lang: Lang; t: Dictionary; setLang: (l: Lang) => void };

const LanguageContext = createContext<Ctx | null>(null);

function readStored(): Lang | null {
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    return v === "kk" || v === "ru" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Language changes ONLY when the visitor presses the switcher.
 * No detection by browser language, geolocation or system settings.
 * The manual choice is remembered in localStorage.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStored();
    if (stored) setLangState(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (ready) {
      // the inline script in <head> hides the page while a stored RU choice is applied
      requestAnimationFrame(() => document.documentElement.removeAttribute("data-lang-pending"));
    }
  }, [lang, ready]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      /* storage unavailable — language still changes for this visit */
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, t: dictionaries[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/** Runs before first paint: if RU was chosen earlier, hide the page until React applies it (no KZ→RU flash). */
export const langBootScript = `(function(){try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l==='ru'){var d=document.documentElement;d.lang='ru';d.setAttribute('data-lang-pending','');setTimeout(function(){d.removeAttribute('data-lang-pending')},1500);}}catch(e){}})();`;
