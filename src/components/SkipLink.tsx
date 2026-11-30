"use client";

import { useLang } from "@/i18n/LanguageProvider";

export default function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#about"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:font-extrabold focus:text-white"
    >
      {t.ui.skip}
    </a>
  );
}
