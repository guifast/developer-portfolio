import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/content/profile";
import { localePath, locales } from "@/i18n/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/projects",
    "/about",
    "/experience",
    "/resume",
    "/contact",
  ];
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);

  return [...staticRoutes, ...projectRoutes].flatMap((route) =>
    locales.map((locale) => ({
      url: new URL(localePath(route || "/", locale), siteUrl).toString(),
      lastModified: new Date("2026-07-11"),
      changeFrequency:
        route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route.startsWith("/projects/") ? 0.8 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((item) => [
            item,
            new URL(localePath(route || "/", item), siteUrl).toString(),
          ]),
        ),
      },
    })),
  );
}
