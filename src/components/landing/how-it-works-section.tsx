import { FIELD_NOTES_TESTIMONIALS as notes } from "@/lib/landing-data";
import Image from "next/image";
export function HowItWorksSection() {
  return (
    <section className="chapter" id="testimonials">
      <span className="kicker">Loved worldwide</span>
      <h2>
        Trusted by writers
        <br />
        &amp; students <em>globally</em>
      </h2>
      <div className="quotes">
        {notes.map((t) => (
          <article key={t.name}>
            <b aria-label="Five stars">★★★★★</b>
            <p>
              “{t.quoteBefore}
              {t.quoteHighlight}
              {t.quoteAfter}”
            </p>
            <div>
              <Image
                src={t.avatarSrc}
                width={40}
                height={40}
                alt=""
                className="rounded-full object-cover"
              />
              <span>
                <strong>{t.name}</strong>
                <br />
                {t.role}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
