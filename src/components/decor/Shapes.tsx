import type { CSSProperties, SVGProps } from "react";

/** Small original decorative SVG elements. All are aria-hidden and pointer-events free. */

type P = SVGProps<SVGSVGElement> & { style?: CSSProperties };

const base = { "aria-hidden": true, focusable: false } as const;

export function Cloud({ fill = "#fff", ...p }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 120 64" {...base} {...p}>
      <path
        d="M28 58C13 58 5 48 8 37c3-9 12-13 20-11 2-12 14-20 27-17 7-8 24-8 31 4 12-4 25 5 24 18 9 3 11 13 6 20-3 5-8 7-14 7H28Z"
        fill={fill}
      />
      <path d="M22 50c8 3 60 4 80 0" stroke="#000" strokeOpacity=".04" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Sparkle({ fill = "#F8CB78", ...p }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M12 0c1 7 4.5 10.5 12 12-7.5 1.5-11 5-12 12-1-7-4.5-10.5-12-12C7.5 10.5 11 7 12 0Z" fill={fill} />
    </svg>
  );
}

export function Star({ fill = "#F8CB78", ...p }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path
        d="m12 2.2 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.2l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.2Z"
        fill={fill}
        stroke={fill}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Moon({ fill = "#F8CB78", ...p }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 56 56" {...base} {...p}>
      <path d="M33 4a24 24 0 1 0 19 34A19 19 0 0 1 33 4Z" fill={fill} />
      <circle cx="22" cy="30" r="2.4" fill="#fff" opacity=".5" />
      <circle cx="28" cy="42" r="1.6" fill="#fff" opacity=".5" />
      <path d="M19 37c2 2 5 2 7 0" stroke="#33215C" strokeOpacity=".55" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M17 31.5c1-1 2.4-1 3.4 0M25 31.5c1-1 2.4-1 3.4 0" stroke="#33215C" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Rainbow(p: P) {
  const arcs = ["#F9B4AF", "#F8CB78", "#8DD9D0", "#A98BE7"];
  return (
    <svg viewBox="0 0 200 104" {...base} {...p}>
      {arcs.map((c, i) => {
        const r = 88 - i * 14;
        return (
          <path
            key={c}
            d={`M${100 - r} 100A${r} ${r} 0 0 1 ${100 + r} 100`}
            stroke={c}
            strokeWidth="13"
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
    </svg>
  );
}

export function Balloon({ fill = "#F9B4AF", ...p }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 40 84" {...base} {...p}>
      <path d="M20 46c-2 8 4 14 0 22s3 12 0 16" stroke="#5D4B87" strokeOpacity=".45" strokeWidth="1.4" fill="none" />
      <path d="M20 2c10 0 17 9 17 19 0 12-9 22-17 24C12 43 3 33 3 21 3 11 10 2 20 2Z" fill={fill} />
      <path d="M17 44h6l-1.5 4h-3L17 44Z" fill={fill} />
      <ellipse cx="13" cy="15" rx="3.2" ry="6" fill="#fff" opacity=".5" transform="rotate(20 13 15)" />
    </svg>
  );
}

export function Butterfly({ a = "#F9B4AF", b = "#A98BE7", ...p }: P & { a?: string; b?: string }) {
  return (
    <svg viewBox="0 0 48 40" {...base} {...p}>
      <g className="anim-flutter" style={{ "--dur": "0.8s" } as CSSProperties}>
        <path d="M24 20C18 6 4 2 3 10c-1 7 9 11 21 10Z" fill={a} />
        <path d="M24 20C30 6 44 2 45 10c1 7-9 11-21 10Z" fill={a} />
        <path d="M24 21c-9 0-15 4-13 10 2 5 9 3 13-10Z" fill={b} />
        <path d="M24 21c9 0 15 4 13 10-2 5-9 3-13-10Z" fill={b} />
      </g>
      <rect x="22.6" y="11" width="2.8" height="19" rx="1.4" fill="#33215C" />
      <path d="M23 12c-2-4-4-6-6-6M25 12c2-4 4-6 6-6" stroke="#33215C" strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Flower({ petal = "#F9B4AF", center = "#F8CB78", ...p }: P & { petal?: string; center?: string }) {
  return (
    <svg viewBox="0 0 40 40" {...base} {...p}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10" rx="7" ry="9" fill={petal} transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="6.5" fill={center} />
      <circle cx="18" cy="18" r="1.8" fill="#fff" opacity=".6" />
    </svg>
  );
}

export function Sun(p: P) {
  return (
    <svg viewBox="0 0 80 80" {...base} {...p}>
      <g className="anim-spin" style={{ "--dur": "60s" } as CSSProperties}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="37" y="2" width="6" height="13" rx="3" fill="#F8CB78" transform={`rotate(${i * 30} 40 40)`} />
        ))}
      </g>
      <circle cx="40" cy="40" r="22" fill="#FFD98E" />
      <circle cx="40" cy="40" r="22" fill="none" stroke="#F8CB78" strokeWidth="3" />
      <circle cx="32" cy="45" r="3.4" fill="#F9B4AF" opacity=".8" />
      <circle cx="48" cy="45" r="3.4" fill="#F9B4AF" opacity=".8" />
      <circle cx="34" cy="38" r="2" fill="#33215C" />
      <circle cx="46" cy="38" r="2" fill="#33215C" />
      <path d="M35 46c3 3 7 3 10 0" stroke="#33215C" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Wand(p: P) {
  return (
    <svg viewBox="0 0 60 60" {...base} {...p}>
      <rect x="6" y="38" width="36" height="5.5" rx="2.75" fill="#5D4B87" transform="rotate(-45 24 41)" />
      <rect x="8" y="38" width="8" height="5.5" rx="2" fill="#F8CB78" transform="rotate(-45 24 41)" />
      <path d="M44 4l3 7 7 1-5.5 4.8 1.6 7.2L44 20.3 37.9 24l1.6-7.2L34 12l7-1 3-7Z" fill="#F8CB78" stroke="#F8CB78" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="54" cy="28" r="2" fill="#A98BE7" className="anim-twinkle" />
      <circle cx="30" cy="8" r="1.6" fill="#F9B4AF" className="anim-twinkle" style={{ "--delay": "1s" } as CSSProperties} />
    </svg>
  );
}

export function Castle(p: P) {
  return (
    <svg viewBox="0 0 170 150" {...base} {...p}>
      {/* flags */}
      <path d="M40 10v16" stroke="#5D4B87" strokeWidth="2" />
      <path d="M40 10l13 4-13 4Z" fill="#F9B4AF" className="anim-sway" style={{ "--origin": "0% 50%", "--dur": "2.4s" } as CSSProperties} />
      <path d="M85 0v20" stroke="#5D4B87" strokeWidth="2" />
      <path d="M85 0l15 5-15 5Z" fill="#8DD9D0" className="anim-sway" style={{ "--origin": "0% 50%", "--dur": "2.8s" } as CSSProperties} />
      <path d="M130 10v16" stroke="#5D4B87" strokeWidth="2" />
      <path d="M130 10l13 4-13 4Z" fill="#F8CB78" className="anim-sway" style={{ "--origin": "0% 50%", "--dur": "2.2s" } as CSSProperties} />
      {/* roofs */}
      <path d="M26 54 40 24l14 30Z" fill="#A98BE7" />
      <path d="M66 50 85 18l19 32Z" fill="#F9B4AF" />
      <path d="M116 54l14-30 14 30Z" fill="#A98BE7" />
      {/* towers */}
      <rect x="28" y="52" width="24" height="90" rx="5" fill="#FFF3FB" />
      <rect x="118" y="52" width="24" height="90" rx="5" fill="#FFF3FB" />
      <rect x="68" y="48" width="34" height="94" rx="6" fill="#fff" />
      {/* wall */}
      <path d="M46 84h78v58H46Z" fill="#F7EEFF" />
      <path d="M46 84v-7h9v7h9v-7h9v7h24v-7h9v7h9v-7h9v7" fill="#F7EEFF" />
      {/* windows & door */}
      <path d="M36 72a4 4 0 0 1 8 0v8h-8Z" fill="#A98BE7" />
      <path d="M126 72a4 4 0 0 1 8 0v8h-8Z" fill="#A98BE7" />
      <circle cx="85" cy="68" r="6" fill="#F8CB78" />
      <path d="M85 64v8M81 68h8" stroke="#fff" strokeWidth="1.5" />
      <path d="M73 142v-22a12 12 0 0 1 24 0v22Z" fill="#8DD9D0" />
      <circle cx="91" cy="131" r="1.6" fill="#33215C" />
      <path d="M57 104a3.5 3.5 0 0 1 7 0v7h-7ZM106 104a3.5 3.5 0 0 1 7 0v7h-7Z" fill="#F9B4AF" />
      {/* soft shadow line */}
      <rect x="20" y="140" width="130" height="6" rx="3" fill="#A98BE7" opacity=".25" />
    </svg>
  );
}

export function Heart({ fill = "#F9B4AF", ...p }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 24 22" {...base} {...p}>
      <path d="M12 21S1 14.5 1 7.3C1 3.8 3.7 1 7 1c2.1 0 3.9 1.1 5 2.8C13.1 2.1 14.9 1 17 1c3.3 0 6 2.8 6 6.3C23 14.5 12 21 12 21Z" fill={fill} />
    </svg>
  );
}

/** A soft organic blob used as background spot. */
export function Blob({ fill = "#EFE7FF", variant = 0, ...p }: P & { fill?: string; variant?: 0 | 1 | 2 }) {
  const d = [
    "M152 26c32 20 46 62 30 98s-58 60-100 50S6 124 8 84 44 10 84 6s44 0 68 20Z",
    "M160 40c26 30 30 74 4 104s-76 36-112 14S-2 92 14 56 70 0 104 6s38 4 56 34Z",
    "M140 18c38 14 56 52 44 92s-48 72-92 66S10 136 8 92 36 18 74 8s28-4 66 10Z",
  ][variant];
  return (
    <svg viewBox="0 0 200 190" preserveAspectRatio="none" {...base} {...p}>
      <path d={d} fill={fill} />
    </svg>
  );
}
