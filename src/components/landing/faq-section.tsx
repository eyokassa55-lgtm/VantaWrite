"use client";

import Link from "next/link";
import { useState } from "react";

import { FaqAccordionItem } from "@/components/landing/faq-accordion-item";
import { FAQ_LANDING_ITEMS } from "@/lib/landing-data";
import { ROUTES } from "@/lib/constants";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="chapter">
      <div className="questions">
        <div>
          <span className="kicker">FAQ</span>
          <h2>
            Frequently
            <br />
            asked <em>questions</em>
          </h2>
          <aside>
            <strong>Still have questions?</strong>
            <p>Browse the full FAQ or get in touch with our team.</p>
            <Link href={ROUTES.faq}>All FAQs →</Link>
            <Link href={ROUTES.contact}>Contact us →</Link>
          </aside>
        </div>
        <div>
          {FAQ_LANDING_ITEMS.map((item, index) => (
            <FaqAccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
