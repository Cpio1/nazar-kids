"use client";

import { motion } from "framer-motion";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { AbcIcon, BalletIcon, BeltIcon, MusicIcon, RobotIcon, SaltIcon, SpeechIcon, TurkishIcon } from "./decor/ClubIcons";
import { Balloon, Cloud, Sparkle, Star } from "./decor/Shapes";
import { Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

const ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [
  AbcIcon,
  TurkishIcon,
  RobotIcon,
  BeltIcon,
  BalletIcon,
  MusicIcon,
  SpeechIcon,
  SaltIcon,
];

const TINTS = ["#EFE7FF", "#FFE9E6", "#E3F7F4", "#FFF2D6", "#FFE9E6", "#EFE7FF", "#E3F7F4", "#FFF2D6"];
const RADII = [
  "2.2rem 1.4rem 2rem 1.2rem",
  "1.4rem 2.2rem 1.2rem 2rem",
  "2rem 1.2rem 2.2rem 1.4rem",
  "1.2rem 2rem 1.4rem 2.2rem",
];
const BLOBS = [
  "48% 52% 44% 56% / 58% 54% 46% 42%",
  "56% 44% 52% 48% / 50% 58% 42% 50%",
  "44% 56% 58% 42% / 54% 46% 54% 46%",
  "52% 48% 40% 60% / 44% 52% 48% 56%",
];

export default function Clubs() {
  const { t } = useLang();
  return (
    <Section
      id="clubs"
      bg="#E7F7F4"
      wave={0}
      labelledBy="clubs-title"
      decor={
        <>
          <Cloud className="anim-drift absolute -left-6 top-20 w-24" style={v({ "--dur": "24s" })} />
          <div className="anim-arc absolute right-[4%] top-16 hidden w-7 md:block" style={v({ "--dur": "11s" })}>
            <Balloon fill="#A98BE7" className="w-full" />
          </div>
          <Sparkle className="anim-twinkle absolute bottom-14 right-[8%] w-4" fill="#F8CB78" />
          <Star className="anim-twinkle absolute bottom-20 left-[6%] w-4" fill="#F9B4AF" style={v({ "--delay": "1.3s" })} />
        </>
      }
    >
      <SectionHeading id="clubs-title" eyebrow={t.clubs.eyebrow} title={t.clubs.title} intro={t.clubs.intro} accent="#8DD9D0" />

      <ul className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {t.clubs.items.map((name, i) => {
          const Icon = ICONS[i];
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                whileHover={{ y: -6, rotate: i % 2 ? 1.2 : -1.2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 16 }}
                className="group flex h-full flex-col items-center bg-white px-2.5 pb-3.5 pt-3.5 text-center shadow-[0_14px_30px_-24px_rgba(51,33,92,.7)] sm:px-4 sm:pt-5"
                style={{ borderRadius: RADII[i % RADII.length] }}
              >
                <span
                  className="grid size-16 place-items-center transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-rotate-6 group-hover:scale-110 sm:size-20 lg:size-[84px]"
                  style={{ background: TINTS[i], borderRadius: BLOBS[i % BLOBS.length] }}
                >
                  <Icon className="size-11 sm:size-14" />
                </span>
                <h3 className="mt-3 text-balance text-[14.5px] font-extrabold leading-snug text-plum sm:text-base">{name}</h3>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
