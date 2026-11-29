import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/utils/seo";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutCta } from "@/components/about/AboutCta";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const title = isArabic
    ? "عن الشركة | Double Fingers - نبني أحلامك بدقة هندسية"
    : "About Us | Double Fingers - We Build Your Dreams";

  const description = isArabic
    ? "تعرف على مسيرة ورؤية شركة Double Fingers في التشطيبات الفندقية والتنفيذ المعماري للفلل والشقق والمقرات الإدارية بأعلى معايير الإشراف الهندسي."
    : "Discover the story and engineering mission behind Double Fingers. Premium turnkey interior execution for luxury residences and commercial spaces.";

  return buildPageMetadata({
    locale,
    pathname: "/about",
    title,
    description,
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="relative">
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutCta />
    </div>
  );
}
