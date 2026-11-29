import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { projectsData } from "@/data/projects";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/utils/seo";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateStaticParams() {
  const paths: { locale: string; id: string }[] = [];
  routing.locales.forEach((locale) => {
    projectsData.forEach((project) => {
      paths.push({ locale, id: project.id });
    });
  });
  return paths;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const isArabic = locale === "ar";
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return { title: isArabic ? "المشروع غير موجود" : "Project Not Found" };
  }

  const title = isArabic
    ? `${project.titleAr} | مشاريع Double Fingers`
    : `${project.titleEn} | Double Fingers Projects`;

  const description = isArabic ? project.descriptionAr : project.descriptionEn;

  return buildPageMetadata({
    locale,
    pathname: `/projects/${id}`,
    title,
    description,
    image: project.coverImage,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} locale={locale} />;
}
