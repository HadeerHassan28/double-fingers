"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export function AboutHero() {
  const t = useTranslations("about");

  return (
    <section className="relative overflow-hidden border-b border-borderLight py-16 sm:py-24 dark:border-borderDark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent dark:text-accent-dark mb-4">
            <ShieldCheck className="h-4 w-4" />
            {t("badge")}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark leading-tight">
            {t("title")}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-ink-mutedLight dark:text-ink-mutedDark leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
