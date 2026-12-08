/**
 * Editable content: gallery photos and documents.
 * Texts are given in both languages: { kk: "...", ru: "..." }.
 */

export type Localized = { kk: string; ru: string };

/* ───────────────────────── PHOTOS ─────────────────────────
 * Real photos live in  public/images/gallery/
 *   imageN.jpeg          — full size (used in the lightbox)
 *   thumbs/imageN.jpeg   — light preview (~680px, used in the gallery grid)
 * To add a photo: put both files there and add an entry below.
 * Order matters: tiles 1, 4, 7, 10, 11 are tall (uncropped) — put photos with children there.
 */
export type GalleryImage = { src: string; thumb?: string; alt: Localized };

/** Hero photo: the kindergarten building. */
export const heroImage: GalleryImage = {
  src: "/images/gallery/main-page.jpeg",
  alt: { kk: "«НАЗАР» балабақшасының ғимараты", ru: "Здание детского сада «НАЗАР»" },
};

const photo = (n: number, kk: string, ru: string): GalleryImage => ({
  src: `/images/gallery/image${n}.jpeg`,
  thumb: `/images/gallery/thumbs/image${n}.jpeg`,
  alt: { kk, ru },
});

export const galleryImages: GalleryImage[] = [
  photo(8, "Балабақшаның мерекелік кіреберісі", "Праздничный вход в детский сад"),
  photo(9, "Жарқын оқу бөлмесі", "Светлый учебный класс"),
  photo(11, "Ойыншықтары бар кең ойын бөлмесі", "Просторная игровая комната с игрушками"),
  photo(7, "Балалар ойын алаңы", "Детская игровая площадка"),
  photo(5, "«Қош келдіңіздер» — топ бөлмесінің кіреберісі", "Вход в групповую комнату «Қош келдіңіздер»"),
  photo(2, "Түрлі-түсті орындықтар мен қабырға суреті", "Яркие стульчики и роспись на стене"),
  photo(4, "Ертегі суреті бар жатын бөлме", "Спальня со сказочной росписью"),
  photo(3, "Кейіпкерлер бейнеленген дәліз", "Коридор с весёлыми персонажами"),
  photo(10, "Оқу бөлмесіндегі партлар", "Парты в учебном классе"),
  photo(6, "Жарық баспалдақ пен үлкен терезелер", "Светлая лестница и большие окна"),
  photo(12, "Жайлы балалар төсектері", "Уютные детские кроватки"),
];

/* ───────────────────────── DOCUMENTS ─────────────────────────
 * Public cloud folder with the kindergarten documents (opened by the «Қарау / Посмотреть» button).
 */
export const documentsFolderUrl = "https://cloud.mail.ru/public/gDeK/okSEQyopF";
