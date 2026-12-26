export const APP_NAME = "VantaWrite";
export const APP_ALTERNATE_NAME = "Vanta Write";
export const APP_LOGO_SRC = "/logo.png";
export const APP_DESCRIPTION =
  `${APP_NAME} is an AI text humanizer. Choose a tone, compare edits side by side, and turn AI drafts into natural writing that keeps your meaning.`;

export const SUPPORT_EMAIL = "support@vantawrite.com";

export const ROUTES = {
  home: "/",
  editor: "/editor",
  humanizer: "/#humanizer",
  signUpWelcome: "/?welcome=1",
  about: "/about",
  blog: "/blog",
  pricing: "/pricing",
  faq: "/faq",
  signIn: "/sign-in",
  signUp: "/sign-up",
  dashboard: "/dashboard",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms",
  acceptableUse: "/responsible-use",
  refunds: "/refunds",
} as const;

/** All public sitemap pages — keep these linked from header/footer. */
export const PUBLIC_PAGES = [
  { label: "Home", href: ROUTES.home, group: "product" },
  { label: "AI Text Editor", href: ROUTES.editor, group: "product" },
  { label: "Pricing", href: ROUTES.pricing, group: "product" },
  { label: "FAQ", href: ROUTES.faq, group: "help" },
  { label: "Contact Us", href: ROUTES.contact, group: "help" },
  { label: "About Us", href: ROUTES.about, group: "help" },
  { label: "Blog", href: ROUTES.blog, group: "help" },
  { label: "Sign Up", href: ROUTES.signUp, group: "product" },
  { label: "Privacy Policy", href: ROUTES.privacy, group: "policies" },
  { label: "Terms of Service", href: ROUTES.terms, group: "policies" },
  { label: "Refunds", href: ROUTES.refunds, group: "policies" },
  { label: "Responsible Use", href: ROUTES.acceptableUse, group: "policies" },
] as const;
