"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { Sparkle } from "./decor/Shapes";

/* ───────────── Button link (snappy feedback, squash & stretch on press) ───────────── */

type Variant = "whatsapp" | "call" | "soft" | "instagram" | "map";

const variants: Record<Variant, string> = {
  whatsapp: "bg-wa text-white shadow-[0_10px_24px_-10px_rgba(15,122,67,.7)]",
  call: "bg-lavender-deep text-white shadow-[0_10px_24px_-10px_rgba(106,75,194,.75)]",
  soft: "bg-white text-plum ring-2 ring-lavender/40 shadow-[0_8px_20px_-12px_rgba(51,33,92,.35)]",
  instagram: "bg-gradient-to-r from-peach-deep to-lavender-deep text-white shadow-[0_10px_24px_-10px_rgba(194,65,90,.6)]",
  map: "bg-mint-deep text-white shadow-[0_10px_24px_-10px_rgba(29,122,112,.7)]",
};

type ButtonLinkProps = Omit<HTMLMotionProps<"a">, "children"> & {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  external?: boolean;
  size?: "md" | "lg";
};

export function ButtonLink({ variant = "soft", icon, children, external, size = "md", className = "", ...rest }: ButtonLinkProps) {
  const sizes = size === "lg" ? "min-h-[52px] px-6 text-base" : "min-h-11 px-5 text-[15px]";
  return (
    <motion.a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -3 }}
      whileTap={{ scaleX: 1.06, scaleY: 0.9, y: 1 }}
      transition={{ type: "spring", stiffness: 520, damping: 18 }}
      className={`inline-flex select-none items-center justify-center gap-2 rounded-full font-extrabold tracking-[0.01em] ${sizes} ${variants[variant]} ${className}`}
      {...rest}
    >
      {icon && <span className="grid size-5 shrink-0 place-items-center [&>svg]:size-5">{icon}</span>}
      <span>{children}</span>
    </motion.a>
  );
}

/* ───────────── Reveal on scroll (once — never hides again) ───────────── */

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 22,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Section heading ───────────── */

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  accent = "#A98BE7",
  id,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left" | "responsive";
  accent?: string;
}) {
  const center = align === "center";
  const alignCls = center ? "text-center" : align === "left" ? "text-left" : "text-center lg:text-left";
  return (
    <Reveal className={`mb-7 lg:mb-9 ${alignCls}`}>
      <p
        className={`mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-plum-soft shadow-[0_6px_16px_-10px_rgba(51,33,92,.4)]`}
      >
        <Sparkle className="size-3.5 anim-twinkle" fill={accent} />
        {eyebrow}
      </p>
      <h2 id={id} className="text-balance font-display text-[1.95rem] font-black leading-[1.1] text-plum sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {intro && (
        <p className={`mt-3 text-pretty text-base text-plum-soft sm:text-lg ${center ? "mx-auto max-w-xl" : align === "left" ? "max-w-lg" : "mx-auto max-w-lg lg:mx-0"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/* ───────────── Wavy transition between sections ───────────── */

const WAVES = [
  "M0 40C120 10 240 6 360 22s240 30 360 16 240-34 360-30 240 22 360 22V60H0Z",
  "M0 30C160 50 300 0 460 12s260 44 420 28 240-30 360-22 160 18 200 14V60H0Z",
  "M0 46C140 26 220 4 380 10s240 40 400 34 260-36 420-30 180 22 240 20V60H0Z",
];

export function Wave({ fill, variant = 0, className = "" }: { fill: string; variant?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden
      focusable={false}
      className={`pointer-events-none absolute inset-x-0 bottom-full block h-7 w-full translate-y-px sm:h-10 lg:h-12 ${className}`}
    >
      <path d={WAVES[variant % WAVES.length]} fill={fill} />
    </svg>
  );
}

/* ───────────── Section shell ───────────── */

export function Section({
  id,
  bg,
  wave = 0,
  decor,
  children,
  fullScreen = true,
  labelledBy,
}: {
  id: string;
  bg: string;
  wave?: number;
  decor?: ReactNode;
  children: ReactNode;
  fullScreen?: boolean;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="relative" style={{ background: bg } as CSSProperties}>
      <Wave fill={bg} variant={wave} />
      {decor && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {decor}
        </div>
      )}
      <div
        className={`relative mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:py-14 ${
          fullScreen ? "lg:min-h-[calc(100svh-var(--header-h))]" : ""
        }`}
      >
        {children}
      </div>
    </section>
  );
}
