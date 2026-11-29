import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/utils/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const title = isArabic
    ? "معرض الأعمال والمشاريع المنفذة | Double Fingers"
    : "Portfolio & Selected Works | Double Fingers";

  const description = isArabic
    ? "استعرض سابقة أعمال ومشاريع Double Fingers المنفذة في الفلل والقصور، الشقق الفاخرة، والمقرات الإدارية بأحدث الطرز المعمارية."
    : "Explore the executed architectural portfolio of Double Fingers across luxury residences, duplexes, and corporate headquarters.";

  return buildPageMetadata({
    locale,
    pathname: "/projects",
    title,
    description,
  });
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "portfolio" });

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t("badge")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <ProjectsGallery locale={locale} />
      </div>
    </div>
  );
}
