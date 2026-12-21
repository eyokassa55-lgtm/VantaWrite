"use client";

import { Show, UserButton } from "@clerk/nextjs";
import { Coins } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { CreditNavBadge } from "@/components/credits/credit-nav-badge";
import { Button } from "@/components/ui/button";
import { isClerkEnabled } from "@/lib/auth-config";
import { ROUTES } from "@/lib/constants";

const signInClassName =
  "text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm";

const getStartedClassName =
  "inline-flex items-center gap-2 rounded-full shadow-md bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover";
export function DesktopAuthButtons() {
  const signup = usePathname() === ROUTES.pricing ? "Sign Up" : "Get Started";
  if (!isClerkEnabled) {
    return (
      <>
        <Link href={ROUTES.signIn} rel="nofollow" className={signInClassName}>
          Sign In
        </Link>
        <Link
          href={ROUTES.signUp}
          rel="nofollow"
          className={getStartedClassName}
        >
          {signup}
        </Link>
      </>
    );
  }

  return (
    <>
      <Show when="signed-out">
        <Link href={ROUTES.signIn} rel="nofollow" className={signInClassName}>
          Sign In
        </Link>
        <Link
          href={ROUTES.signUp}
          rel="nofollow"
          className={getStartedClassName}
        >
          {signup}
        </Link>
      </Show>
      <Show when="signed-in">
        <CreditNavBadge />
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-9 w-9",
            },
          }}
        >
          <UserButton.MenuItems>
            <UserButton.Link
              label="Credits & usage"
              labelIcon={<Coins className="h-4 w-4" aria-hidden />}
              href={ROUTES.dashboard}
            />
          </UserButton.MenuItems>
        </UserButton>
      </Show>
    </>
  );
}

export function MobileAuthButtons() {
  if (!isClerkEnabled) {
    return (
      <>
        <Button
          href={ROUTES.signIn}
          rel="nofollow"
          variant="ghost"
          className="w-full"
        >
          Sign In
        </Button>
        <Button href={ROUTES.signUp} rel="nofollow" className="w-full">
          Get Started
        </Button>
      </>
    );
  }

  return (
    <>
      <Show when="signed-out">
        <Button
          href={ROUTES.signIn}
          rel="nofollow"
          variant="ghost"
          className="w-full"
        >
          Sign In
        </Button>
        <Button href={ROUTES.signUp} rel="nofollow" className="w-full">
          Get Started
        </Button>
      </Show>
      <Show when="signed-in">
        <div className="flex flex-col items-center gap-3 pt-2">
          <CreditNavBadge />
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Link
                label="Credits & usage"
                labelIcon={<Coins className="h-4 w-4" aria-hidden />}
                href={ROUTES.dashboard}
              />
            </UserButton.MenuItems>
          </UserButton>
        </div>
      </Show>
    </>
  );
}
