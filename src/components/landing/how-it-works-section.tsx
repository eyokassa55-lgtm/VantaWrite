import Link from "next/link";
import { articles } from "@/lib/articles";

export function HowItWorksSection() {
  return (
    <section className="chapter" id="writing-guides">
      <Link className="kicker" href="/blog">Writing blog</Link>
      <h2>Small edits. <em>Clearer writing.</em></h2>
      <div className="quotes">
        {articles.map((post, index) => (
          <article key={post.slug}>
            <span className="text-sm font-bold">GUIDE 0{index + 1}</span>
            <h3 className="mt-4 text-xl font-semibold"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
            <p>{post.description}</p>
            <div><Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}><strong>Read guide →</strong></Link></div>
          </article>
        ))}
      </div>
    </section>
  );
}
