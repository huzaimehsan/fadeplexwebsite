import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return ["", "/services", "/how-it-works", "/for-pros", "/women", "/faq", "/contact", "/get-the-app"].map((p) => ({ url: `${site.url}${p}` }));
}
