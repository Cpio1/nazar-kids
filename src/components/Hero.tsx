"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import type { CSSProperties } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { heroImage } from "@/data/content";
import { asset, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./decor/BrandIcons";
import { LittleFairy, LittleWizard } from "./decor/Mascots";
import { Balloon, Butterfly, Cloud, Moon, Rainbow, Sparkle, Star } from "./decor/Shapes";
import { ButtonLink } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

const LETTERS = [
  { ch: "Н", color: "#6A4BC2" },
  { ch: "А", color: "#C2415A" },
  { ch: "З", color: "#1D7A70" },
  { ch: "А", color: "#9A5414" },
  { ch: "Р", color: "#6A4BC2" },
];

const STAT_STYLES = [
  { bg: "#EFE7FF", color: "#6A4BC2", radius: "1.6rem 2.4rem 1.4rem 2.2rem" },
  { bg: "#FFF2D6", color: "#9A5414", radius: "2.4rem 1.4rem 2.2rem 1.6rem" },
  { bg: "#E3F7F4", color: "#1D7A70", radius: "1.4rem 2.2rem 2.4rem 1.5rem" },
  { bg: "#FFE9E6", color: "#C2415A", radius: "2.2rem 1.6rem 1.5rem 2.4rem" },
];

const FRAME_RADIUS = "38% 46% 34% 42% / 24% 26% 22% 25%";

function HeroScene() {
  const { lang } = useLang();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[500px]">
      {/* glowing blob */}
      <div aria-hidden className="absolute inset-[4%] rounded-[46%_54%_42%_58%/52%_44%_56%_48%] bg-gradient-to-br from-lavender-soft via-[#FFF0F6] to-gold-soft" />
      <Rainbow aria-hidden className="absolute left-[8%] top-[3%] w-[84%] opacity-90" />

      {/* real photo in a fairy-tale organic frame */}
      <div className="absolute left-1/2 top-[9%] z-10 aspect-[4/5] w-[60%] -translate-x-1/2">
        <div
          aria-hidden
          className="absolute inset-0 translate-x-[5%] translate-y-[3%] rotate-[5deg] bg-gradient-to-br from-[#D9CBF7] to-[#FBC9C4]"
          style={{ borderRadius: FRAME_RADIUS }}
        />
        <div
          className="relative size-full overflow-hidden border-[5px] border-white bg-lavender-soft shadow-[0_24px_44px_-22px_rgba(51,33,92,.55)] sm:border-[7px]"
          style={{ borderRadius: FRAME_RADIUS }}
        >
          <img
            src={asset(heroImage.src)}
            alt={heroImage.alt[lang]}
            width={723}
            height={1280}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-[50%_30%]"
          />
        </div>
      </div>

      <div aria-hidden>
        <Moon className="anim-bob absolute right-[3%] top-[2%] z-20 w-[14%]" style={v({ "--dur": "7s" })} />
        <Sparkle className="anim-twinkle absolute left-[8%] top-[6%] w-[6%]" fill="#F8CB78" />
        <Sparkle className="anim-twinkle absolute right-[22%] top-[1%] z-20 w-[4%]" fill="#A98BE7" style={v({ "--delay": "1.1s" })} />
        <Star className="anim-twinkle absolute left-[16%] top-[44%] z-20 w-[5%]" fill="#F9B4AF" style={v({ "--delay": ".5s" })} />
        <Sparkle className="anim-twinkle absolute right-[6%] top-[40%] z-20 w-[4.5%]" fill="#8DD9D0" style={v({ "--delay": "1.7s" })} />

        <div className="anim-arc absolute left-[2%] top-[20%] w-[9%]" style={v({ "--dur": "10s" })}>
          <Balloon fill="#F9B4AF" className="w-full" />
        </div>
        <div className="anim-arc absolute left-[9%] top-[29%] w-[7%]" style={v({ "--dur": "12s", "--delay": "-4s" })}>
          <Balloon fill="#8DD9D0" className="w-full" />
        </div>
        <Butterfly className="anim-bob absolute right-[7%] top-[54%] z-20 w-[9%]" style={v({ "--dur": "5s" })} />

        {/* mascots */}
        <div className="anim-bob absolute bottom-[2%] left-[-1%] z-30 w-[25%]" style={v({ "--dur": "4.6s", "--r0": "-3deg", "--r1": "2deg" })}>
          <LittleWizard className="w-full drop-shadow-[0_10px_12px_rgba(51,33,92,.18)]" />
        </div>
        <div className="anim-bob absolute bottom-[3%] right-[-1%] z-30 w-[27%]" style={v({ "--dur": "5.2s", "--delay": "-1.5s", "--r0": "2deg", "--r1": "-3deg" })}>
          <LittleFairy className="w-full drop-shadow-[0_10px_12px_rgba(51,33,92,.18)]" />
        </div>
        <Cloud className="anim-drift absolute bottom-[-1%] left-[22%] z-20 w-[34%] opacity-95" style={v({ "--dur": "14s" })} />
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-[#F3EBFF] via-[#FDF4FA] to-milk pt-[var(--header-h)]">
      {/* sky decor */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="anim-drift absolute left-[-4%] top-[14%] w-28 opacity-80 sm:w-40" style={v({ "--dur": "30s" })} />
        <Cloud className="anim-drift absolute right-[-3%] top-[8%] hidden w-36 opacity-70 md:block" style={v({ "--dur": "38s", "--delay": "-12s" })} />
        <Cloud className="anim-drift absolute bottom-[10%] left-[38%] hidden w-32 opacity-60 lg:block" style={v({ "--dur": "34s", "--delay": "-6s" })} />
        <Sparkle className="anim-twinkle absolute left-[6%] top-[58%] hidden w-4 sm:block" fill="#A98BE7" />
        <Sparkle className="anim-twinkle absolute left-[46%] top-[16%] w-3" fill="#F8CB78" style={v({ "--delay": ".9s" })} />
        <Star className="anim-twinkle absolute right-[44%] bottom-[22%] hidden w-4 lg:block" fill="#F9B4AF" style={v({ "--delay": "1.4s" })} />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-10">
        <div className="text-center lg:text-left">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-[13px] font-extrabold tracking-wide text-plum-soft shadow-[0_6px_16px_-10px_rgba(51,33,92,.45)] sm:text-sm">
            <Sparkle className="anim-twinkle size-3.5" fill="#F8CB78" />
            {t.hero.badge}
          </p>

          <h1 id="hero-title" className="font-display text-[4.1rem] font-black leading-[0.95] tracking-[0.04em] min-[380px]:text-[4.6rem] sm:text-[5.6rem] lg:text-[6.4rem] xl:text-[7rem]">
            <span className="sr-only">НАЗАР</span>
            <span aria-hidden className="inline-flex">
              {LETTERS.map((l, i) => (
                <span
                  key={i}
                  className="hero-letter drop-shadow-[0_4px_0_rgba(255,255,255,.9)]"
                  style={v({ color: l.color, "--delay": `${i * 0.06}s` })}
                >
                  {l.ch}
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-3 text-balance font-display text-[1.45rem] font-extrabold leading-tight text-plum sm:text-3xl lg:text-[2rem]">
            {t.hero.subtitle}
          </p>
          <p className="mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-plum-soft sm:text-lg lg:mx-0">
            {t.hero.text}
          </p>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 min-[400px]:flex-row min-[400px]:items-center lg:justify-start">
            <ButtonLink href={SITE.whatsapp} external variant="whatsapp" size="lg" icon={<WhatsAppIcon />}>
              {t.ui.whatsapp}
            </ButtonLink>
            <ButtonLink href={SITE.phoneHref} variant="call" size="lg" icon={<Phone />} aria-label={`${t.ui.call}: ${SITE.phoneDisplay}`}>
              {t.ui.call}
            </ButtonLink>
          </div>

          <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:max-w-[560px]">
            {t.hero.stats.map((s, i) => (
              <motion.li
                key={i}
                whileHover={{ y: -4, rotate: i % 2 ? 1.5 : -1.5 }}
                transition={{ type: "spring", stiffness: 400, damping: 16 }}
                className="flex flex-col items-center justify-center px-2 py-3 text-center"
                style={{ background: STAT_STYLES[i].bg, borderRadius: STAT_STYLES[i].radius }}
              >
                <span className="font-display text-2xl font-black leading-none" style={{ color: STAT_STYLES[i].color }}>
                  {s.value}
                </span>
                <span className="mt-1 text-[13px] font-bold leading-tight text-plum-soft">{s.label}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
