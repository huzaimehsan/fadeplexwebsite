import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Nothing is indexed until the real address is set in NEXT_PUBLIC_SITE_URL. */
export default function robots(): MetadataRoute.Robots {
  return site.url
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
