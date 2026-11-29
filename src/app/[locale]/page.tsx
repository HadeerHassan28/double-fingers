import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/utils/seo";
import { FixedBackgroundLogo } from "@/components/home/FixedBackgroundLogo";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const title = isArabic
    ? "Double Fingers | نبني أحلامك على أرض الواقع - التشطيبات والتنفيذ المعماري"
    : "Double Fingers | We Build Your Dreams - General Finishing & Fit-Out";

  const description = isArabic
    ? "شركة متخصصة في التشطيبات الفندقية والتنفيذ المعماري الداخلي للفلل، الشقق الفاخرة، والمقرات الإدارية بأعلى معايير الإشراف الهندسي والدقة."
    : "General finishing and turnkey architectural interior execution specialists for villas, luxury apartments, and corporate offices with meticulous precision.";

  return buildPageMetadata({
    locale,
    pathname: "/",
    title,
    description,
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <FixedBackgroundLogo />
      <div className="relative z-10">
        <HeroSection locale={locale} />
        <ServicesSection />
        <PortfolioSection locale={locale} />
        <ProcessSection />
        <ContactCtaSection />
      </div>
    </>
  );
}
