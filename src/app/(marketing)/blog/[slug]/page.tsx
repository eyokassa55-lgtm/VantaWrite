import Link from "next/link";
import { notFound } from "next/navigation";
import { WritingPage } from "@/components/landing/writing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { articles } from "@/lib/articles";
import { getAbsoluteUrl, getAppUrl } from "@/lib/app-url";
import { APP_NAME } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

async function getPost({ params }: Props) {
  const { slug } = await params;
  const post = articles.find(item => item.slug === slug);
  if (!post) notFound();
  return { ...post, path: `/blog/${slug}` };
}

export async function generateMetadata(props: Props) {
  const post = await getPost(props);
  const meta = pageMetadata(post.path, post.title, post.description);
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" as const, publishedTime: post.published } };
}

export default async function Article(props: Props) {
  const post = await getPost(props);
  const url = getAbsoluteUrl(post.path);
  const author = { "@type": "Organization", "@id": getAppUrl() + "/#organization", name: APP_NAME, url: getAppUrl() };
  return (
    <WritingPage page={post} article>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", "@id": url + "#article",
        mainEntityOfPage: { "@id": url + "#webpage" }, url,
        headline: post.title, description: post.description,
        datePublished: post.published, author, publisher: { "@id": author["@id"] },
        image: getAbsoluteUrl("/opengraph-image"),
      }} />
      <time dateTime={post.published} className="text-sm">Published {post.published} by {APP_NAME}</time>
      {post.sections.map(([heading, body]) => (
        <section key={heading}><h2>{heading}</h2><p className="mt-3">{body}</p></section>
      ))}
      <p><Link href="/blog">More writing guides</Link> · <Link href="/responsible-use">Responsible use</Link></p>
    </WritingPage>
  );
}
