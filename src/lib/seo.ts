import { cards, section } from "./promotion";
import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  exhibitorImage?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  robots?: {
    index?: boolean;
    follow?: boolean;
  };
};

export function createPageMetadata({
  title,
  description,
  path,
  exhibitorImage,
  ogType = "website",
  publishedTime,
  modifiedTime,
  robots,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const key = section(path);
  const images = [
    {
      url: absoluteUrl(exhibitorImage || "/share/" + key),
      width: 1200,
      type: exhibitorImage ? "image/png" : "image/jpeg",
      height: 630,
      alt: exhibitorImage ? title :
        (key === "festival" ? site.name : `${cards[key].join(" ")} · ${site.name}`) +
        ` · ${site.dateLabel} · ${site.location}`,
    },
  ];
  const index = robots?.index ?? true;
  const follow = robots?.follow ?? index;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: ogType,
      images,
      locale: "en_US",
      siteName: site.name,
      title,
      description,
      url,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      images,
      title,
      description,
    },
    robots: {
      index,
      follow,
    },
  };
}

export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
