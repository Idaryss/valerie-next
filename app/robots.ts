import type { MetadataRoute } from "next";
import { SITE_URL } from "./constant";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // L'atelier d'administration et les API internes ne sont pas
        // destinés aux moteurs de recherche.
        disallow: ["/keystatic", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
