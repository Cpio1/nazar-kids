"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageProvider";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./decor/BrandIcons";

export default function FloatingWhatsApp() {
  const { t } = useLang();
  return (
    <motion.a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ui.floatingWa}
      title={t.ui.floatingWa}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.6 }}
      whileHover={{ scale: 1.08, rotate: -6 }}
      whileTap={{ scaleX: 1.12, scaleY: 0.86 }}
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-3 z-40 grid size-[52px] place-items-center rounded-[46%_54%_42%_58%/52%_44%_56%_48%] bg-wa text-white shadow-[0_14px_28px_-10px_rgba(15,122,67,.75)] ring-[3px] ring-white/80 sm:right-6 sm:size-[60px]"
    >
      <WhatsAppIcon className="size-7" />
    </motion.a>
  );
}
