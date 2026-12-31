import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { STORIES } from "@/lib/journal";

// The day the page texts last changed. Update it when they do: Google ignores dates that change on every deploy.
const UPDATED = "2026-12-31";

const pages = ["", "/menu", "/journal", ...STORIES.map((s) => `/journal/${s.slug}`), "/our-story", "/eventos", "/reservations", "/contact"];

// Every page in every language, each listing its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: STORIES.find((s) => path === `/journal/${s.slug}`)?.date ?? UPDATED,
      changeFrequency: path === "/menu" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])) },
    }))
  );
}
