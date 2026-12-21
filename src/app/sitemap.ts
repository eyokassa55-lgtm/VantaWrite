import type { MetadataRoute } from "next";
import { getAbsoluteUrl } from "@/lib/app-url";
import { articles } from "@/lib/articles";
import { isClerkEnabled } from "@/lib/auth-config";
import { PUBLIC_PAGES, ROUTES } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return [
    ...PUBLIC_PAGES.filter(page => page.href !== ROUTES.signUp || isClerkEnabled)
      .map(page => ({ url: getAbsoluteUrl(page.href) })),
    ...articles.map(post => ({
      url: getAbsoluteUrl(`/blog/${post.slug}`),
      lastModified: post.published,
    })),
  ];
}
