import { TonePreview } from "./tone-preview";
import { ArrowRight, Globe, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { DETECTOR_MARKS } from "@/lib/detector-marks";
const tools = [0, 2, 3, 7, 1, 10, 8, 5].map((i) => DETECTOR_MARKS[i]);
export function HeroSection() {
  return (
    <section className="writing-hero">
      <div className="spread">
        <div className="lead">
          <div className="labels">
            <span className="kicker">AI Text Humanizer</span>
            <span>
              <Globe size={14} />
              Free plan
            </span>
          </div>
          <h1>
            Humanize AI text{" "}
            <em>
              without losing{" "}
              <br />
              <span>
                your voice.
                <svg
                  viewBox="0 0 440 12"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M3 9 Q99 0 229 5 T438 2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </em>
          </h1>
          <p>
            VantaWrite turns AI drafts into natural writing. Choose a tone, compare edits side by side, and keep the changes that sound like you.
          </p>
          <div className="hero-links">
            <Link className="primary-action" href="#humanizer">
              Humanize my text <ArrowRight size={16} />
            </Link>
            <Link prefetch={false} href="/pricing">
              <span>See pricing</span>
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="detector-label">
            Industry standard AI detection tools
          </div>
          <div className="ticker">
            <div>
              {[...tools, ...tools].map(({ src, name }, i) => (
                <span key={i} aria-hidden={i >= tools.length}>
                  <Image width={22} height={22} src={src} alt="" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <TonePreview />
      </div>
    </section>
  );
}
