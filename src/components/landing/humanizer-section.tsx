import { HumanizerWorkspace } from "@/components/humanizer/humanizer-workspace";
import { TRUSTED_WRITERS_COUNT } from "@/lib/landing-data";
import { DETECTOR_MARKS } from "@/lib/detector-marks";
import Image from "next/image";
export function HumanizerSection() {
  return (
    <>
      <section id="humanizer" aria-label="Text editor" className="studio">
        <HumanizerWorkspace />
      </section>
      <section className="trust">
        <div className="rule">✦</div>
        <h3>
          Trusted by <b>{TRUSTED_WRITERS_COUNT}+</b> writers and businesses
          worldwide
        </h3>
        <div>
          {DETECTOR_MARKS.map((m) => (
            <span key={m.name}>
              <Image unoptimized width={24} height={24} alt="" src={m.src} />
              {m.name}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
