import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/features", "/how-it-works", "/whatsapp", "/about", "/case-study", "/privacy", "/terms", "/data-deletion"],
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: "https://nutrichat-ai.vercel.app/sitemap.xml",
  };
}
