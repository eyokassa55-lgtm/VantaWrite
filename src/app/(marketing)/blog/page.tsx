import Link from "next/link";
import { WritingPage } from "@/components/landing/writing-page";
import { articles } from "@/lib/articles";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

const page = PAGE_SEO.blog;
export const metadata = pageMetadata(page.path, page.title, page.description);

export default function Blog() {
  return (
    <WritingPage page={{...page, title: "VantaWriter writing blog"}}>
      <p>Try these editing techniques on your next draft. Each guide starts with a sentence you might encounter at work and explains the choices behind a rewrite.</p>
      {articles.map(post => (
        <section key={post.slug}>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p className="mt-3">{post.description}</p>
        </section>
      ))}
    </WritingPage>
  );
}
