import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NutriChat AI — Food Intelligence & Nutrition Companion",
    short_name: "NutriChat",
    description:
      "Snap a meal, inspect nutrition estimates, adjust portions, and build steady eating habits.",
    start_url: "/dashboard?demo=1",
    display: "standalone",
    background_color: "#F8F6EF",
    theme_color: "#183E32",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.svg",
        sizes: "180x180",
        type: "image/svg+xml",
      },
    ],
  };
}
