import { AuthLoading } from "@/components/auth/auth-loading";
import Link from "next/link";
import { ClerkFailed, SignUp } from "@clerk/nextjs";

import { isClerkEnabled } from "@/lib/auth-config";
import { clerkAppearance } from "@/lib/clerk-appearance";
import { ROUTES } from "@/lib/constants";
import { JsonLd } from "@/components/seo/json-ld";
import { PAGE_SEO, pageMetadata, buildWebPageJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ "sign-up"?: string[] }> };

export async function generateMetadata({ params }: Props) {
  const page = PAGE_SEO.signUp;
  const steps = (await params)["sign-up"];
  return pageMetadata(page.path, page.title, page.description, { index: isClerkEnabled && !steps?.length });
}

export default async function SignUpPage({ params }: Props) {
  const isStart = !(await params)["sign-up"]?.length;
  if (!isClerkEnabled) {
    return (
      <div className="max-w-md rounded-2xl border border-border/70 bg-card p-8 text-center shadow-[0_1px_2px_rgba(15,23,20,0.04),0_16px_40px_rgba(41,91,231,0.10)]">
        <h1 className="text-xl font-bold">Sign up unavailable</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Account access is temporarily unavailable. Please try again later or{" "}
          <Link className="underline text-primary" href={ROUTES.contact}>
            contact support
          </Link>
          .
        </p>
        <Link
          href={ROUTES.home}
          className="mt-6 inline-flex rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <>
      {isStart && (
        <div className="mb-5 text-center">
          <JsonLd data={buildWebPageJsonLd(PAGE_SEO.signUp.path, PAGE_SEO.signUp.title, PAGE_SEO.signUp.description)} />
          <h1 className="text-2xl font-bold">Sign up for VantaWriter</h1>
          <p className="mt-2 text-sm text-muted">Start with 300 free credits per month. Compare a draft with its rewrite and review each change before you share it.</p>
          <Link href="/pricing" className="text-sm text-primary underline">Compare plans</Link>
        </div>
      )}
      <ClerkFailed>
        <AuthLoading failed signup />
      </ClerkFailed>
      <SignUp
        fallback={<AuthLoading signup />}
        appearance={clerkAppearance}
        routing="path"
        path="/sign-up"
        signInUrl={ROUTES.signIn}
        fallbackRedirectUrl={ROUTES.signUpWelcome}
      />
    </>
  );
}
