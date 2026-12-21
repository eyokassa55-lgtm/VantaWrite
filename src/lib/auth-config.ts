// Clerk is considered configured only when a real publishable key is present.
// IMPORTANT: only NEXT_PUBLIC_ vars can be used here — this flag is read on
// both the server and the client, and it must produce the same value in both
// environments or React hydration will fail.
const publishableKey = (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "")
  .trim()
  .replace(/^["']|["']$/g, "");

function publicPath(value: string | undefined, fallback: string): string {
  const cleaned = (value ?? "").trim().replace(/^["']|["']$/g, "");
  return cleaned || fallback;
}

const isVercelProduction =
  process.env.VERCEL_ENV === "production" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

function configuredOrigin(): string | undefined {
  const value = publicPath(process.env.NEXT_PUBLIC_APP_URL, "");
  if (!value) return;
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.origin;
    }
  } catch {
    // Never add malformed URLs to Clerk's trusted origins.
  }
}

const appOrigin = configuredOrigin();

export const isClerkDevelopmentKey = publishableKey.startsWith("pk_test_");
export const isClerkProductionKey = publishableKey.startsWith("pk_live_");

// Development Clerk instances handshake to *.clerk.accounts.dev. Never load
// them on the Vercel Production deployment.
// Clerk validates the live domain. A missing optional app URL should not
// disable a production build with a valid live key.
export const isClerkEnabled =
  (isClerkDevelopmentKey || isClerkProductionKey) &&
  !publishableKey.includes("placeholder") &&
  !(isVercelProduction && isClerkDevelopmentKey) &&
  !(isClerkProductionKey && process.env.NODE_ENV === "development");

export const clerkPublishableKey = publishableKey;

export const clerkSignInUrl = publicPath(
  process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL,
  "/sign-in",
);
export const clerkSignUpUrl = publicPath(
  process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL,
  "/sign-up",
);
export const clerkAfterSignInUrl = publicPath(
  process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL,
  "/",
);
export const clerkAfterSignUpUrl = publicPath(
  process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL,
  "/?welcome=1",
);

const defaultOrigins = ["https://www.vantawrite.com", "https://vantawrite.com"];

export const clerkAllowedRedirectOrigins = [
  ...(appOrigin && !defaultOrigins.includes(appOrigin) ? [appOrigin] : defaultOrigins),
  ...(isClerkDevelopmentKey && !isVercelProduction
    ? ["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3276"]
    : []),
];
