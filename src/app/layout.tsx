import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { LanguageProvider, langBootScript } from "@/i18n/LanguageProvider";
import "./globals.css";

// Nunito: full Cyrillic incl. Kazakh letters Ә Ғ Қ Ң Ө Ұ Ү Һ І (cyrillic-ext) + Turkish Ç Ş Ğ (latin-ext)
const nunito = Nunito({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "НАЗАР балабақшасы — МКД Smart Group «Назар» | Алматы",
  description:
    "«НАЗАР» балабақшасы, Алматы, Қайрат шағын ауданы. 3 топ, 1,5–5,5 жас, қазақ тілінде оқыту, ағылшын және түрік тілдері, 5 мезгіл тамақтану, 8 қосымша сабақ. Детский сад «НАЗАР» в Алматы.",
  openGraph: {
    title: "НАЗАР — Балалық шақтың ғажайып әлемі!",
    description: "МКД Smart Group «Назар» — детский сад «НАЗАР», г. Алматы, мкр. Қайрат, ул. Сарыарқа, 27.",
    type: "website",
    locale: "kk_KZ",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFF9EF",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="kk" className={nunito.variable} style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
