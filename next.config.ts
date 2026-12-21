import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import type { NextConfig } from "next";
import path from "path";

const noindexRobots = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  // Bake the deployment target into both server and browser bundles.
  env: {
    NEXT_PUBLIC_AUTH_STAGE: process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV ?? "local",
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 100],
  },
  outputFileTracingRoot: path.join(__dirname),
  outputFileTracingIncludes: {
    "/api/humanize": ["./data/training_data.jsonl", "./data/wikipedia_style_examples.jsonl"],
    "/src/app/api/humanize/route": [
      "./data/training_data.jsonl",
      "./data/wikipedia_style_examples.jsonl",
    ],
    "src/app/api/humanize/route.ts": [
      "./data/training_data.jsonl",
      "./data/wikipedia_style_examples.jsonl",
    ],
    "/src/app/api/humanize/route.js": [
      "./data/training_data.jsonl",
      "./data/wikipedia_style_examples.jsonl",
    ],
  },
  serverExternalPackages: [
    "@prisma/client",
    "@prisma/adapter-neon",
    "@neondatabase/serverless",
    "@google/genai",
    "google-auth-library",
    "ws",
  ],
  // Hide the Vercel/Next.js floating dev badge in the browser.
  devIndicators: false,
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/acceptable-use", destination: "/responsible-use", permanent: true },
      { source: "/ai-humanizer", destination: "/#humanizer", permanent: true },
      {
        source: "/login",
        destination: "/sign-in",
        permanent: true,
      },
      {
        source: "/signin",
        destination: "/sign-in",
        permanent: true,
      },
      {
        source: "/signup",
        destination: "/sign-up",
        permanent: true,
      },
      {
        source: "/register",
        destination: "/sign-up",
        permanent: true,
      },
    ];
  },
  async headers() {
    const privatePaths = ["/dashboard/:path*", "/sign-in/:path*", "/sign-up/:path+", "/api/:path*"];
    return [
      ...(process.env.VERCEL_ENV === "preview" ? ["/:path*"] : privatePaths)
        .map((source) => ({ source, headers: noindexRobots })),
      ...["checkout", "checkout_error", "checkout_id", "redirect_url", "__clerk_ticket", "__clerk_status", "welcome"].map(key => ({
        source: "/:path*", has: [{ type: "query" as const, key }], headers: noindexRobots,
      })),
    ];
  },
};

// Keep active dev servers from rewriting the production server bundles.
export default function config(phase: string): NextConfig {
  return {
    ...nextConfig,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
