import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { ArrowUpRight, Ruler, ShieldCheck, PhoneCall, Phone, MessageSquare } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactCtaSection() {
  const t = useTranslations("landingCta");
  const tc = useTranslations("common");

  const perks = [
    { icon: Ruler, text: t("perk1") },
    { icon: ShieldCheck, text: t("perk2") },
    { icon: PhoneCall, text: t("perk3") },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t("badge")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-12 arch-card rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Perks Column */}
            <div className="space-y-4 lg:col-span-7">
              <h3 className="text-xl sm:text-2xl font-bold text-ink-light dark:text-ink-dark">
                {tc("tagline")}
              </h3>
              <p className="text-sm leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark max-w-xl">
                {t("subtitle")}
              </p>

              <div className="pt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {perks.map((p, idx) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-borderLight bg-surface-mutedLight p-3 dark:border-borderDark dark:bg-surface-mutedDark"
                    >
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-accent/20 text-accent dark:text-accent-dark">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <p className="text-xs font-medium text-ink-light dark:text-ink-dark">
                        {p.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions Column */}
            <div className="flex flex-col items-stretch sm:items-start lg:items-end justify-center gap-4 lg:col-span-5 border-t border-borderLight pt-6 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0 dark:border-borderDark">
              <Link
                href="/contact"
                className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-accent px-7 py-4 text-sm font-bold text-surface-dark transition-all hover:bg-accent-hover shadow-md active:scale-95"
              >
                <span>{t("button")}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>

              <div className="w-full space-y-2 pt-2 text-xs text-ink-mutedLight dark:text-ink-mutedDark">
                <span className="font-semibold block">{t("quickContact")}</span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="tel:+201155977335"
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-dark transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent" />
                    {tc("phone1")}
                  </a>
                  <a
                    href="https://wa.me/201155977335"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
