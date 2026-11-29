"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function AboutCta() {
  const t = useTranslations("about");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="arch-card relative overflow-hidden rounded-2xl p-8 sm:p-12 text-center"
        >
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-light dark:text-ink-dark leading-tight">
              {t("ctaTitle")}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-ink-mutedLight dark:text-ink-mutedDark leading-relaxed">
              {t("ctaSubtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-bold text-surface-dark transition-all hover:bg-accent-hover shadow-sm"
              >
                <span>{t("ctaButton")}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>

              <Link
                href="/projects"
                className="rounded-md border border-borderLight bg-surface-light px-6 py-3.5 text-sm font-bold text-ink-light transition-colors hover:border-accent dark:border-borderDark dark:bg-surface-dark dark:text-ink-dark"
              >
                تصفح المشاريع / Portfolio
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
