import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const svg = (p: P) => ({ viewBox: "0 0 64 64", "aria-hidden": true, focusable: false, ...p }) as const;
const letter = { fontFamily: "inherit", fontWeight: 900, textAnchor: "middle" } as const;

export function AbcIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <rect x="4" y="26" width="20" height="20" rx="5" fill="#F9B4AF" transform="rotate(-8 14 36)" />
      <rect x="22" y="14" width="20" height="20" rx="5" fill="#A98BE7" transform="rotate(6 32 24)" />
      <rect x="40" y="30" width="20" height="20" rx="5" fill="#8DD9D0" transform="rotate(-4 50 40)" />
      <text x="14" y="42" fontSize="14" fill="#33215C" {...letter} transform="rotate(-8 14 36)">A</text>
      <text x="32" y="30" fontSize="14" fill="#fff" {...letter} transform="rotate(6 32 24)">B</text>
      <text x="50" y="46" fontSize="14" fill="#33215C" {...letter} transform="rotate(-4 50 40)">C</text>
    </svg>
  );
}

export function TurkishIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <path d="M32 20c-8-5-17-6-26-4v32c9-2 18-1 26 4Z" fill="#F9B4AF" />
      <path d="M32 20c8-5 17-6 26-4v32c-9-2-18-1-26 4Z" fill="#FFD3CF" />
      <path d="M32 20v32" stroke="#C2415A" strokeWidth="2" />
      <path d="M11 26c5-1 10 0 15 2M11 32c5-1 10 0 15 2M11 38c5-1 10 0 15 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 28c5-2 10-3 15-2M38 34c5-2 10-3 15-2" stroke="#C2415A" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
      <text x="16" y="14" fontSize="13" fill="#6A4BC2" {...letter}>Ş</text>
      <text x="48" y="13" fontSize="13" fill="#1D7A70" {...letter}>Ç</text>
      <text x="32" y="10" fontSize="10" fill="#9A5414" {...letter}>Ğ</text>
    </svg>
  );
}

export function RobotIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <path d="M32 6v8" stroke="#5D4B87" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="6" r="3.5" fill="#F9B4AF" className="anim-twinkle" />
      <rect x="14" y="14" width="36" height="24" rx="9" fill="#8DD9D0" />
      <rect x="9" y="22" width="5" height="9" rx="2.5" fill="#5D4B87" />
      <rect x="50" y="22" width="5" height="9" rx="2.5" fill="#5D4B87" />
      <circle cx="24" cy="26" r="4.5" fill="#fff" />
      <circle cx="40" cy="26" r="4.5" fill="#fff" />
      <circle cx="24.5" cy="26.5" r="2.2" fill="#33215C" />
      <circle cx="40.5" cy="26.5" r="2.2" fill="#33215C" />
      <path d="M27 33c3 2 7 2 10 0" stroke="#33215C" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="18" y="40" width="28" height="18" rx="7" fill="#A98BE7" />
      <circle cx="27" cy="49" r="2.6" fill="#F8CB78" />
      <circle cx="37" cy="49" r="2.6" fill="#F9B4AF" />
      <path d="M18 46h-6M46 46h6" stroke="#5D4B87" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function BeltIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <rect x="4" y="22" width="56" height="12" rx="6" fill="#33215C" />
      <path d="M4 28h56" stroke="#fff" strokeOpacity=".15" strokeWidth="1.5" />
      <path d="M28 32 18 56l7-1 5 5 4-26Z" fill="#5D4B87" />
      <path d="M36 32l10 24-7-1-5 5-4-26Z" fill="#33215C" />
      <rect x="24" y="19" width="16" height="18" rx="6" fill="#5D4B87" />
      <rect x="24" y="19" width="16" height="18" rx="6" fill="none" stroke="#33215C" strokeWidth="2" />
      <path d="M44 10l1.3 2.9 3.2.4-2.3 2.2.6 3.1-2.8-1.6-2.8 1.6.6-3.1-2.3-2.2 3.2-.4Z" fill="#F8CB78" className="anim-twinkle" />
      <rect x="49" y="30" width="7" height="3" rx="1.5" fill="#F8CB78" />
    </svg>
  );
}

