"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Target, Compass } from "lucide-react";
import { defaultBlurDataUrl } from "@/utils/imageBlur";

export function AboutStory() {
  const t = useTranslations("about");

  return (
    <section className="border-b border-borderLight py-16 sm:py-24 dark:border-borderDark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Text Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <span className="inline-block rounded-md border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent dark:text-accent-dark">
              {t("storyBadge")}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-light dark:text-ink-dark leading-tight">
              {t("storyTitle")}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark">
              {t("storyP1")}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark">
              {t("storyP2")}
            </p>

            {/* Mission & Vision Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 pt-4">
              <div className="arch-card rounded-lg p-5">
                <div className="flex items-center gap-2 text-accent mb-2">
                  <Target className="h-5 w-5" />
                  <h3 className="font-bold text-sm text-ink-light dark:text-ink-dark">{t("missionTitle")}</h3>
                </div>
                <p className="text-xs leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark">{t("missionDesc")}</p>
              </div>

              <div className="arch-card rounded-lg p-5">
                <div className="flex items-center gap-2 text-accent mb-2">
                  <Compass className="h-5 w-5" />
                  <h3 className="font-bold text-sm text-ink-light dark:text-ink-dark">{t("visionTitle")}</h3>
                </div>
                <p className="text-xs leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark">{t("visionDesc")}</p>
              </div>
            </div>
          </motion.div>

          {/* Architectural Image Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-borderLight dark:border-borderDark shadow-xl bg-surface-mutedLight dark:bg-surface-mutedDark">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Double Fingers Interior Execution"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                loading="lazy"
                placeholder="blur"
                blurDataURL={defaultBlurDataUrl}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 text-white">
                <p className="text-xs font-mono uppercase text-accent tracking-wider">Double Fingers</p>
                <p className="text-sm font-bold mt-0.5">We build your dreams</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
