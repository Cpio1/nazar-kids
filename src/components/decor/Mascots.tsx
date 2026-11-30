import type { CSSProperties, SVGProps } from "react";

/** Original mascots: a little wizard and a little fairy. */

const v = (o: Record<string, string>) => o as CSSProperties;

export function LittleWizard(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 130 170" aria-hidden focusable={false} {...p}>
      {/* cloak */}
      <path d="M36 92c-8 22-14 48-12 66 0 6 5 9 11 9h60c6 0 11-3 11-9 2-18-4-44-12-66Z" fill="#7D5FD3" />
      <path d="M50 96c-2 20-2 44 0 70h30c2-26 2-50 0-70Z" fill="#A98BE7" />
      <circle cx="58" cy="122" r="3" fill="#F8CB78" />
      <circle cx="72" cy="140" r="2.4" fill="#F8CB78" />
      <path d="M40 158c4-3 8-3 12 0M78 158c4-3 8-3 12 0" stroke="#5D4B87" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".5" />
      {/* arm + wand (secondary action: wand sways) */}
      <g className="anim-sway" style={v({ "--origin": "0% 100%", "--dur": "3.2s" })}>
        <path d="M96 110c8-6 14-14 16-24" stroke="#33215C" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M112 74l2.6 5.8 6.4.8-4.7 4.3 1.3 6.3-5.6-3.2-5.6 3.2 1.3-6.3-4.7-4.3 6.4-.8 2.6-5.8Z" fill="#F8CB78" />
        <circle cx="122" cy="70" r="2" fill="#F9B4AF" className="anim-twinkle" />
        <circle cx="104" cy="66" r="1.6" fill="#8DD9D0" className="anim-twinkle" style={v({ "--delay": ".8s" })} />
      </g>
      <circle cx="94" cy="112" r="6" fill="#FFD9C2" />
      <circle cx="34" cy="116" r="6" fill="#FFD9C2" />
      {/* head */}
      <circle cx="65" cy="76" r="27" fill="#FFE2CF" />
      <path d="M40 70c4-10 12-14 25-14s21 4 25 14c-8-4-16-5-25-5s-17 1-25 5Z" fill="#6B4630" />
      <ellipse cx="55" cy="79" rx="3" ry="3.6" fill="#33215C" />
      <ellipse cx="75" cy="79" rx="3" ry="3.6" fill="#33215C" />
      <circle cx="56.2" cy="77.6" r="1" fill="#fff" />
      <circle cx="76.2" cy="77.6" r="1" fill="#fff" />
      <circle cx="48" cy="88" r="4.5" fill="#F9B4AF" opacity=".75" />
      <circle cx="82" cy="88" r="4.5" fill="#F9B4AF" opacity=".75" />
      <path d="M59 89c3.5 3.5 8.5 3.5 12 0" stroke="#33215C" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* hat (follow-through: tip wobbles) */}
      <path d="M32 60c10 4 56 4 66 0 3-1 4 5 0 7-12 5-54 5-66 0-4-2-3-8 0-7Z" fill="#5D4B87" />
      <g className="anim-sway" style={v({ "--origin": "50% 100%", "--dur": "4s" })}>
        <path d="M38 61C46 40 54 22 72 6c4-3 9 0 7 5-4 10-2 30 12 50-18 4-36 4-53 0Z" fill="#7D5FD3" />
        <path d="M76 8c6 1 10 6 9 12" stroke="#7D5FD3" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="86" cy="22" r="4.5" fill="#F8CB78" />
        <path d="M60 34l1.6 3.4 3.7.5-2.7 2.6.7 3.7-3.3-1.8-3.3 1.8.7-3.7-2.7-2.6 3.7-.5Z" fill="#F8CB78" />
        <circle cx="72" cy="48" r="2" fill="#FFF9EF" />
        <circle cx="50" cy="50" r="1.6" fill="#FFF9EF" />
      </g>
    </svg>
  );
}

export function LittleFairy(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 140 170" aria-hidden focusable={false} {...p}>
      {/* wings */}
      <g className="anim-flutter" style={v({ "--dur": "1.6s" })}>
        <path d="M66 104C46 78 16 72 12 90s20 30 54 20Z" fill="#8DD9D0" opacity=".8" />
        <path d="M74 104c20-26 50-32 54-14s-20 30-54 20Z" fill="#8DD9D0" opacity=".8" />
        <path d="M66 112c-16 4-30 16-24 26s18 0 24-26ZM74 112c16 4 30 16 24 26s-18 0-24-26Z" fill="#C7EFEA" />
      </g>
      {/* dress */}
      <path d="M52 104h36l16 52c1 6-3 10-9 10H45c-6 0-10-4-9-10Z" fill="#F9B4AF" />
      <path d="M40 150c10 6 50 6 60 0" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
      <circle cx="62" cy="128" r="2.4" fill="#fff" opacity=".8" />
      <circle cx="78" cy="138" r="2.4" fill="#fff" opacity=".8" />
      <circle cx="70" cy="118" r="2" fill="#fff" opacity=".8" />
      {/* arm + wand */}
      <circle cx="48" cy="114" r="5.5" fill="#FFD9C2" />
      <g className="anim-sway" style={v({ "--origin": "100% 100%", "--dur": "2.8s" })}>
        <path d="M46 112c-8-6-14-14-16-26" stroke="#33215C" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <path d="M30 70l2.8 6 6.6.9-4.8 4.5 1.2 6.5-5.8-3.2-5.8 3.2 1.2-6.5-4.8-4.5 6.6-.9Z" fill="#F8CB78" />
        <circle cx="18" cy="68" r="1.8" fill="#A98BE7" className="anim-twinkle" />
        <circle cx="40" cy="62" r="1.6" fill="#F9B4AF" className="anim-twinkle" style={v({ "--delay": "1.2s" })} />
      </g>
      <circle cx="92" cy="116" r="5.5" fill="#FFD9C2" />
      {/* head + hair */}
      <circle cx="46" cy="58" r="11" fill="#7A4A35" />
      <circle cx="94" cy="58" r="11" fill="#7A4A35" />
      <circle cx="70" cy="76" r="27" fill="#FFE2CF" />
      <path d="M43 74c0-18 12-28 27-28s27 10 27 28c-6-10-14-14-20-14-4 6-12 9-22 9-5 0-9 2-12 5Z" fill="#7A4A35" />
      <ellipse cx="60" cy="80" rx="3" ry="3.6" fill="#33215C" />
      <ellipse cx="80" cy="80" rx="3" ry="3.6" fill="#33215C" />
      <circle cx="61.2" cy="78.6" r="1" fill="#fff" />
      <circle cx="81.2" cy="78.6" r="1" fill="#fff" />
      <circle cx="53" cy="89" r="4.5" fill="#F9B4AF" />
      <circle cx="87" cy="89" r="4.5" fill="#F9B4AF" />
      <path d="M64 90c3.5 3.5 8.5 3.5 12 0" stroke="#33215C" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* tiara */}
      <path d="M58 50l4-8 4 6 4-9 4 9 4-6 4 8c-8 3-16 3-24 0Z" fill="#F8CB78" />
      <circle cx="70" cy="40" r="2" fill="#F9B4AF" />
    </svg>
  );
}
