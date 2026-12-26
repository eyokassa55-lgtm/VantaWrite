import { Binoculars, Zap, Shield } from "lucide-react";
import { AnnouncementBar } from "@/components/landing/announcement-bar";
import { AudienceSection } from "@/components/landing/audience-section";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { HumanizerSection } from "@/components/landing/humanizer-section";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Navbar } from "@/components/landing/navbar";
import { PricingSection } from "@/components/landing/pricing-section";
import { JsonLd } from "@/components/seo/json-ld";
import { buildHomeJsonLd, PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  PAGE_SEO.home.path,
  PAGE_SEO.home.title,
  PAGE_SEO.home.description,
  { absoluteTitle: true },
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />

      <AnnouncementBar />
      <Navbar />
      <main className="min-w-0">
        <HeroSection />
        <HumanizerSection />
        <AudienceSection />
        <section id="how-it-works" className="guide">
          <span className="kicker">How it works</span>
          <h2>
            Slash the filler. <em>Keep your voice.</em>
          </h2>
          <p>Try these three steps in the <a className="underline" href="/editor">AI text editor</a> or learn more <a className="underline" href="/about">about VantaWrite</a>.</p>
          <div>
            {[
              [
                "Add your draft",
                "Drop in a text file, paste a draft, or start typing. Check the word count and reading time as you go.",
              ],
              [
                "Choose a style",
                "Select your language and writing style, then click Humanize.",
              ],
              [
                "Review the rewrite",
                "Select Changes to see what got cut and what replaced it. Edit the result, then copy or download it.",
              ],
            ].map(([title, body], index) => (
              <article key={title}>
                <span>
                  {
                    [
                      <Binoculars key="1" />,
                      <Zap key="2" />,
                      <Shield key="3" />,
                    ][index]
                  }
                </span>
                <b>0{index + 1}</b>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <HowItWorksSection />

        <PricingSection />
        <FaqSection />
        <section className="closing">
          <div>
            <span>VANTAWRITE · AUTHENTIC HUMAN WRITING</span>
            <h2>
              Stop sounding
              <br />
              like <em>everyone else.</em>
            </h2>
            <a href="#humanizer">Rewrite my draft →</a>
            <a href="/pricing">See pricing</a>
            <p>✓ No credit card　 ✓ Cancel anytime　 ✓ Free credits included</p>
          </div>
        </section>
      </main>
      <LandingFooter />
    </>
  );
}
