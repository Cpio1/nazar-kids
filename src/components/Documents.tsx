"use client";

import { FolderOpen } from "lucide-react";
import type { CSSProperties } from "react";
import { documentsFolderUrl } from "@/data/content";
import { useLang } from "@/i18n/LanguageProvider";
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
  const { t } = useLang();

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

      <Reveal className="mx-auto w-full max-w-md">
        <div
          className="relative flex flex-col items-center gap-5 bg-white px-6 py-7 shadow-[0_20px_40px_-30px_rgba(51,33,92,.6)] min-[420px]:flex-row min-[420px]:justify-center min-[420px]:gap-7 sm:px-10"
          style={{ borderRadius: "2.6rem 1.6rem 2.6rem 1.6rem" }}
        >
          <Sparkle aria-hidden className="anim-twinkle absolute right-6 top-4 w-3.5" fill="#F8CB78" style={v({ "--delay": ".6s" })} />
          <span className="anim-bob shrink-0" style={v({ "--dur": "6s" })}>
            <FolderArt />
          </span>
          <ButtonLink href={documentsFolderUrl} external variant="call" size="lg" icon={<FolderOpen />}>
            {t.documents.view}
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
