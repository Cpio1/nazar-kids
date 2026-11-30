"use client";

import { motion } from "framer-motion";
import { LANGS } from "@/i18n/dictionaries";
import { useLang } from "@/i18n/LanguageProvider";

export default function LanguageSwitcher({ id, className = "" }: { id: string; className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.ui.langLabel}
      className={`relative inline-flex h-11 items-center rounded-full bg-lavender-soft p-1 ring-1 ring-lavender/30 ${className}`}
    >
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            aria-label={l.full}
            onClick={() => setLang(l.code)}
            className={`relative z-10 h-9 min-w-11 rounded-full px-3 text-sm font-black tracking-wide transition-colors duration-200 ${
              active ? "text-white" : "text-plum-soft hover:text-plum"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-lavender-deep shadow-[0_6px_14px_-6px_rgba(106,75,194,.8)]"
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
              />
            )}
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
