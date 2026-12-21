import { LoaderCircle, RefreshCw } from "lucide-react";
import { APP_NAME, ROUTES } from "@/lib/constants";

export function AuthLoading({
  failed = false,
  signup = false,
}: {
  failed?: boolean;
  signup?: boolean;
}) {
  const form = signup ? "sign-up" : "sign-in";
  return (
    <section className="rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
      {!failed && (
        <LoaderCircle
          aria-hidden
          className="mx-auto mb-4 text-primary motion-safe:animate-spin"
        />
      )}
      <h1 className="text-xl font-semibold">
        {failed
          ? "Couldn’t load " + form
          : signup
            ? `Sign up for ${APP_NAME}`
            : `Sign in to ${APP_NAME}`}
      </h1>
      <p role="status" className="mt-2 text-sm text-muted">
        {failed
          ? "Check your connection and try again."
          : "Loading secure " + form + "…"}
      </p>
      <div className="mt-5 flex items-center justify-center gap-5 text-sm">
        {/* A native link retries the same URL, including the dashboard redirect, before hydration. */}
        <a
          href=""
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-white"
        >
          <RefreshCw size={15} />
          Try again
        </a>
        <a className="text-primary underline" href={ROUTES.contact}>
          Get help
        </a>
      </div>
    </section>
  );
}
