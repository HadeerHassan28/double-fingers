"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Ruler, ShieldCheck, Clock, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutValues() {
  const t = useTranslations("about");

  const values = [
    { icon: Ruler, title: t("v1Title"), desc: t("v1Desc") },
    { icon: ShieldCheck, title: t("v2Title"), desc: t("v2Desc") },
    { icon: Clock, title: t("v3Title"), desc: t("v3Desc") },
    { icon: Award, title: t("v4Title"), desc: t("v4Desc") },
  ];

  return (
    <section className="border-b border-borderLight py-16 sm:py-24 dark:border-borderDark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t("valuesBadge")}
          title={t("valuesTitle")}
          subtitle={t("valuesSubtitle")}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="arch-card group flex flex-col justify-between rounded-lg p-6"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-md border border-borderLight bg-surface-mutedLight text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-surface-dark dark:border-borderDark dark:bg-surface-mutedDark">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-ink-light dark:text-ink-dark">
                    {val.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark">
                    {val.desc}
                  </p>
                </div>

                <div className="mt-6 h-1 w-8 rounded-full bg-borderLight transition-all duration-300 group-hover:w-full group-hover:bg-accent dark:bg-borderDark" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
