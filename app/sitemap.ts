import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/businesses",
    "/projects",
    "/projects/shangrila-apartments",
    "/law-firm",
    "/news",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path.includes("apartments") ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.includes("apartments") ? 0.9 : 0.7,
  }));
}
