"use client";

import { useRef, useState } from "react";

import { isClerkEnabled } from "@/lib/auth-config";
import {
  DEFAULT_HUMANIZE_DETECTOR,
  type HumanizeDetectorId,
} from "@/lib/humanize-detectors";
import { cn } from "@/lib/utils";
import { DetectorModeTour } from "./detector-mode-tour";

const DETECTOR_TARGETS = [
  {
    id: "academic-turnitin",
    label: "Academic (Turnitin)",
    shortLabel: "Turnitin",
    hint: "Rewrite in the academic gold-standard style for Turnitin",
  },
  {
    id: "gptzero",
    label: "GPTZero",
    shortLabel: "GPTZero",
    hint: "Rewrite in the gold-standard style for GPTZero",
  },
  {
    id: "zerogpt",
    label: "ZeroGPT",
    shortLabel: "ZeroGPT",
    hint: "Rewrite in the academic gold-standard style for ZeroGPT",
  },
] as const satisfies ReadonlyArray<{
  id: HumanizeDetectorId;
  label: string;
  shortLabel: string;
  hint: string;
}>;

type HumanizerDetectorTargetsProps = {
  value?: HumanizeDetectorId;
  onChange: (id: HumanizeDetectorId) => void;
};

export function HumanizerDetectorTargets({
  value = DEFAULT_HUMANIZE_DETECTOR,
  onChange,
}: HumanizerDetectorTargetsProps) {
  const chipRefs = useRef<
    Partial<Record<HumanizeDetectorId, HTMLButtonElement | null>>
  >({});
  const [tourDetector, setTourDetector] = useState<HumanizeDetectorId | null>(
    null,
  );

  return (
    <>
      <div className="targets" role="radiogroup" aria-label="Best for detector">
        {DETECTOR_TARGETS.map((target) => {
          const isSelected = value === target.id;
          const isTouring = tourDetector === target.id;
          return (
            <button
              key={target.id}
              ref={(node) => {
                chipRefs.current[target.id] = node;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Best for ${target.label}`}
              title={target.hint}
              onClick={() => onChange(target.id)}
              className={cn(isTouring && "ring-2 ring-primary")}
            >
              {target.shortLabel}
            </button>
          );
        })}
      </div>
      {isClerkEnabled ? (
        <DetectorModeTour
          chipRefs={chipRefs}
          onSelect={onChange}
          onActiveDetectorChange={setTourDetector}
        />
      ) : null}
    </>
  );
}
