import Link from "next/link";

import { APP_NAME, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  href?: string;
  className?: string;
  size?: number;
  showWordmark?: boolean;
  priority?: boolean;
};

export function BrandLogo({
  href = ROUTES.home,
  className,
  size = 40,
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label={APP_NAME}
      className={cn(
        "inline-flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      <span
        className="rounded-full p-1.5 border border-border bg-white relative inline-flex shrink-0 items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 36 36"
          fill="currentColor"
          className="text-primary"
          aria-hidden
        >
          <path d="M1 6h9l7 16-4 9zM15 31L25 6h10L21 31z" />
          <path d="M15 6h7l-3.5 9z" opacity=".52" />
        </svg>
      </span>
      {showWordmark ? (
        <span className="truncate text-[26px] font-semibold leading-none tracking-[-0.025em] text-foreground">
          {APP_NAME}
          <span className="text-accent">.</span>
        </span>
      ) : null}
    </Link>
  );
}
