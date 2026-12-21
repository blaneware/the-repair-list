import type { Metadata } from "next";
import { PUBLIC_SITE_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const OG_IMAGE_URL = `${PUBLIC_SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT =
  "The Repair List social preview: US sewing machine repair directory on a linen background";

export const DEFAULT_TITLE = `${SITE_NAME} · ${SITE_TAGLINE}`;
export const DEFAULT_DESCRIPTION =
  "Find US sewing machine repair shops, vintage machine specialists, and mail-in repair. Listings are checked against each shop's own website.";

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return PUBLIC_SITE_URL;
  return `${PUBLIC_SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  const url = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      title: socialTitle,
      description,
      siteName: SITE_NAME,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}
