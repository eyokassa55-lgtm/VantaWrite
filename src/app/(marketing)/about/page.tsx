import Link from "next/link";
import { WritingPage } from "@/components/landing/writing-page";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

const page = PAGE_SEO.about;
export const metadata = pageMetadata(page.path, page.title, page.description);

export default function About() {
  return (
    <WritingPage page={{...page, title: "About VantaWrite"}}>
      <p>VantaWrite (also written as Vanta Write) is an AI text humanizer and draft editor. It helps you turn a wordy email, a rough report or an AI-generated outline into something you would actually say.</p>
      <p>The official site is <Link href="/">www.vantawrite.com</Link>. You can <Link href="/#humanizer">open the VantaWrite editor</Link> directly on the homepage.</p>
      <h2>What happens to a draft?</h2>
      <p>Paste a paragraph or open a text file, choose a language and select a writing style. The editor shows the rewrite alongside your original. Open Changes to see which words moved, then edit the result before copying or downloading it.</p>
      <p>For example, “We would like to request that you confirm your attendance” can become “Please let us know if you can come.” In a formal invitation, you might keep “Please confirm your attendance.” The choice depends on the reader.</p>
      <h2>What stays in your hands?</h2>
      <p>Check the facts, keep your sources and follow any disclosure rules that apply to your work. A natural text rewriter can change a claim by dropping a single word like “may.” Our <Link href="/responsible-use">responsible use policy</Link> and <Link href="/blog">editing guides</Link> explain how to review the result.</p>
      <h2>Getting started</h2>
      <p><Link href="/sign-up">Sign up</Link> for a free account or compare <Link href="/pricing">pricing</Link>. For questions about your drafts, account or billing, <Link href="/contact">contact us</Link>.</p>
    </WritingPage>
  );
}
