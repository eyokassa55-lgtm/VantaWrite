"use client";

import {
  ArrowDown,
  BriefcaseBusiness,
  Coffee,
  Feather,
  Pause,
  Play,
  Smile,
} from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./tone-preview.module.css";

const tones = [
  {
    name: "Friendly",
    icon: Smile,
    phrase: "Could you send me your project update",
  },
  {
    name: "Professional",
    icon: BriefcaseBusiness,
    phrase: "Please submit your project update",
  },
  {
    name: "Casual",
    icon: Coffee,
    phrase: "Hey, can you get me your project update",
  },
];

export function TonePreview() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const tone = tones[index];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % tones.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section
      aria-label="Writing tone preview"
      className={styles.preview}
      data-tone={tone.name}
    >
      <header>
        <Feather size={19} />
        One draft, three tones
        <button
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause tone preview" : "Play tone preview"}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </header>
      <div className={styles.sheet}>
        <div className={styles.label}>Original AI draft</div>
        <p className={styles.original}>
          Please ensure that your project update is submitted{" "}
          <mark>by 3 PM today</mark>.
        </p>
        <div className={styles.transition} key={tone.name + "-transition"}>
          <ArrowDown size={16} aria-hidden /> Same request, same deadline
        </div>
        <div className={styles.label}>Humanized · {tone.name} tone</div>
        <p className={styles.rewrite} key={tone.name}>
          {tone.phrase.split(" ").map((word, i) => (
            <span key={i} style={{ animationDelay: i * 55 + "ms" }}>
              {word}{" "}
            </span>
          ))}
          <em>by 3 PM today{tone.name === "Professional" ? "." : "?"}</em>
        </p>
      </div>
      <div
        className={styles.choices}
        role="group"
        aria-label="Choose an example tone"
      >
        {tones.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => {
              setPlaying(false);
              setIndex(i);
            }}
          >
            <Icon size={16} />
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
