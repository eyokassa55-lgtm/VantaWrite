import Link from "next/link";
import { DeferredEditor } from "@/components/landing/deferred-editor";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Navbar } from "@/components/landing/navbar";
import { JsonLd } from "@/components/seo/json-ld";
import { PAGE_SEO, buildWebPageJsonLd, pageMetadata } from "@/lib/seo";

const page = PAGE_SEO.editor;
export const metadata = pageMetadata(page.path, page.title, page.description);

export default function EditorPage() {
  return (
    <>
      <JsonLd data={buildWebPageJsonLd(page.path, page.title, page.description)} />
      <Navbar />
      <main className="min-w-0">
        <header className="mx-auto max-w-3xl px-5 py-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{page.title}</h1>
          <p className="mt-4 text-lg text-muted">
            Paste your draft or open a file. Choose a writing style, then compare the rewrite with your original.
          </p>
        </header>
        <DeferredEditor />
        <section className="mx-auto max-w-3xl space-y-4 px-5 pb-16 leading-relaxed text-muted [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
          <h2 className="text-2xl font-bold text-foreground">Check what changed</h2>
          <p>
            Open Changes and look for small words that affect meaning. For example, “We may ship on Friday”
            leaves room for a delay. “We’ll ship on Friday” makes a promise. Edit the result to keep the
            original level of certainty, then copy or download your text.
          </p>
          <p>
            See <Link href="/blog/how-to-humanize-ai-text">how to humanize AI text</Link> for a worked example,
            or check <Link href="/pricing">pricing and word credits</Link> before starting a longer draft.
          </p>
        </section>
      </main>
      <LandingFooter />
    </>
  );
}
