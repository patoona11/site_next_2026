import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100")
    .replace(/\/+$/, "")
    .replace(/\/home$/, "");
  const baseUrl = `${siteOrigin}/home`;

  return {
    rules: {
      userAgent: "*",
      allow: "/home/",
      disallow: ["/home/admin", "/home/api/admin"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
