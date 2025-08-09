import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://grace-care.com.au"
  return [{ url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }]
}
