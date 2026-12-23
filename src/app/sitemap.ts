import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const SITE = "https://alecbolingbroke.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/built", "/building", "/resume", "/blog"].map((path) => ({ url: `${SITE}${path}` }));
  const posts = getAllPosts().map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.date }));
  return [...pages, ...posts];
}
