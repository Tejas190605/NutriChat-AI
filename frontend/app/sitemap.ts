import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nutrichat-ai.vercel.app";
  const lastModified = new Date("2026-12-10");
  const routes = [
    "",
    "/features",
    "/how-it-works",
    "/whatsapp",
    "/about",
    "/case-study",
    "/dashboard",
    "/scan",
    "/meal-lab",
    "/foods",
    "/analytics",
    "/compare",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/case-study" ? 0.9 : 0.8,
  }));
}
