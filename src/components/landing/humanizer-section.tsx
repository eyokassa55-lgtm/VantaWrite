import { DeferredEditor } from "./deferred-editor";
import { DETECTOR_MARKS } from "@/lib/detector-marks";
import Image from "next/image";
export function HumanizerSection() {
  return (
    <>
      <DeferredEditor />
      <section className="trust">
        <div className="rule">✦</div>
        <h3>
          AI detection tools can disagree. <b>Review the writing yourself.</b>
        </h3>
        <div>
          {DETECTOR_MARKS.map((m) => (
            <span key={m.name}>
              <Image width={24} height={24} alt="" src={m.src} />
              {m.name}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
