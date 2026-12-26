import type { MetadataRoute } from "next";
import { getAbsoluteUrl } from "@/lib/app-url";
import { articles } from "@/lib/articles";
import { isClerkEnabled } from "@/lib/auth-config";
import { PUBLIC_PAGES, ROUTES } from "@/lib/constants";

// Only update these dates when the corresponding page content changes.
const contentUpdated: Partial<Record<(typeof PUBLIC_PAGES)[number]["href"], string>> = {
  [ROUTES.home]: "2026-12-26",
  [ROUTES.editor]: "2026-12-26",
  [ROUTES.about]: "2026-12-25",
  [ROUTES.pricing]: "2026-12-25",
  [ROUTES.signUp]: "2026-12-23",
  [ROUTES.faq]: "2026-12-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return [
    ...PUBLIC_PAGES.filter(page => page.href !== ROUTES.signUp || isClerkEnabled)
      .map(page => ({ url: getAbsoluteUrl(page.href), lastModified: contentUpdated[page.href] })),
    ...articles.map(post => ({
      url: getAbsoluteUrl(`/blog/${post.slug}`),
      lastModified: post.published,
    })),
  ];
}
