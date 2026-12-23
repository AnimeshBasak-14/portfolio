import type { MetadataRoute } from "next";
import { articlesData } from "@/data/articles";
import { projectsData } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/profile",
    ...projectsData.map(({ slug }) => `/projects/${slug}`),
    ...articlesData.map(({ slug }) => `/writing/${slug}`),
    "/privacy",
  ];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
