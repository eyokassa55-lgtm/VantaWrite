import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { PUBLIC_PAGES, ROUTES, SUPPORT_EMAIL } from "@/lib/constants";
export function LandingFooter() {
  const groups = {
    Product: [
      { label: "Humanizer", href: ROUTES.humanizer },
      PUBLIC_PAGES[1],
      { label: "Sign in", href: ROUTES.signIn },
      { label: "Get started", href: ROUTES.signUp },
    ],
    Help: PUBLIC_PAGES.slice(2, 4),
    Policies: PUBLIC_PAGES.slice(4),
  };
  return (
    <footer className="foot">
      <aside>
        <strong>VantaWrite supports responsible writing.</strong> Review your
        work and follow your school or workplace guidelines.{" "}
        <Link href={ROUTES.acceptableUse}>Read more →</Link>
      </aside>
      <div>
        <div>
          <BrandLogo />
          <p>
            Turn AI drafts into clear, natural writing while keeping your own
            voice.
          </p>
          <a href={"mailto:" + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
          <small>© {new Date().getFullYear()} VantaWrite</small>
        </div>
        {Object.entries(groups).map(([title, links]) => (
          <div key={title}>
            <strong>{title}</strong>
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
