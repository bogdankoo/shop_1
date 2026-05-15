import { getSiteUrl } from "@/lib/siteUrl";
import type { MetadataRoute } from "next";

/** Статические маршруты для индексации (страницы товаров при необходимости — из БД). */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = [
    "",
    "/products",
    "/male",
    "/female",
    "/cart",
    "/about",
    "/login",
    "/registration",
  ];

  const now = new Date();

  return paths.map((path) => ({
    url: new URL(path, base).href,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path === "/products" ? 0.9 : 0.8,
  }));
}
