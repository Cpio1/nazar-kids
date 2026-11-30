"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/data/content";
import { useLang } from "@/i18n/LanguageProvider";
import { asset } from "@/lib/site";

type Props = { images: GalleryImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void };

export default function Lightbox({ images, index, onClose, onIndex }: Props) {
  const { t, lang } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [dir, setDir] = useState(0);
  const open = index !== null;
  const count = images.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null || count < 2) return;
      setDir(delta);
      onIndex((index + delta + count) % count);
    },
    [index, count, onIndex],
  );

  // keyboard, scroll lock, focus management
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      root.style.overflow = prevOverflow;
      lastFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const nodes = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {open && img && (
        <motion.div
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.dialog}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-plum/88 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.close}
            className="absolute right-3 top-3 z-10 grid size-12 place-items-center rounded-full bg-white text-plum shadow-lg transition-transform active:scale-90 sm:right-5 sm:top-5"
          >
            <X className="size-6" aria-hidden />
          </button>

          <div className="relative flex h-full max-h-[86svh] w-full max-w-5xl items-center justify-center overflow-hidden" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img
                key={img.src}
                src={asset(img.src)}
                alt={img.alt[lang]}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d > 0 ? 80 : d < 0 ? -80 : 0, opacity: 0, scale: 0.96 }),
                  center: { x: 0, opacity: 1, scale: 1 },
                  exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, scale: 0.96 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={onDragEnd}
                draggable={false}
                className="max-h-full max-w-full touch-pan-y select-none rounded-[1.6rem] object-contain shadow-2xl"
              />
            </AnimatePresence>
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.gallery.prev}
                className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-plum shadow-lg transition-transform active:scale-90 sm:left-5"
              >
                <ChevronLeft className="size-7" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.gallery.next}
                className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-plum shadow-lg transition-transform active:scale-90 sm:right-5"
              >
                <ChevronRight className="size-7" aria-hidden />
              </button>
            </>
          )}

          <p aria-live="polite" className="absolute bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 rounded-full bg-white/95 px-4 py-1.5 text-sm font-extrabold text-plum">
            {index! + 1} / {count}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
