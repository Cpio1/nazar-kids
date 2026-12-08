"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { galleryImages, type GalleryImage } from "@/data/content";
import { useLang } from "@/i18n/LanguageProvider";
import { asset } from "@/lib/site";
import Lightbox from "./Lightbox";
import { Cloud, Sparkle, Star } from "./decor/Shapes";
import { Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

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

type Item = { img: GalleryImage; i: number };

/** Alternate a tall single tile with a column of two stacked tiles → asymmetric collage. */
function toColumns(images: GalleryImage[]): Item[][] {
  const cols: Item[][] = [];
  let i = 0;
  while (i < images.length) {
    const size = cols.length % 2 === 1 && images.length - i >= 3 ? 2 : 1;
    cols.push(images.slice(i, i + size).map((img, k) => ({ img, i: i + k })));
    i += size;
  }
  return cols;
}

function Tile({ item, onOpen, className = "" }: { item: Item; onOpen: (i: number) => void; className?: string }) {
  const { t, lang } = useLang();
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item.i)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      aria-label={`${t.gallery.open}: ${item.img.alt[lang]}`}
      className={`group relative block min-h-0 w-full overflow-hidden bg-lavender-soft shadow-[0_14px_30px_-22px_rgba(51,33,92,.7)] ${className}`}
      style={{ borderRadius: RADII[item.i % RADII.length] }}
    >
      <img
        src={asset(item.img.thumb ?? item.img.src)}
        alt={item.img.alt[lang]}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="size-full object-cover transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-105"
      />
      <span className="absolute inset-0 grid place-items-center bg-plum/0 transition-colors duration-300 group-hover:bg-plum/25">
        <ZoomIn className="size-8 text-white opacity-0 drop-shadow transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
      </span>
    </motion.button>
  );
}

export default function Gallery() {
  const { t } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const images = galleryImages;
  const columns = toColumns(images);
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollBy = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (images.length === 0) return null;
  const scrollable = !(atStart && atEnd);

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
        <div className="relative mx-auto w-full max-w-5xl [--h:min(60svh,340px)] sm:[--h:min(56svh,400px)] lg:[--h:min(50svh,430px)]">
          <ul
            ref={trackRef}
            onScroll={update}
            className="box-content flex h-[var(--h)] snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {columns.map((col, c) =>
              col.length === 1 ? (
                <li key={col[0].img.src} className="flex h-full w-[calc(var(--h)*0.6)] shrink-0 snap-start">
                  <Tile item={col[0]} onOpen={setIndex} className="h-full" />
                </li>
              ) : (
                <li key={col[0].img.src} className="flex h-full w-[calc(var(--h)*0.56)] shrink-0 snap-start flex-col gap-3 sm:gap-4">
                  <Tile item={col[0]} onOpen={setIndex} className={c % 4 === 1 ? "flex-[1.25]" : "flex-1"} />
                  <Tile item={col[1]} onOpen={setIndex} className={c % 4 === 1 ? "flex-1" : "flex-[1.25]"} />
                </li>
              ),
            )}
          </ul>

          {scrollable && (
            <div className="mt-2 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={atStart}
                aria-label={t.gallery.prev}
                className="grid size-11 place-items-center rounded-full bg-white text-plum shadow-[0_8px_18px_-10px_rgba(51,33,92,.5)] transition active:scale-90 disabled:opacity-40"
              >
                <ChevronLeft className="size-6" aria-hidden />
              </button>
              <div aria-hidden className="h-2 w-28 overflow-hidden rounded-full bg-[#F3E6D2] sm:w-40">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F9B4AF] to-[#A98BE7] transition-[width] duration-200"
                  style={{ width: `${Math.max(12, progress * 100)}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={atEnd}
                aria-label={t.gallery.next}
                className="grid size-11 place-items-center rounded-full bg-white text-plum shadow-[0_8px_18px_-10px_rgba(51,33,92,.5)] transition active:scale-90 disabled:opacity-40"
              >
                <ChevronRight className="size-6" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </Reveal>

      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </Section>
  );
}
