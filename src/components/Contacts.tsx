"use client";

import { motion } from "framer-motion";
import { Building2, Clock, MapPin, Phone } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { SITE } from "@/lib/site";
import { InstagramIcon, MapMarkIcon, WhatsAppIcon } from "./decor/BrandIcons";
import { LittleFairy, LittleWizard } from "./decor/Mascots";
import { Balloon, Cloud, Rainbow, Sparkle, Star } from "./decor/Shapes";
import { ButtonLink, Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

function Row({ icon, label, children, tint }: { icon: ReactNode; label: string; children: ReactNode; tint: { bg: string; fg: string } }) {
  return (
    <li className="flex items-start gap-3.5">
      <span
        className="grid size-11 shrink-0 place-items-center [&>svg]:size-5"
        style={{ background: tint.bg, color: tint.fg, borderRadius: "46% 54% 42% 58% / 52% 44% 56% 48%" }}
      >
        {icon}
      </span>
      <span className="min-w-0 pt-0.5">
        <span className="block text-[13px] font-extrabold uppercase tracking-[0.08em] text-plum-soft">{label}</span>
        <span className="block text-[16px] font-extrabold leading-snug text-plum sm:text-[17px]">{children}</span>
      </span>
    </li>
  );
}

export default function Contacts() {
  const { t } = useLang();
  return (
    <Section
      id="contacts"
      bg="#F4EEFF"
      wave={0}
      labelledBy="contacts-title"
      decor={
        <>
          <Cloud className="anim-drift absolute -left-8 top-24 w-28" style={v({ "--dur": "28s" })} />
          <Sparkle className="anim-twinkle absolute right-[7%] top-20 w-4" fill="#F8CB78" />
          <Star className="anim-twinkle absolute bottom-20 left-[5%] w-4" fill="#8DD9D0" style={v({ "--delay": "1.4s" })} />
        </>
      }
    >
      <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} intro={t.contacts.intro} />

      <div className="mx-auto grid w-full max-w-5xl items-stretch gap-5 lg:grid-cols-2 lg:gap-7">
        <Reveal>
          <div className="h-full bg-white p-6 shadow-[0_24px_44px_-32px_rgba(51,33,92,.7)] sm:p-8" style={{ borderRadius: "2.6rem 1.6rem 2.6rem 1.6rem" }}>
            <ul className="grid gap-5">
              <Row icon={<Building2 />} label={t.contacts.org} tint={{ bg: "#EFE7FF", fg: "#6A4BC2" }}>
                {SITE.name}
              </Row>
              <Row icon={<MapPin />} label={t.contacts.address} tint={{ bg: "#E3F7F4", fg: "#1D7A70" }}>
                {t.contacts.addressValue}
              </Row>
              <Row icon={<Phone />} label={t.contacts.phone} tint={{ bg: "#FFE9E6", fg: "#C2415A" }}>
                <a href={SITE.phoneHref} className="inline-flex min-h-11 items-center underline decoration-peach decoration-2 underline-offset-4 hover:text-lavender-deep">
                  {SITE.phoneDisplay}
                </a>
              </Row>
              <Row icon={<Clock />} label={t.contacts.hours} tint={{ bg: "#FFF2D6", fg: "#9A5414" }}>
                {SITE.hours}
              </Row>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-br from-lavender-deep to-[#8A6BDA] p-6 text-white shadow-[0_24px_44px_-28px_rgba(106,75,194,.9)] sm:p-8" style={{ borderRadius: "1.6rem 2.6rem 1.6rem 2.6rem" }}>
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <Rainbow className="absolute -right-6 -top-4 w-40 opacity-30" />
              <Sparkle className="anim-twinkle absolute left-[46%] top-5 w-3.5" fill="#F8CB78" />
              <div className="anim-arc absolute right-6 top-16 w-6" style={v({ "--dur": "9s" })}>
                <Balloon fill="#F9B4AF" className="w-full" />
              </div>
            </div>
            <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-1 [&>a]:whitespace-nowrap [&>a]:!px-4">
              <ButtonLink href={SITE.phoneHref} variant="soft" icon={<Phone />} size="lg" className="!ring-0">
                {t.ui.call}
              </ButtonLink>
              <ButtonLink href={SITE.whatsapp} external variant="whatsapp" icon={<WhatsAppIcon />} size="lg">
                {t.ui.writeWhatsapp}
              </ButtonLink>
              <ButtonLink href={SITE.instagram} external variant="instagram" icon={<InstagramIcon />} size="lg">
                {t.ui.instagram}
              </ButtonLink>
              <ButtonLink href={SITE.twoGis} external variant="map" icon={<MapMarkIcon />} size="lg">
                {t.ui.open2gis}
              </ButtonLink>
            </div>
            <div aria-hidden className="relative mt-6 flex flex-1 items-end justify-center gap-2">
              <motion.div className="anim-bob w-20 sm:w-24" style={v({ "--dur": "4.6s" })}>
                <LittleWizard className="w-full" />
              </motion.div>
              <motion.div className="anim-bob w-[88px] sm:w-[104px]" style={v({ "--dur": "5.2s", "--delay": "-2s" })}>
                <LittleFairy className="w-full" />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
