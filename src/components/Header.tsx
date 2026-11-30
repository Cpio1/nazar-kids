"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { SECTION_IDS, SITE, type SectionId } from "@/lib/site";
import LanguageSwitcher from "./LanguageSwitcher";
import { Sparkle } from "./decor/Shapes";
import { WhatsAppIcon } from "./decor/BrandIcons";
import { ButtonLink } from "./ui";

const DOTS = ["#A98BE7", "#F8CB78", "#8DD9D0", "#F9B4AF", "#A98BE7", "#F8CB78", "#8DD9D0"];

export function Logo({ onClick }: { onClick: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  const { t } = useLang();
  return (
    <a href="#top" onClick={onClick} aria-label={t.ui.logoLabel} className="group flex min-h-11 items-center gap-2 rounded-2xl pr-2">
      <span className="relative grid size-9 place-items-center min-[360px]:size-10 lg:size-11">
        <svg viewBox="0 0 44 44" aria-hidden className="absolute inset-0 size-full transition-transform duration-500 ease-[var(--ease-soft)] group-hover:rotate-12">
          <path d="M22 2c4 0 6 4 9 5s8 0 10 4-1 7 0 11 3 7 0 10-8 1-10 4-5 6-9 6-6-4-9-5-8 0-10-4 1-7 0-11-3-7 0-10 8-1 10-4 5-6 9-6Z" fill="#A98BE7" />
        </svg>
        <Sparkle className="relative size-5" fill="#FFF9EF" />
      </span>
      <span className="font-display text-[1.25rem] font-black min-[360px]:text-[1.45rem] leading-none tracking-[0.06em] text-plum lg:text-[1.6rem]">
        НАЗАР
      </span>
    </a>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 120 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);
  return active;
}

export default function Header() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll while the mobile menu is open; close on Escape / desktop resize
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const goTo = useCallback(
    (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      setOpen(false);
      document.documentElement.style.overflow = "";
      const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
      requestAnimationFrame(() => {
        if (id === "top") {
          window.scrollTo({ top: 0, behavior });
          history.replaceState(null, "", window.location.pathname + window.location.search);
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
          history.replaceState(null, "", `#${id}`);
        }
      });
    },
    [reduce],
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-milk/92 shadow-[0_8px_30px_-18px_rgba(51,33,92,.35)] backdrop-blur-md" : "bg-milk/60 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 min-[360px]:px-4 sm:px-6">
          <Logo onClick={goTo("top")} />

          <nav aria-label={t.ui.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={goTo(id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`relative flex h-11 items-center rounded-full px-3 text-[15px] font-bold transition-colors duration-200 xl:px-3.5 ${
                      active === id ? "text-plum" : "text-plum-soft hover:text-plum"
                    }`}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-lavender-soft"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 min-[360px]:gap-2">
            <LanguageSwitcher id="header" />
            <span className="hidden xl:block">
              <ButtonLink href={SITE.phoneHref} variant="call" icon={<Phone />} aria-label={`${t.ui.call}: ${SITE.phoneDisplay}`}>
                {t.ui.call}
              </ButtonLink>
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
              className="grid size-11 place-items-center rounded-full bg-plum text-white lg:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={open ? "x" : "m"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="grid place-items-center"
                >
                  {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 top-[var(--header-h)] z-[45] bg-plum/30 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              className="fixed inset-x-0 top-[var(--header-h)] z-[45] max-h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain rounded-b-[2.25rem] bg-milk px-4 pb-6 pt-2 shadow-[0_24px_40px_-20px_rgba(51,33,92,.45)] lg:hidden"
              initial={{ y: -24, opacity: 0, scaleY: 0.96 }}
              animate={{ y: 0, opacity: 1, scaleY: 1 }}
              exit={{ y: -16, opacity: 0, scaleY: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
            >
              <nav aria-label={t.ui.mainNav}>
                <ul className="grid gap-1 sm:grid-cols-2">
                  {SECTION_IDS.map((id, i) => (
                    <motion.li
                      key={id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i + 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <a
                        href={`#${id}`}
                        onClick={goTo(id)}
                        className={`flex min-h-[52px] items-center gap-3 rounded-2xl px-4 text-[17px] font-extrabold text-plum transition-colors active:bg-lavender-soft ${
                          active === id ? "bg-lavender-soft" : "hover:bg-white"
                        }`}
                      >
                        <span className="size-2.5 rounded-full" style={{ background: DOTS[i] }} />
                        {t.nav[id]}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 grid grid-cols-2 gap-2 [&>a]:whitespace-nowrap [&>a]:!px-3">
                <ButtonLink href={SITE.whatsapp} external variant="whatsapp" icon={<WhatsAppIcon />}>
                  {t.ui.whatsapp}
                </ButtonLink>
                <ButtonLink href={SITE.phoneHref} variant="call" icon={<Phone />}>
                  {t.ui.call}
                </ButtonLink>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
