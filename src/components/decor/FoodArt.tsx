import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const a = { "aria-hidden": true, focusable: false } as const;

export function Plate(p: P) {
  return (
    <svg viewBox="0 0 220 160" {...a} {...p}>
      {/* fork */}
      <g transform="rotate(-6 22 80)">
        <rect x="18" y="62" width="7" height="86" rx="3.5" fill="#A98BE7" />
        <path d="M12 14v36c0 8 5 13 9.5 13S31 58 31 50V14" stroke="#A98BE7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M21.5 14v36" stroke="#A98BE7" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* spoon */}
      <g transform="rotate(6 198 80)">
        <rect x="194" y="62" width="7" height="86" rx="3.5" fill="#8DD9D0" />
        <ellipse cx="197.5" cy="36" rx="13" ry="22" fill="#8DD9D0" />
        <ellipse cx="193" cy="30" rx="4" ry="9" fill="#fff" opacity=".45" />
      </g>
      {/* plate */}
      <ellipse cx="110" cy="84" rx="70" ry="68" fill="#fff" />
      <ellipse cx="110" cy="84" rx="70" ry="68" fill="none" stroke="#EFE7FF" strokeWidth="6" />
      <ellipse cx="110" cy="84" rx="50" ry="48" fill="#FFF9EF" />
      {/* simple healthy plate: greens, grain, veg */}
      <path d="M110 84V38a46 46 0 0 1 44 34Z" fill="#B7E8C8" />
      <path d="M110 84l44-12a46 46 0 0 1-30 54Z" fill="#FFD98E" />
      <path d="M110 84l14 42a46 46 0 0 1-56-20Z" fill="#F9B4AF" />
      <path d="M110 84 68 106a46 46 0 0 1 42-68Z" fill="#C9B6F2" />
      <circle cx="110" cy="84" r="10" fill="#fff" />
      <path d="M105 84c2 3 8 3 10 0" stroke="#33215C" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="106" cy="80" r="1.4" fill="#33215C" />
      <circle cx="114" cy="80" r="1.4" fill="#33215C" />
    </svg>
  );
}

export function Apple(p: P) {
  return (
    <svg viewBox="0 0 48 52" {...a} {...p}>
      <path d="M24 12c4-6 10-6 12-6-1 5-5 8-12 8Z" fill="#4FB286" />
      <path d="M24 14c-2-4-2-8 0-12" stroke="#7A4A35" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M24 16c-6-4-20-4-21 12 0 13 9 23 16 23 3 0 3-1 5-1s2 1 5 1c7 0 16-10 16-23-1-16-15-16-21-12Z" fill="#F28B8B" />
      <ellipse cx="13" cy="26" rx="3" ry="6" fill="#fff" opacity=".45" transform="rotate(16 13 26)" />
    </svg>
  );
}

export function Carrot(p: P) {
  return (
    <svg viewBox="0 0 48 60" {...a} {...p}>
      <path d="M24 16c-3-6-8-10-14-10 2 6 7 10 14 10ZM24 16c3-6 8-10 14-10-2 6-7 10-14 10ZM24 16c0-6 0-10 0-14" stroke="#4FB286" strokeWidth="3.5" strokeLinecap="round" fill="#4FB286" />
      <path d="M14 18h20c2 0 3 2 2 4L26 56c-1 2-3 2-4 0L12 22c-1-2 0-4 2-4Z" fill="#F8A35C" />
      <path d="M17 28h6M20 38h5M22 46h3" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Banana(p: P) {
  return (
    <svg viewBox="0 0 60 44" {...a} {...p}>
      <path d="M6 10c2 18 18 30 36 28 8-1 14-5 15-9-10 4-24 3-34-6-6-5-9-10-10-16Z" fill="#F8CB78" />
      <path d="M10 14c6 12 18 20 34 20" stroke="#E0A84E" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M8 6 5 10l4 2Z" fill="#7A4A35" />
    </svg>
  );
}

export function Broccoli(p: P) {
  return (
    <svg viewBox="0 0 48 52" {...a} {...p}>
      <path d="M20 30h8l3 18c0 2-1 3-3 3h-8c-2 0-3-1-3-3Z" fill="#9BD8A6" />
      <circle cx="14" cy="24" r="10" fill="#4FB286" />
      <circle cx="34" cy="24" r="10" fill="#4FB286" />
      <circle cx="24" cy="14" r="12" fill="#5CC497" />
      <circle cx="20" cy="10" r="3" fill="#fff" opacity=".35" />
    </svg>
  );
}

export function Pear(p: P) {
  return (
    <svg viewBox="0 0 44 56" {...a} {...p}>
      <path d="M22 10c-1-4 0-7 2-9" stroke="#7A4A35" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M24 8c5-3 10-2 12 0-3 4-8 4-12 0Z" fill="#4FB286" />
      <path d="M22 10c-6 0-8 6-8 12 0 4-8 9-8 18 0 9 7 15 16 15s16-6 16-15c0-9-8-14-8-18 0-6-2-12-8-12Z" fill="#BFE38A" />
      <ellipse cx="14" cy="38" rx="3" ry="6" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function Cup(p: P) {
  return (
    <svg viewBox="0 0 48 48" {...a} {...p}>
      <path d="M18 4c-2 3 2 5 0 8M26 4c-2 3 2 5 0 8" stroke="#A98BE7" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".6" />
      <path d="M8 16h28l-3 24c0 3-3 5-6 5H17c-3 0-6-2-6-5Z" fill="#8DD9D0" />
      <path d="M36 20c8 0 8 12 0 12" stroke="#8DD9D0" strokeWidth="4" fill="none" />
      <path d="M12 24h20" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 34c-2-2-5-1-5 1 0 3 5 5 5 5s5-2 5-5c0-2-3-3-5-1Z" fill="#F9B4AF" />
    </svg>
  );
}
