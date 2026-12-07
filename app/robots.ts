import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/login", "/account", "/error", "/unauthorized"] },
    sitemap: "https://www.sumimasen.id/sitemap.xml",
  };
}
