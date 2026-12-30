import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import {
  cosplayVendorApplicationsOpen,
  artistApplicationsOpen,
  vendorApplicationsOpen,
} from "@/lib/vendors";

export default function robots(): MetadataRoute.Robots {
  const applicationsClosed =
    !vendorApplicationsOpen &&
    !artistApplicationsOpen &&
    !cosplayVendorApplicationsOpen;
  const disallow = [
    ...(applicationsClosed ? ["/vendors/apply"] : []),
    "/sponsors/commitment",
    "/sponsors/assets",
    "/admin",
  ];

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      ...(disallow.length > 0 ? { disallow } : {}),
    },
    sitemap: `${site.siteUrl}/sitemap.xml`,
    host: site.siteUrl,
  };
}
