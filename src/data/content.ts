/**
 * Editable content: gallery photos and documents.
 * Texts are given in both languages: { kk: "...", ru: "..." }.
 */

export type Localized = { kk: string; ru: string };

/* ───────────────────────── GALLERY ─────────────────────────
 * 1. Put real photos of the kindergarten into  public/images/gallery/
 * 2. Add them to the list below, e.g.:
 *    { src: "/images/gallery/01.jpg", alt: { kk: "Топ бөлмесі", ru: "Групповая комната" } },
 * While the list is empty, decorative placeholders are shown.
 */
export type GalleryImage = { src: string; alt: Localized };

export const galleryImages: GalleryImage[] = [];

/* ───────────────────────── DOCUMENTS ─────────────────────────
 * Supported: a PDF placed in public/documents/, a Google Drive link,
 * a Mail.ru Cloud link or any other public link.
 *   { title: { kk: "...", ru: "..." }, url: "/documents/license.pdf", type: "pdf" },
 *   { title: { kk: "...", ru: "..." }, url: "https://drive.google.com/...", type: "drive" },
 *   { title: { kk: "...", ru: "..." }, url: "https://cloud.mail.ru/public/...", type: "mailru" },
 * documentsFolderUrl — optional link to a whole folder (Google Drive / Mail.ru Cloud).
 * While both are empty, a "documents will be added later" message is shown.
 */
export type DocumentType = "pdf" | "drive" | "mailru" | "link";
export type DocumentItem = { title: Localized; url: string; type: DocumentType };

export const documents: DocumentItem[] = [];

export const documentsFolderUrl = "";
