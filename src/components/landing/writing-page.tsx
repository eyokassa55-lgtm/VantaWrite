import Link from "next/link";
import { AnnouncementBar } from "./announcement-bar";
import { LandingFooter } from "./landing-footer";
import { Navbar } from "./navbar";
import { JsonLd } from "@/components/seo/json-ld";
import { buildWebPageJsonLd } from "@/lib/seo";

type Page = { path: string; title: string; description: string };

export function WritingPage({ page, children, article = false }: {
  page: Page;
  children: React.ReactNode;
  article?: boolean;
}) {
  const data = buildWebPageJsonLd(page.path, page.title, page.description);
  return (
    <>
      <JsonLd data={data} />
      <AnnouncementBar />
      <Navbar />
      <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <Link href="/">Home</Link> / {article && <><Link href="/blog">Blog</Link> / </>}
          <span aria-current="page">{page.title}</span>
        </nav>
        <article className="space-y-6 text-lg leading-relaxed text-muted [&_h2]:mt-9 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">{page.title}</h1>
          {children}
        </article>
        <Link href="/#humanizer" className="primary-action mt-10">Open the AI humanizer</Link>
      </main>
      <LandingFooter />
    </>
  );
}
