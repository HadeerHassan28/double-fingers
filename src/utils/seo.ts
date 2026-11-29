import type { Metadata } from "next";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://doublefingers.com";

interface PageSeoProps {
  locale: string;
  pathname: string;
  title: string;
  description: string;
  image?: string;
}

export function buildPageMetadata({
  locale,
  pathname,
  title,
  description,
  image = "/logo.png",
}: PageSeoProps): Metadata {
  const cleanPath = pathname === "/" ? "" : pathname;
  const canonicalUrl = `${siteUrl}/${locale}${cleanPath}`;
  const arUrl = `${siteUrl}/ar${cleanPath}`;
  const enUrl = `${siteUrl}/en${cleanPath}`;
  const imageUrl = image.startsWith("http") ? image : `${siteUrl}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: arUrl,
        en: enUrl,
        "x-default": arUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Double Fingers",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
