"use client";

import { motion } from "framer-motion";
import { ExternalLink, FileText, FolderOpen } from "lucide-react";
import type { CSSProperties } from "react";
import { documents, documentsFolderUrl } from "@/data/content";
import { useLang } from "@/i18n/LanguageProvider";
import { asset, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./decor/BrandIcons";
import { Sparkle, Star } from "./decor/Shapes";
import { ButtonLink, Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

function FolderArt() {
  return (
    <svg viewBox="0 0 120 100" aria-hidden className="w-28 sm:w-32">
      <path d="M10 26c0-6 4-10 10-10h26l10 10h44c6 0 10 4 10 10v46c0 6-4 10-10 10H20c-6 0-10-4-10-10Z" fill="#F8CB78" />
      <rect x="24" y="8" width="58" height="60" rx="8" fill="#fff" transform="rotate(-6 53 38)" />
      <path d="M34 24h34M34 34h28M34 44h32" stroke="#A98BE7" strokeWidth="4" strokeLinecap="round" transform="rotate(-6 53 38)" />
      <rect x="40" y="14" width="56" height="58" rx="8" fill="#FFF9EF" transform="rotate(5 68 43)" />
      <path d="M50 30h34M50 40h26" stroke="#8DD9D0" strokeWidth="4" strokeLinecap="round" transform="rotate(5 68 43)" />
      <path d="M8 44c0-6 4-10 10-10h84c6 0 10 4 10 10l-4 38c-1 6-5 10-11 10H23c-6 0-10-4-11-10Z" fill="#FBDDA2" />
      <path d="M50 62c3 3 9 3 12 0" stroke="#33215C" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="46" cy="56" r="2.6" fill="#33215C" />
      <circle cx="66" cy="56" r="2.6" fill="#33215C" />
      <circle cx="40" cy="64" r="4" fill="#F9B4AF" />
      <circle cx="72" cy="64" r="4" fill="#F9B4AF" />
    </svg>
  );
}

export default function Documents() {
  const { t, lang } = useLang();
  const hasDocs = documents.length > 0 || Boolean(documentsFolderUrl);

  return (
    <Section
      id="documents"
      bg="#FFF4DC"
      wave={2}
      fullScreen={false}
      labelledBy="documents-title"
      decor={
        <>
          <Sparkle className="anim-twinkle absolute left-[8%] top-16 w-4" fill="#A98BE7" />
          <Star className="anim-twinkle absolute bottom-14 right-[9%] w-4" fill="#F9B4AF" style={v({ "--delay": "1s" })} />
        </>
      }
    >
      <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} accent="#F8CB78" />

      <Reveal className="mx-auto w-full max-w-3xl">
        {!hasDocs ? (
          <div
            className="flex flex-col items-center gap-5 bg-white px-6 py-8 text-center shadow-[0_20px_40px_-30px_rgba(51,33,92,.6)] sm:flex-row sm:px-10 sm:text-left"
            style={{ borderRadius: "2.6rem 1.6rem 2.6rem 1.6rem" }}
          >
            <span className="anim-bob shrink-0" style={v({ "--dur": "6s" })}>
              <FolderArt />
            </span>
            <div>
              <p className="font-display text-xl font-black text-plum sm:text-2xl">{t.documents.emptyTitle}</p>
              <p className="mt-2 text-pretty text-[15px] leading-relaxed text-plum-soft sm:text-base">{t.documents.emptyText}</p>
              <ButtonLink href={SITE.whatsapp} external variant="whatsapp" icon={<WhatsAppIcon />} className="mt-4">
                {t.ui.writeWhatsapp}
              </ButtonLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            {documents.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {documents.map((d, i) => (
                  <li key={d.url}>
                    <motion.a
                      href={d.type === "pdf" ? asset(d.url) : d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex min-h-[64px] items-center gap-3 bg-white p-4 shadow-[0_14px_30px_-24px_rgba(51,33,92,.7)]"
                      style={{ borderRadius: i % 2 ? "1.2rem 2rem 1.2rem 2rem" : "2rem 1.2rem 2rem 1.2rem" }}
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold-deep">
                        <FileText className="size-5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold leading-snug text-plum">{d.title[lang]}</span>
                        <span className="text-[13px] font-bold text-plum-soft">{t.documents.types[d.type]}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-extrabold text-lavender-deep">
                        {t.documents.open}
                        <ExternalLink className="size-4" aria-hidden />
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            )}
            {documentsFolderUrl && (
              <div className="flex justify-center pt-2">
                <ButtonLink href={documentsFolderUrl} external variant="call" icon={<FolderOpen />}>
                  {t.documents.all}
                </ButtonLink>
              </div>
            )}
          </div>
        )}
      </Reveal>
    </Section>
  );
}
