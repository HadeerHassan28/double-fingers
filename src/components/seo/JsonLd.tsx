import { siteUrl } from "@/utils/seo";

export function JsonLd({ locale }: { locale: string }) {
  const isArabic = locale === "ar";

  const schema = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    name: "Double Fingers",
    alternateName: isArabic
      ? "دبل فينجرز للتشطيبات والتنفيذ المعماري"
      : "Double Fingers Interior Fit-Out",
    description: isArabic
      ? "شركة متخصصة في التشطيبات الفندقية والتنفيذ المعماري الداخلي للفلل، الشقق الفاخرة، والمقرات الإدارية بأعلى معايير الإشراف الهندسي والدقة."
      : "Turnkey general finishing and interior execution specialists for villas, luxury apartments, and corporate offices with strict engineering oversight.",
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/logo.png`,
    telephone: ["+201155977335", "+201099260050"],
    email: "info@doublefingers.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Faculty Members' Square",
      addressLocality: "Dokki",
      addressRegion: "Giza",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "30.0382",
      longitude: "31.2118",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$$",
    sameAs: [
      "https://www.facebook.com/share/p/1BVp74FQru/",
      "https://www.tiktok.com/@mnalfarea610",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
