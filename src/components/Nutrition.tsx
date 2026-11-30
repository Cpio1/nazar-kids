"use client";

import { motion } from "framer-motion";
import { Scale, Smile, Sprout, Zap } from "lucide-react";
import type { CSSProperties } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { Apple, Banana, Broccoli, Carrot, Cup, Pear, Plate } from "./decor/FoodArt";
import { Heart, Sparkle, Star } from "./decor/Shapes";
import { Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

const ICONS = [Zap, Sprout, Scale, Smile];
const TINTS = [
  { bg: "#FFF2D6", fg: "#9A5414" },
  { bg: "#E3F7F4", fg: "#1D7A70" },
  { bg: "#EFE7FF", fg: "#6A4BC2" },
  { bg: "#FFE9E6", fg: "#C2415A" },
];

function FoodScene({ badgeValue, badgeLabel }: { badgeValue: string; badgeLabel: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
      <div aria-hidden className="absolute inset-[4%] rounded-[58%_42%_50%_50%/46%_56%_44%_54%] bg-gradient-to-br from-peach-soft via-[#FFF4E4] to-mint-soft" />
      <div aria-hidden className="absolute inset-[14%] rounded-[46%_54%_42%_58%/52%_44%_56%_48%] border-2 border-dashed border-peach/60" />
      <Plate aria-hidden className="absolute left-1/2 top-1/2 w-[64%] -translate-x-1/2 -translate-y-1/2" />

      <Apple aria-hidden className="anim-bob absolute left-[8%] top-[10%] w-[15%]" style={v({ "--dur": "5s" })} />
      <Carrot aria-hidden className="anim-bob absolute right-[10%] top-[6%] w-[13%]" style={v({ "--dur": "6s", "--delay": "-2s", "--r0": "8deg", "--r1": "16deg" })} />
      <Banana aria-hidden className="anim-bob absolute bottom-[10%] left-[6%] w-[19%]" style={v({ "--dur": "5.6s", "--delay": "-1s" })} />
      <Broccoli aria-hidden className="anim-bob absolute bottom-[6%] right-[26%] w-[14%]" style={v({ "--dur": "6.4s", "--delay": "-3s" })} />
      <Pear aria-hidden className="anim-bob absolute right-[4%] top-[40%] w-[12%]" style={v({ "--dur": "5.2s", "--delay": "-.5s" })} />
      <Cup aria-hidden className="anim-bob absolute left-[2%] top-[44%] w-[12%]" style={v({ "--dur": "6s", "--delay": "-4s" })} />
      <Heart aria-hidden className="anim-twinkle absolute left-[34%] top-[4%] w-[5%]" />
      <Sparkle aria-hidden className="anim-twinkle absolute right-[30%] top-[16%] w-[4%]" fill="#F8CB78" style={v({ "--delay": "1s" })} />

      {/* "5 times a day" badge */}
      <motion.div
        initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
        whileInView={{ scale: 1, rotate: -8, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.2 }}
        className="absolute bottom-[4%] right-[2%] grid size-[24%] min-w-[78px] min-h-[78px] place-items-center bg-lavender-deep text-center text-white shadow-[0_14px_24px_-12px_rgba(106,75,194,.9)]"
        style={{ borderRadius: "50% 46% 52% 44% / 48% 54% 46% 52%" }}
      >
        <span className="leading-none">
          <span className="block font-display text-3xl font-black sm:text-4xl">{badgeValue}</span>
          <span className="block text-[11px] font-extrabold uppercase tracking-wide sm:text-xs">{badgeLabel}</span>
        </span>
      </motion.div>
      <Star aria-hidden className="anim-twinkle absolute bottom-[26%] right-[1%] w-[5%]" fill="#F8CB78" />
    </div>
  );
}

export default function Nutrition() {
  const { t } = useLang();
  return (
    <Section id="nutrition" bg="#FFF3EC" wave={2} labelledBy="nutrition-title">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal className="order-2 lg:order-1">
          <FoodScene badgeValue={t.nutrition.badgeValue} badgeLabel={t.nutrition.badgeLabel} />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="nutrition-title"
            eyebrow={t.nutrition.eyebrow}
            title={t.nutrition.title}
            intro={t.nutrition.intro}
            align="responsive"
            accent="#F9B4AF"
          />
          <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
            {t.nutrition.benefits.map((b, i) => {
              const Icon = ICONS[i];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="flex items-start gap-3 bg-white/90 p-4 shadow-[0_12px_28px_-22px_rgba(51,33,92,.6)]"
                  style={{ borderRadius: i % 2 ? "1.2rem 2rem 1.2rem 2rem" : "2rem 1.2rem 2rem 1.2rem" }}
                >
                  <span
                    className="grid size-11 shrink-0 place-items-center"
                    style={{ background: TINTS[i].bg, color: TINTS[i].fg, borderRadius: "46% 54% 42% 58% / 52% 44% 56% 48%" }}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[15.5px] font-extrabold leading-snug text-plum">{b.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-plum-soft">{b.text}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
