"use client";

import { motion } from "framer-motion";
import { Baby } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { Butterfly, Cloud, Flower, Moon, Rainbow, Sparkle, Star, Sun } from "./decor/Shapes";
import { Reveal, Section, SectionHeading } from "./ui";

const v = (o: Record<string, string>) => o as CSSProperties;

/** Organic top edge for a card: clouds, rays or petals. */
function scallopPath(kind: "cloud" | "rays" | "petal") {
  const w = 300;
  const base = 30;
  let d = `M0 ${base}`;
  if (kind === "cloud") {
    const bumps = [44, 36, 52, 40, 48, 38, 42];
    let x = 0;
    const total = bumps.reduce((a, b) => a + b, 0);
    bumps.forEach((b, i) => {
      const bw = (b / total) * w;
      const h = base - (i % 2 ? 18 : 26);
      d += ` C${x} ${h} ${x + bw} ${h} ${x + bw} ${base - 4}`;
      x += bw;
    });
  } else if (kind === "rays") {
    const n = 10;
    const bw = w / n;
    for (let i = 0; i < n; i++) {
      const x = i * bw;
      d += ` Q${x + bw / 2} ${i % 2 ? 4 : 10} ${x + bw} ${base - 6}`;
    }
  } else {
    const n = 6;
    const bw = w / n;
    for (let i = 0; i < n; i++) {
      const x = i * bw;
      d += ` C${x + bw * 0.05} ${2} ${x + bw * 0.95} ${2} ${x + bw} ${base - 6}`;
    }
  }
  return `${d} L${w} ${base + 2} L0 ${base + 2} Z`;
}

function ErketaiScene() {
  return (
    <div className="relative h-full w-full">
      <Moon className="anim-bob absolute right-[12%] top-[10%] w-[18%]" style={v({ "--dur": "6s" })} />
      <Cloud className="anim-drift absolute left-[4%] top-[26%] w-[42%]" style={v({ "--dur": "12s" })} />
      <Cloud className="anim-drift absolute bottom-[6%] right-[8%] w-[46%]" style={v({ "--dur": "15s", "--delay": "-5s" })} />
      <Star className="anim-twinkle absolute left-[16%] top-[6%] w-[9%]" fill="#F8CB78" />
      <Sparkle className="anim-twinkle absolute left-[50%] top-[14%] w-[7%]" fill="#fff" style={v({ "--delay": ".8s" })} />
      <Sparkle className="anim-twinkle absolute bottom-[14%] left-[10%] w-[6%]" fill="#F9B4AF" style={v({ "--delay": "1.5s" })} />
    </div>
  );
}

function KunshuaqScene() {
  return (
    <div className="relative h-full w-full">
      <Rainbow className="absolute bottom-[-6%] left-[4%] w-[70%]" />
      <Sun className="anim-bob absolute right-[6%] top-[4%] w-[34%]" style={v({ "--dur": "7s", "--r0": "0deg", "--r1": "0deg" })} />
      <Cloud className="anim-drift absolute bottom-[2%] left-[-2%] w-[36%]" style={v({ "--dur": "11s" })} />
      <Sparkle className="anim-twinkle absolute left-[14%] top-[12%] w-[7%]" fill="#fff" />
    </div>
  );
}

function AyalaScene() {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[26%] w-full" aria-hidden>
        <path d="M0 22C40 6 70 10 100 18s70 8 100-6v28H0Z" fill="#8DD9D0" />
      </svg>
      <Flower className="anim-sway absolute bottom-[12%] left-[10%] w-[18%]" style={v({ "--dur": "5s" })} />
      <Flower className="anim-sway absolute bottom-[16%] left-[38%] w-[13%]" petal="#A98BE7" style={v({ "--dur": "6s", "--delay": "-2s" })} />
      <Flower className="anim-sway absolute bottom-[10%] right-[10%] w-[16%]" petal="#F8CB78" center="#F9B4AF" style={v({ "--dur": "5.5s", "--delay": "-1s" })} />
      <div className="anim-arc absolute left-[20%] top-[10%] w-[20%]" style={v({ "--dur": "7s" })}>
        <Butterfly className="w-full" />
      </div>
      <div className="anim-arc absolute right-[14%] top-[20%] w-[15%]" style={v({ "--dur": "8s", "--delay": "-3s" })}>
        <Butterfly a="#A98BE7" b="#8DD9D0" className="w-full" />
      </div>
    </div>
  );
}

