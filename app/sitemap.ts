import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// lastModified is left out on purpose: `new Date()` breaks the prerender
// build with Cache Components, and search engines ignore guessed dates.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/quote`, changeFrequency: "yearly", priority: 0.8 },
  ];
}
