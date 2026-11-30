/** Prefix for files from /public — works both at domain root and in a GitHub Pages sub-folder. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

const ADDRESS_2GIS_QUERY = "Алматы, мкр. Кайрат, ул. Сарыарка, 27";

export const SITE = {
  name: "МКД Smart Group «Назар»",
  phoneDisplay: "+7 700 785 00 50",
  phoneHref: "tel:+77007850050",
  whatsapp: "https://wa.me/77007850050",
  instagram: "https://www.instagram.com/reel/DgHnIg8ICy5/?knvt=MW1sZjgwYmJlODgwZQ==",
  /** Replace with the exact organisation link from 2GIS when it is available. */
  twoGis: `https://2gis.kz/almaty/search/${encodeURIComponent(ADDRESS_2GIS_QUERY)}`,
  hours: "07:30–18:30",
} as const;

export const SECTION_IDS = [
  "about",
  "groups",
  "nutrition",
  "clubs",
  "gallery",
  "documents",
  "contacts",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
