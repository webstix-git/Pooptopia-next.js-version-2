import type { Metadata } from "next";
import { PHONE_E164 } from "@/lib/site";

export const SITE_URL = "https://www.pooptopia.dog";
export const SITE_NAME = "Pooptopia";
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

export const DEFAULT_TITLE = "Dog Poop Pickup in Kenosha, WI | Pooptopia";
export const DEFAULT_DESCRIPTION =
  "Family-run dog waste removal in Kenosha, WI. Two-person crews, in-person estimates, and a photo recap after every visit.";
export const DEFAULT_OG_IMAGE = "/images/og-default.jpg";
export const DEFAULT_OG_IMAGE_ALT =
  "Kim, David, and Logan with Olive and Louie — the Pooptopia family";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

function absoluteAssetUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function clipMeta(text: string, max: number) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const clipped = normalized.slice(0, max - 1).trimEnd();
  const lastSpace = clipped.lastIndexOf(" ");
  const base = lastSpace > Math.floor(max * 0.6) ? clipped.slice(0, lastSpace) : clipped;
  return `${base.replace(/[.,;:!?-]+$/, "")}…`;
}

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  noIndex = false,
}: PageMetaInput): Metadata {
  const safeTitle = clipMeta(title, TITLE_MAX);
  const safeDescription = clipMeta(description, DESCRIPTION_MAX);
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const ogImageUrl = absoluteAssetUrl(image);
  const ogImages = [
    {
      url: ogImageUrl,
      width: 1200,
      height: 630,
      alt: imageAlt,
    },
  ];

  return {
    title: {
      absolute: safeTitle,
    },
    description: safeDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: safeTitle,
      description: safeDescription,
      url: canonicalPath,
      siteName: SITE_NAME,
      type: "website",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: safeTitle,
      description: safeDescription,
      images: [ogImageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    image: absoluteAssetUrl(DEFAULT_OG_IMAGE),
    telephone: PHONE_E164,
    email: "admin@pooptopia.dog",
    description: DEFAULT_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      streetAddress: "6806 55th St.",
      addressLocality: "Kenosha",
      addressRegion: "WI",
      postalCode: "53144",
      addressCountry: "US",
    },
    areaServed: [
      "Kenosha County, WI",
      "Racine County, WI",
      "Walworth County, WI",
      "Lake County, IL",
    ],
    priceRange: "$$",
    sameAs: [
      "https://www.facebook.com/pooptopia/",
      "https://www.instagram.com/princessolive_n_sirlouie/",
      "https://www.x.com/Pooptopia2023",
      "https://www.youtube.com/@Pooptopia2023",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
