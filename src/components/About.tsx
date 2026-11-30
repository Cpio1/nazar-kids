"use client";

import { motion } from "framer-motion";
import { Activity, BookOpen, Brain, Languages, Palette, Puzzle, Salad } from "lucide-react";
import type { CSSProperties } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { Castle, Cloud, Flower, Sparkle, Star, Wand } from "./decor/Shapes";
import { Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

const ICONS = [BookOpen, Languages, Brain, Palette, Activity, Salad, Puzzle];
const TINTS = [
  { bg: "#EFE7FF", fg: "#6A4BC2" },
  { bg: "#E3F7F4", fg: "#1D7A70" },
  { bg: "#FFF2D6", fg: "#9A5414" },
  { bg: "#FFE9E6", fg: "#C2415A" },
  { bg: "#E3F7F4", fg: "#1D7A70" },
  { bg: "#FFF2D6", fg: "#9A5414" },
  { bg: "#EFE7FF", fg: "#6A4BC2" },
];
const RADII = [
  "2rem 1.2rem 2rem 1.2rem",
  "1.2rem 2rem 1.2rem 2rem",
  "1.6rem 2.2rem 1.2rem 1.8rem",
  "2.2rem 1.4rem 1.8rem 1.2rem",
];

export default function About() {
  const { t } = useLang();
  return (
    <Section
      id="about"
      bg="#FFF9EF"
      wave={0}
      labelledBy="about-title"
      decor={
        <>
          <Cloud className="anim-drift absolute -left-6 top-10 w-24 opacity-70" fill="#EFE7FF" style={v({ "--dur": "28s" })} />
          <Sparkle className="anim-twinkle absolute right-[6%] top-14 w-4" fill="#F8CB78" />
          <Flower className="anim-sway absolute bottom-10 left-[4%] hidden w-9 md:block" style={v({ "--dur": "6s" })} />
          <Star className="anim-twinkle absolute bottom-16 right-[5%] w-4" fill="#A98BE7" style={v({ "--delay": "1.2s" })} />
        </>
      }
    >
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.25fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} align="responsive" />
          <Reveal delay={0.05}>
            <p className="text-pretty text-lg font-bold leading-relaxed text-plum">{t.about.lead}</p>
            <p className="mt-4 text-pretty text-base leading-relaxed text-plum-soft sm:text-[17px]">{t.about.text}</p>
          </Reveal>
          <Reveal delay={0.1} className="relative mx-auto mt-6 hidden h-28 w-64 lg:mx-0 lg:block">
            <div aria-hidden className="absolute inset-0 rounded-[60%_40%_55%_45%/55%_50%_50%_45%] bg-lavender-soft" />
            <Wand className="anim-bob absolute -left-2 top-2 w-16" style={v({ "--dur": "5s" })} />
            <Castle className="absolute bottom-1 left-1/2 w-28 -translate-x-1/2" aria-hidden />
            <Sparkle className="anim-twinkle absolute right-3 top-3 w-4" fill="#F9B4AF" aria-hidden />
          </Reveal>
        </div>

        <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
          {t.about.features.map((f, i) => {
            const Icon = ICONS[i];
            const last = i === t.about.features.length - 1;
            return (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, rotate: i % 2 ? 0.8 : -0.8 }}
                className={`group flex items-center gap-3.5 bg-white p-3.5 shadow-[0_12px_28px_-20px_rgba(51,33,92,.5)] ring-1 ring-lavender/15 ${
                  last ? "min-[420px]:col-span-2" : ""
                }`}
                style={{ borderRadius: RADII[i % RADII.length] }}
              >
                <span
                  className="grid size-12 shrink-0 place-items-center transition-transform duration-300 ease-[var(--ease-soft)] group-hover:scale-110 group-hover:-rotate-6"
                  style={{ background: TINTS[i].bg, color: TINTS[i].fg, borderRadius: "46% 54% 42% 58% / 52% 44% 56% 48%" }}
                >
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15.5px] font-extrabold leading-snug text-plum">{f.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-plum-soft">{f.text}</span>
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
