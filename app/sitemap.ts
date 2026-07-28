import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const PAGES = ["", "/gateaux", "/mariages", "/ateliers", "/boutique", "/galerie", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((chemin) => ({
    url: `${site.url}${chemin}`,
    lastModified: new Date(),
    changeFrequency: chemin === "/boutique" ? "weekly" : "monthly",
    priority: chemin === "" ? 1 : 0.8,
  }));
}