type Theme = {
  edge: "cloud" | "rays" | "petal";
  card: string;
  sceneBg: string;
  sceneRadius: string;
  cardRadius: string;
  title: string;
  tag: string;
  scene: ReactNode;
};

const THEMES: Theme[] = [
  {
    edge: "cloud",
    card: "#EFE7FF",
    sceneBg: "linear-gradient(160deg,#B9A0EE 0%,#A98BE7 55%,#C6B2F2 100%)",
    sceneRadius: "48% 52% 44% 56% / 58% 54% 46% 42%",
    cardRadius: "1.4rem 1.4rem 2.6rem 1.6rem",
    title: "#6A4BC2",
    tag: "bg-white text-lavender-deep",
    scene: <ErketaiScene />,
  },
  {
    edge: "rays",
    card: "#FFF2D6",
    sceneBg: "linear-gradient(170deg,#FFE7B3 0%,#F8CB78 100%)",
    sceneRadius: "56% 44% 52% 48% / 50% 58% 42% 50%",
    cardRadius: "1.4rem 1.4rem 1.6rem 2.6rem",
    title: "#9A5414",
    tag: "bg-white text-gold-deep",
    scene: <KunshuaqScene />,
  },
  {
    edge: "petal",
    card: "#E9F8F4",
    sceneBg: "linear-gradient(160deg,#FFE1DE 0%,#FFD0CC 50%,#C9EFE9 100%)",
    sceneRadius: "44% 56% 58% 42% / 54% 46% 54% 46%",
    cardRadius: "1.4rem 1.4rem 2.6rem 2.6rem",
    title: "#1D7A70",
    tag: "bg-white text-mint-deep",
    scene: <AyalaScene />,
  },
];

export default function Groups() {
  const { t } = useLang();
  return (
    <Section
      id="groups"
      bg="#F4EEFF"
      wave={1}
      labelledBy="groups-title"
      decor={
        <>
          <Cloud className="anim-drift absolute -right-8 top-16 w-28 opacity-90" style={v({ "--dur": "26s" })} />
          <Sparkle className="anim-twinkle absolute left-[5%] top-24 w-4" fill="#A98BE7" />
          <Star className="anim-twinkle absolute bottom-12 left-[8%] w-4" fill="#F8CB78" style={v({ "--delay": "1s" })} />
        </>
      }
    >
      <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} intro={t.groups.intro} />

      <Reveal className="-mt-3 mb-6 flex justify-center lg:mb-4">
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-extrabold text-plum shadow-[0_8px_20px_-14px_rgba(51,33,92,.5)]">
          <Baby className="size-5 text-lavender-deep" aria-hidden />
          {t.groups.age}
        </p>
      </Reveal>

      <ul className="mx-auto grid w-full max-w-md gap-10 md:max-w-none md:grid-cols-3 md:gap-5 lg:gap-7">
        {t.groups.items.map((g, i) => {
          const th = THEMES[i];
          return (
            <motion.li
              key={g.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.article
                whileHover={{ y: -8, rotate: i === 1 ? 0 : i === 0 ? -1 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="relative h-full pt-6"
                aria-label={`${t.groups.label}: ${g.name}`}
              >
                <svg viewBox="0 0 300 32" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 top-0 h-7 w-full">
                  <path d={scallopPath(th.edge)} fill={th.card} />
                </svg>
                <div
                  className="relative flex h-full flex-col px-5 pb-5 pt-2 shadow-[0_24px_40px_-30px_rgba(51,33,92,.6)]"
                  style={{ background: th.card, borderRadius: th.cardRadius }}
                >
                  <div
                    aria-hidden
                    className="relative mx-auto aspect-[1.75] w-full overflow-hidden lg:aspect-[2]"
                    style={{ background: th.sceneBg, borderRadius: th.sceneRadius }}
                  >
                    {th.scene}
                  </div>
                  <p className="mt-3 text-[13px] font-extrabold uppercase tracking-[0.12em] text-plum-soft">{t.groups.label}</p>
                  <h3 className="font-display text-[1.8rem] font-black leading-tight" style={{ color: th.title }}>
                    «{g.name}»
                  </h3>
                  <p className="mt-1.5 text-pretty text-[15px] leading-snug text-plum-soft">{g.text}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {g.tags.map((tag) => (
                      <span key={tag} className={`rounded-full px-3 py-1 text-[13px] font-bold ${th.tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
