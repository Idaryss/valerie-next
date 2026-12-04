import type { MetadataRoute } from "next";
import { SITE_URL } from "./constant";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/novels", changeFrequency: "monthly", priority: 0.9 },
    { path: "/new-romance", changeFrequency: "monthly", priority: 0.9 },
    { path: "/author", changeFrequency: "monthly", priority: 0.8 },
    { path: "/news", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
