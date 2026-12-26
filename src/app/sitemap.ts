import type { MetadataRoute } from "next";

import { allProjects } from "content-collections";

import { footerNavLinks } from "@/config/Footer";
import { siteConfig } from "@/config/Meta";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = footerNavLinks.map(({ href }) => ({
    url: `${siteConfig.url}${href === "/" ? "" : href}`,
  }));

  const projects = allProjects
    .filter((project) => project.isPublished)
    .map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
    }));

  return [...pages, ...projects];
}
