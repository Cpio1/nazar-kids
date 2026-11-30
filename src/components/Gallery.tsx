"use client";

import { motion } from "framer-motion";
import { Camera, ZoomIn } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { galleryImages } from "@/data/content";
import { useLang } from "@/i18n/LanguageProvider";
import { asset } from "@/lib/site";
import Lightbox from "./Lightbox";
import { Butterfly, Cloud, Flower, Heart, Sparkle, Star } from "./decor/Shapes";
import { Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

const MAX_TILES = 8;
const RADII = [
  "2.4rem 1.2rem 2.4rem 1.2rem",
  "1.2rem 2.4rem 1.2rem 2.4rem",
  "2rem 2rem 1.2rem 2.6rem",
  "1.2rem 2.6rem 2rem 2rem",
  "2.6rem 1.4rem 2rem 1.2rem",
  "1.4rem 2rem 2.6rem 1.4rem",
  "2rem 1.2rem 2.6rem 1.6rem",
  "1.6rem 2.6rem 1.2rem 2rem",
];
const PLACEHOLDERS = [
  { bg: "linear-gradient(150deg,#EFE7FF,#D9CBF7)", el: <Cloud className="w-[46%]" /> },
  { bg: "linear-gradient(150deg,#FFF2D6,#FBDDA2)", el: <Star className="w-[26%]" fill="#fff" /> },
  { bg: "linear-gradient(150deg,#E3F7F4,#BDEAE3)", el: <Flower className="w-[28%]" petal="#fff" /> },
  { bg: "linear-gradient(150deg,#FFE9E6,#FBC9C4)", el: <Heart className="w-[24%]" fill="#fff" /> },
  { bg: "linear-gradient(150deg,#E3F7F4,#EFE7FF)", el: <Butterfly className="w-[32%]" a="#fff" b="#F9B4AF" /> },
  { bg: "linear-gradient(150deg,#FFF2D6,#FFE9E6)", el: <Sparkle className="w-[24%]" fill="#fff" /> },
];

function Placeholders() {
  const { t } = useLang();
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <ul aria-hidden className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {PLACEHOLDERS.map((p, i) => (
          <li
            key={i}
            className={`relative grid aspect-[4/3] place-items-center sm:aspect-[16/10] overflow-hidden ${i > 3 ? "max-sm:hidden" : ""}`}
            style={{ background: p.bg, borderRadius: RADII[i] }}
          >
            <span className="anim-bob grid w-full place-items-center opacity-90" style={v({ "--dur": `${5 + i * 0.6}s`, "--delay": `-${i}s` })}>
              {p.el}
            </span>
          </li>
        ))}
      </ul>
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="max-w-sm bg-white/95 px-6 py-5 text-center shadow-[0_20px_40px_-24px_rgba(51,33,92,.6)] backdrop-blur" style={{ borderRadius: "2rem 2.6rem 2rem 2.6rem" }}>
          <span className="mx-auto mb-2 grid size-12 place-items-center rounded-full bg-lavender-soft text-lavender-deep">
            <Camera className="size-6" aria-hidden />
          </span>
          <p className="font-display text-lg font-black text-plum">{t.gallery.placeholderTitle}</p>
          <p className="mt-1 text-sm leading-snug text-plum-soft">{t.gallery.placeholderText}</p>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const images = galleryImages;
  const tiles = images.slice(0, MAX_TILES);
  const hidden = images.length - tiles.length;

  return (
    <Section
      id="gallery"
      bg="#FFF9EF"
      wave={1}
      labelledBy="gallery-title"
      decor={
        <>
          <Sparkle className="anim-twinkle absolute left-[6%] top-20 w-4" fill="#F9B4AF" />
          <Cloud className="anim-drift absolute -right-6 bottom-16 w-24" fill="#EFE7FF" style={v({ "--dur": "26s" })} />
          <Star className="anim-twinkle absolute right-[10%] top-24 w-4" fill="#8DD9D0" style={v({ "--delay": ".8s" })} />
        </>
      }
    >
      <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} intro={t.gallery.intro} accent="#F9B4AF" />

      <Reveal>
        {tiles.length === 0 ? (
          <Placeholders />
        ) : (
          <ul className="mx-auto flex w-full max-w-5xl flex-wrap justify-center gap-3 sm:gap-4">
            {tiles.map((img, i) => {
              const isLastWithMore = hidden > 0 && i === tiles.length - 1;
              return (
                <li key={img.src} className="w-[calc(50%-6px)] min-w-0 sm:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)]">
                  <motion.button
                    type="button"
                    onClick={() => setIndex(i)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    aria-label={`${t.gallery.open}: ${img.alt[lang]}`}
                    className="group relative block aspect-[4/3] w-full lg:aspect-[16/11] overflow-hidden bg-lavender-soft shadow-[0_14px_30px_-22px_rgba(51,33,92,.7)]"
                    style={{ borderRadius: RADII[i % RADII.length] }}
                  >
                    <img
                      src={asset(img.src)}
                      alt={img.alt[lang]}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-105"
                    />
                    <span className="absolute inset-0 grid place-items-center bg-plum/0 transition-colors duration-300 group-hover:bg-plum/25">
                      {isLastWithMore ? (
                        <span className="rounded-full bg-white/95 px-4 py-2 text-base font-black text-plum">
                          {t.gallery.more} +{hidden}
                        </span>
                      ) : (
                        <ZoomIn className="size-8 text-white opacity-0 drop-shadow transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                      )}
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        )}
      </Reveal>

      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </Section>
  );
}