export function BalletIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <path d="M20 8c-3 10 2 16 4 22M44 8c3 10-2 16-4 22" stroke="#F9B4AF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M26 8c-1 8 2 14 3 20M38 8c1 8-2 14-3 20" stroke="#F9B4AF" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".6" />
      <path d="M14 30c6-4 14-2 15 6l1 14c0 6-6 9-11 6-6-3-10-12-10-18 0-3 2-6 5-8Z" fill="#F9B4AF" />
      <path d="M50 30c-6-4-14-2-15 6l-1 14c0 6 6 9 11 6 6-3 10-12 10-18 0-3-2-6-5-8Z" fill="#FFC9C4" />
      <ellipse cx="20" cy="36" rx="5" ry="3.4" fill="#FFE9E6" />
      <ellipse cx="44" cy="36" rx="5" ry="3.4" fill="#FFF3F1" />
      <path d="M22 30c2 2 4 2 6 0M36 30c2 2 4 2 6 0" stroke="#C2415A" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx="32" cy="12" r="2" fill="#A98BE7" className="anim-twinkle" />
    </svg>
  );
}

export function MusicIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <path d="M22 44V14l30-6v30" stroke="#6A4BC2" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d="M22 20l30-6" stroke="#6A4BC2" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="16" cy="46" rx="8" ry="6.5" fill="#A98BE7" transform="rotate(-18 16 46)" />
      <ellipse cx="46" cy="40" rx="8" ry="6.5" fill="#F9B4AF" transform="rotate(-18 46 40)" />
      <path d="M8 22c2-3 2-6 0-9" stroke="#8DD9D0" strokeWidth="2.5" strokeLinecap="round" fill="none" className="anim-twinkle" />
      <path d="M58 52c2-2 2-5 0-7" stroke="#F8CB78" strokeWidth="2.5" strokeLinecap="round" fill="none" className="anim-twinkle" style={{ animationDelay: "1s" }} />
    </svg>
  );
}

export function SpeechIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <path
        d="M14 46c-7-1-11-7-9-13 1-5 6-8 10-7 0-8 8-14 16-12 4-5 13-6 18 0 7-1 12 5 11 11 4 3 4 10 0 13-2 4-6 6-11 5H26l-10 8 1-6c-1 1-2 1-3 1Z"
        fill="#8DD9D0"
      />
      <circle cx="23" cy="32" r="3.6" fill="#fff" />
      <circle cx="34" cy="32" r="3.6" fill="#fff" />
      <circle cx="45" cy="32" r="3.6" fill="#fff" />
      <path d="M52 8l1 2.4 2.5.4-1.8 1.7.5 2.5-2.2-1.3-2.2 1.3.5-2.5-1.8-1.7 2.5-.4Z" fill="#F8CB78" className="anim-twinkle" />
    </svg>
  );
}

export function SaltIcon(p: P) {
  return (
    <svg {...svg(p)}>
      <ellipse cx="32" cy="56" rx="24" ry="4" fill="#A98BE7" opacity=".22" />
      <path d="M24 56 18 30l8-14 8 14-4 26Z" fill="#F9B4AF" opacity=".9" />
      <path d="M26 16v40" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />
      <path d="M36 56l-2-32 7-12 7 12-4 32Z" fill="#FFE1DD" />
      <path d="M41 12v44" stroke="#F9B4AF" strokeOpacity=".7" strokeWidth="1.5" />
      <path d="M46 56l2-18 5-8 5 8-3 18Z" fill="#F8CB78" opacity=".85" />
      <path d="M10 56l1-14 4-7 4 7-1 14Z" fill="#EFE7FF" />
      <path d="M13 22l1 2.4 2.5.4-1.8 1.7.5 2.5-2.2-1.3-2.2 1.3.5-2.5-1.8-1.7 2.5-.4Z" fill="#A98BE7" className="anim-twinkle" />
      <circle cx="54" cy="22" r="2" fill="#8DD9D0" className="anim-twinkle" style={{ animationDelay: ".7s" }} />
    </svg>
  );
}
