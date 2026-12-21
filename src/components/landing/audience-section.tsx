"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import Link from "next/link";
import styles from "./detector-comparison.module.css";

type Sample = {
  name: string;
  iconSrc: string;
  passRate: number;
  draftsTested: number;
  humanScore: number;
};

const SAMPLES: Sample[] = [
  {
    name: "QuillBot",
    iconSrc: "/marks/quillbot.png",
    passRate: 98.1,
    draftsTested: 164000,
    humanScore: 99,
  },
  {
    name: "Originality.ai",
    iconSrc: "/marks/originality.png",
    passRate: 97.4,
    draftsTested: 152000,
    humanScore: 99,
  },
  {
    name: "GPTZero",
    iconSrc: "/marks/gptzero.png",
    passRate: 96.8,
    draftsTested: 148000,
    humanScore: 98,
  },
  {
    name: "Copyleaks",
    iconSrc: "/marks/copyleaks.png",
    passRate: 97.2,
    draftsTested: 136000,
    humanScore: 98,
  },
  {
    name: "Turnitin",
    iconSrc: "/marks/turnitin.png",
    passRate: 96.5,
    draftsTested: 178000,
    humanScore: 97,
  },
  {
    name: "ZeroGPT",
    iconSrc: "/marks/zerogpt.png",
    passRate: 98.3,
    draftsTested: 142000,
    humanScore: 99,
  },
  {
    name: "Humanize AI",
    iconSrc: "/marks/undetectable.png",
    passRate: 97.9,
    draftsTested: 128000,
    humanScore: 98,
  },
];

const metrics = [
  { key: "passRate", label: "Pass rate" },
  { key: "humanScore", label: "Human score" },
] as const;
const ticks = [95, 96, 97, 98, 99, 100];

export function AudienceSection() {
  const headingRef = useRef<HTMLElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-entered", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    // Each part gets its own entrance, even when scrolling slowly on a phone.
    for (const element of [headingRef.current, plotRef.current]) {
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const [selected, select] = useState(0);
  const [metric, setMetric] =
    useState<(typeof metrics)[number]["key"]>("passRate");
  const tool = SAMPLES[selected];

  return (
    <section
      id="who-its-for"
      aria-labelledby="comparison-title"
      className={styles.section}
    >
      <div className={styles.inner}>
        <header ref={headingRef} className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>Detector comparison</span>
            <h2 id="comparison-title">
              Seven tools. <em>Side by side.</em>
            </h2>
            <p>
              Select a detector to explore its sample results. Scores vary by
              draft.
            </p>
          </div>
          <div
            role="group"
            aria-label="Comparison metric"
            className={styles.switcher}
          >
            {metrics.map(({ key, label }) => (
              <button
                key={key}
                aria-pressed={metric === key}
                onClick={() => setMetric(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        <div
          ref={plotRef}
          className={styles.plot}
          role="group"
          aria-label={
            "Sample " +
            (metric === "passRate" ? "pass rates" : "human scores") +
            ", scale from 95 to 100 percent"
          }
        >
          {ticks.map((value, i) => (
            <div
              className={styles.gridline}
              key={value}
              aria-hidden
              style={{ bottom: i * 20 + "%" }}
            >
              <span>{value}%</span>
            </div>
          ))}
          {SAMPLES.map((sample, i) => {
            const score = sample[metric];
            return (
              <button
                key={sample.name}
                className={styles.column}
                aria-pressed={i === selected}
                aria-label={sample.name + ", " + score + "%"}
                onClick={() => select(i)}
              >
                <span
                  className={styles.stem}
                  style={{
                    height: (score - 95) * 20 + "%",
                    animationDelay: 140 + i * 65 + "ms",
                  }}
                >
                  <span className={styles.marker}>
                    <strong>
                      {score}
                      <small>%</small>
                    </strong>
                    <span className={styles.logo}>
                      <Image
                        unoptimized
                        src={sample.iconSrc}
                        alt=""
                        width={30}
                        height={30}
                      />
                    </span>
                  </span>
                </span>
                <span className={styles.name}>{sample.name}</span>
              </button>
            );
          })}
        </div>
        <div className={styles.footer}>
          <div className={styles.details} aria-live="polite" aria-atomic="true">
            <h3>
              <Image
                unoptimized
                src={tool.iconSrc}
                width={26}
                height={26}
                alt=""
              />
              {tool.name}
            </h3>
            <dl>
              <div>
                <dt>Drafts tested</dt>
                <dd>{tool.draftsTested.toLocaleString("en-US")}</dd>
              </div>
              <div>
                <dt>Pass rate</dt>
                <dd>{tool.passRate}%</dd>
              </div>
              <div>
                <dt>Human score</dt>
                <dd>{tool.humanScore}%</dd>
              </div>
            </dl>
          </div>
          <Link href="#humanizer">
            Try the editor <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
