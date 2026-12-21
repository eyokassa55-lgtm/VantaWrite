import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { PUBLIC_PAGES, ROUTES, SUPPORT_EMAIL } from "@/lib/constants";
export function LandingFooter() {
  const groups = {
    Product: [
      { label: "AI Humanizer", href: ROUTES.humanizer },
      { label: "Pricing", href: ROUTES.pricing },
      { label: "Sign in", href: ROUTES.signIn },
      { label: "Sign Up", href: ROUTES.signUp },
    ],
    Help: PUBLIC_PAGES.filter(link => link.group === "help"),
    Policies: PUBLIC_PAGES.filter(link => link.group === "policies"),
  };
  return (
    <footer className="foot">
      <aside>
        <strong>VantaWriter supports responsible writing.</strong> Review your
        work and follow your school or workplace guidelines.{" "}
        <Link href={ROUTES.acceptableUse}>Responsible use →</Link>
      </aside>
      <div>
        <div>
          <BrandLogo />
          <p>
            Turn AI drafts into clear, natural writing while keeping your own
            voice.
          </p>
          <a href={"mailto:" + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
          <small>© {new Date().getFullYear()} VantaWriter</small>
        </div>
        {Object.entries(groups).map(([title, links]) => (
          <div key={title}>
            <strong>{title}</strong>
            {links.map((link) => (
              <Link prefetch={false} key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
