import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import type { NextConfig } from "next";
import path from "path";

const indexRobots = [{ key: "X-Robots-Tag", value: "index, follow" }];
const noindexRobots = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  // Bake the deployment target into both server and browser bundles.
  env: {
    NEXT_PUBLIC_AUTH_STAGE: process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV ?? "local",
    NEXT_PUBLIC_AUTH_HOST: process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "",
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
    return [
      { source: "/", headers: indexRobots },
      { source: "/pricing", headers: indexRobots },
      { source: "/pricing/:path*", headers: indexRobots },
      { source: "/faq", headers: indexRobots },
      { source: "/faq/:path*", headers: indexRobots },
      { source: "/contact", headers: indexRobots },
      { source: "/contact/:path*", headers: indexRobots },
      { source: "/privacy", headers: indexRobots },
      { source: "/privacy/:path*", headers: indexRobots },
      { source: "/terms", headers: indexRobots },
      { source: "/terms/:path*", headers: indexRobots },
      { source: "/acceptable-use", headers: indexRobots },
      { source: "/acceptable-use/:path*", headers: indexRobots },
      { source: "/refunds", headers: indexRobots },
      { source: "/refunds/:path*", headers: indexRobots },
      { source: "/dashboard", headers: noindexRobots },
      { source: "/dashboard/:path*", headers: noindexRobots },
      { source: "/sign-in", headers: noindexRobots },
      { source: "/sign-in/:path*", headers: noindexRobots },
      { source: "/sign-up", headers: noindexRobots },
      { source: "/sign-up/:path*", headers: noindexRobots },
      { source: "/api/:path*", headers: noindexRobots },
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
