import type { Metadata } from "next";

import { BrandLogo } from "@/components/ui/brand-logo";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-screen flex min-h-screen flex-col">
      <header className="bg-white border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <BrandLogo href={ROUTES.home} />
          <a href={ROUTES.contact} className="text-sm text-muted">
            Need help?
          </a>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-[420px]">
          {children}
          <p className="mt-6 text-center text-sm text-muted">
            {" "}
            <a href={ROUTES.privacy}>Privacy policy</a> ·{" "}
            <a href={ROUTES.terms}>Terms of service</a>
          </p>
        </div>
      </main>
    </div>
  );
}
