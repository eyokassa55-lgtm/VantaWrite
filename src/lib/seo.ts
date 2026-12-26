import type { Metadata } from "next";

import { getAbsoluteUrl, getAppUrl } from "@/lib/app-url";
import { APP_ALTERNATE_NAME, APP_DESCRIPTION, APP_LOGO_SRC, APP_NAME, SUPPORT_EMAIL } from "@/lib/constants";
import { FAQ_ITEMS } from "@/lib/landing-data";

export const SEO_TITLE = `${APP_NAME} – AI Text Humanizer and Draft Editor`;

const indexableRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

const OG_IMAGE = {
  width: 1200,
  height: 630,
} as const;

export const PAGE_SEO = {
  home: {
    path: "/",
    title: SEO_TITLE,
    description: APP_DESCRIPTION,
  },
  editor: {
    path: "/editor",
    title: "AI Text Editor",
    description: "Open the VantaWrite editor to rewrite a draft, compare wording side by side, and edit the result before copying or downloading it.",
  },
  about: {
    path: "/about",
    title: "About Us",
    description: "Learn how VantaWrite helps writers revise AI drafts, compare edits and decide which changes fit their voice.",
  },
  blog: {
    path: "/blog",
    title: "Writing Blog and Editing Guides",
    description: "Explore worked examples of how to humanize AI text, cut filler, choose a tone and check the meaning of a rewrite.",
  },
  pricing: {
    path: "/pricing",
    title: "Pricing",
    description:
      "Compare VantaWrite Free, Basic, Pro and Ultra plans. Start with 300 free credits per month or choose monthly or annual billing for more words.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us",
    description: `Contact the VantaWrite team at ${SUPPORT_EMAIL} for support, billing questions, or partnership inquiries.`,
  },
  faq: {
    path: "/faq",
    title: "FAQ",
    description:
      "Learn how to use VantaWrite, compare edits, manage credits and subscriptions, and get help with your account.",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How VantaWrite collects, uses, and stores account and writing data, and the role of processors including Clerk, Neon, Polar, and AI providers.",
  },
  terms: {
    path: "/terms",
    title: "Terms of Service",
    description:
      "Terms for using VantaWrite, including accounts, credits, Polar checkout, automatic renewal, and acceptable use.",
  },
  refunds: {
    path: "/refunds",
    title: "Refunds and Cancellation",
    description:
      "How VantaWrite subscriptions renew, how to cancel through Polar, and when refunds may be available.",
  },
  acceptableUse: {
    path: "/responsible-use",
    title: "Responsible Use Policy",
    description:
      "Rules for using VantaWrite. The product is a writing revision tool and must not be used to cheat or to circumvent other services.",
  },
  signIn: {
    path: "/sign-in",
    title: "Sign In",
    description: `Sign in to your ${APP_NAME} account to humanize writing and manage credits.`,
  },
  signUp: {
    path: "/sign-up",
    title: "Sign Up",
    description: `Create a free ${APP_NAME} account to humanize AI-generated text. No credit card required.`,
  },
  dashboard: {
    path: "/dashboard",
    title: "Credits",
    description: `View your ${APP_NAME} credit balance, plan, and recent humanization activity.`,
  },
} as const;

function socialImages(alt: string) {
  return [
    {
      url: getAbsoluteUrl("/opengraph-image"),
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      alt,
    },
  ];
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  options?: { index?: boolean; absoluteTitle?: boolean },
): Metadata {
  const index = process.env.VERCEL_ENV !== "preview" && (options?.index ?? true);
  const ogTitle = options?.absoluteTitle ? title : `${title} | ${APP_NAME}`;
  const url = getAbsoluteUrl(path);
  const images = socialImages(ogTitle);

  return {
    title: options?.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      siteName: APP_NAME,
      locale: "en_US",
      title: ogTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images,
    },
    robots: index
      ? indexableRobots
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        },
  };
}

export function buildOrganizationAndWebsiteJsonLd() {
  const url = getAppUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: APP_NAME,
        alternateName: APP_ALTERNATE_NAME,
        url,
        logo: {
          "@type": "ImageObject",
          url: getAbsoluteUrl(APP_LOGO_SRC),
          width: 512,
          height: 512,
        },
        email: SUPPORT_EMAIL,
        description: APP_DESCRIPTION,
        contactPoint: {
          "@type": "ContactPoint",
          email: SUPPORT_EMAIL,
          contactType: "customer support",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: APP_NAME,
        alternateName: APP_ALTERNATE_NAME,
        url,
        description: APP_DESCRIPTION,
        publisher: { "@id": `${url}/#organization` },
        inLanguage: "en-US",
      },
    ],
  };
}

export function buildHomeJsonLd() {
  const url = getAppUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["SoftwareApplication", "WebApplication"],
        "@id": `${url}/#app`,
        name: APP_NAME,
        alternateName: APP_ALTERNATE_NAME,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Writing",
        operatingSystem: "Web",
        description: APP_DESCRIPTION,
        url,
        offers: {
          "@type": "Offer",
          name: "Free plan",
          price: 0,
          priceCurrency: "USD",
          url: getAbsoluteUrl("/pricing"),
        },
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: SEO_TITLE,
        description: APP_DESCRIPTION,
        inLanguage: "en-US",
        isPartOf: { "@id": `${url}/#website` },
        mainEntity: { "@id": `${url}/#app` },
        about: { "@id": `${url}/#app` },
        primaryImageOfPage: { "@type": "ImageObject", url: getAbsoluteUrl("/opengraph-image") },
      },
    ],
  };
}

export function buildFaqPageJsonLd() {
  const page = PAGE_SEO.faq;

  return {
    ...buildWebPageJsonLd(page.path, page.title, page.description),
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildWebPageJsonLd(path: string, title: string, description: string) {
  const url = getAppUrl();
  const pageUrl = getAbsoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${url}/#website` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: APP_NAME,
          item: url,
        },
        ...(path.startsWith("/blog/") ? [{ "@type": "ListItem", position: 2, name: "Blog", item: getAbsoluteUrl("/blog") }] : []),
        {
          "@type": "ListItem",
          position: path.startsWith("/blog/") ? 3 : 2,
          name: title,
          item: pageUrl,
        },
      ],
    },
  };
}
