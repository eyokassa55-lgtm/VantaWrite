import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { GoogleAnalytics } from "@next/third-parties/google";

import localFont from "next/font/local";

import { SyncDbUser } from "@/components/auth/sync-db-user";
import { getAbsoluteUrl, getAppUrl } from "@/lib/app-url";
import {
  clerkAfterSignInUrl,
  clerkAfterSignUpUrl,
  clerkAllowedRedirectOrigins,
  clerkPublishableKey,
  clerkSignInUrl,
  clerkSignUpUrl,
  isClerkEnabled,
} from "@/lib/auth-config";
import { clerkAppearance } from "@/lib/clerk-appearance";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { SEO_TITLE } from "@/lib/seo";

import "./globals.css";

const sans = localFont({
  src: "../fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--dm",
});
const display = localFont({
  src: "../fonts/playfair-display.woff2",
  weight: "400 900",
  style: "italic",
  variable: "--playfair",
});
const appUrl = getAppUrl();
const ogImage = {
  url: getAbsoluteUrl("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: SEO_TITLE,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: SEO_TITLE,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  openGraph: {
    type: "website",
    url: appUrl,
    locale: "en_US",
    siteName: APP_NAME,
    title: SEO_TITLE,
    description: APP_DESCRIPTION,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: APP_DESCRIPTION,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "OvHJiJbbwkKkdGkA2DPwjigq7tMfvKsiiMNGFfuiUnQ",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      // Serve from public so Next doesn't prepend a 16x16-only size declaration.
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
    ],
    apple: [{ url: "/apple-icon.png?v=vw1", sizes: "180x180" }],
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-clip">
      <body
        className={`${sans.variable} ${display.variable} font-sans antialiased min-h-screen`}
      >
        {isClerkEnabled ? (
          <ClerkProvider
            localization={{
              signIn: { start: { title: `Sign in to ${APP_NAME}` } },
              signUp: { start: { title: `Sign up for ${APP_NAME}` } },
            }}
            appearance={clerkAppearance}
            publishableKey={clerkPublishableKey}
            signInUrl={clerkSignInUrl}
            signUpUrl={clerkSignUpUrl}
            signInFallbackRedirectUrl={clerkAfterSignInUrl}
            signUpFallbackRedirectUrl={clerkAfterSignUpUrl}
            allowedRedirectOrigins={clerkAllowedRedirectOrigins}
            isSatellite={false}
          >
            <SyncDbUser />
            {children}
          </ClerkProvider>
        ) : (
          children
        )}
        {/* Single GA4 install for every App Router page; ID comes from NEXT_PUBLIC_GA_ID only. */}
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
