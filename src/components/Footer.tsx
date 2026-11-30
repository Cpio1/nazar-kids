"use client";

import { useLang } from "@/i18n/LanguageProvider";
import { SITE } from "@/lib/site";
import { Sparkle } from "./decor/Shapes";
import { Wave } from "./ui";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative bg-plum text-white">
      <Wave fill="#33215C" variant={1} />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 pb-24 pt-8 text-center sm:px-6 md:flex-row md:justify-between md:pb-10 md:text-left">
        <div>
          <p className="flex items-center justify-center gap-2 font-display text-2xl font-black tracking-[0.06em] md:justify-start">
            <Sparkle className="anim-twinkle size-4" fill="#F8CB78" />
            НАЗАР
          </p>
          <p className="mt-1 text-sm font-bold text-white/80">{t.hero.subtitle}</p>
        </div>
        <div className="text-sm text-white/80">
          <p>{t.contacts.addressValue}</p>
          <p className="mt-1">
            <a href={SITE.phoneHref} className="font-extrabold text-white hover:text-gold">
              {SITE.phoneDisplay}
            </a>
            <span className="mx-2 opacity-50">•</span>
            {SITE.hours}
          </p>
          <p className="mt-1" suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
