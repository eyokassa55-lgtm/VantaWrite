import { useMemo } from "react";

type Change = { kind: "same" | "removed" | "added"; text: string };

function compare(before: string, after: string) {
  // Avoid tokenizing unbounded pasted documents on the main thread.
  if (before.length + after.length > 120_000) {
    const changes: Change[] =
      before === after
        ? [{ kind: "same", text: after }]
        : [
            { kind: "removed", text: before },
            { kind: "added", text: after },
          ];
    return { changes, grouped: true };
  }
  const segments = new Intl.Segmenter(undefined, { granularity: "word" });
  const words = (value: string) =>
    Array.from(segments.segment(value), (part) => part.segment).filter(
      (token) => token.trim(),
    );
  const a = words(before),
    b = words(after);
  let start = 0,
    endA = a.length,
    endB = b.length;
  while (start < endA && a[start] === b[start]) start++;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const changes: Change[] = [];
  const push = (kind: Change["kind"], text: string) => {
    if (!text) return;
    const last = changes.at(-1);
    if (last && last.kind === kind) last.text += text;
    else changes.push({ kind, text });
  };
  // Keep the original whitespace attached to each word for readable punctuation.
  const chunks = (value: string, tokens: string[]) => {
    let pos = 0;
    return tokens.map((word) => {
      const next = value.indexOf(word, pos) + word.length;
      const text = value.slice(pos, next);
      pos = next;
      return text;
    });
  };
  const original = chunks(before, a),
    rewritten = chunks(after, b);
  push("same", rewritten.slice(0, start).join(""));
  const rows = endA - start,
    cols = endB - start;
  // Limit memory for very large pastes. Still show the changed passage.
  const grouped = rows * cols > 12_000_000;
  if (grouped || !rows || !cols) {
    push("removed", original.slice(start, endA).join(""));
    push("added", rewritten.slice(start, endB).join(""));
  } else {
    // Longest common subsequence aligns repeated words and contiguous edits.
    const width = cols + 1;
    const lengths = new Uint16Array((rows + 1) * width);
    for (let i = rows - 1; i >= 0; i--) {
      for (let j = cols - 1; j >= 0; j--) {
        const k = i * width + j;
        lengths[k] =
          a[start + i] === b[start + j]
            ? 1 + lengths[k + width + 1]
            : Math.max(lengths[k + width], lengths[k + 1]);
      }
    }
    let i = 0,
      j = 0;
    while (i < rows || j < cols) {
      const k = i * width + j;
      if (i < rows && j < cols && a[start + i] === b[start + j]) {
        push("same", rewritten[start + j++]);
        i++;
      } else if (
        j === cols ||
        (i < rows && lengths[k + width] >= lengths[k + 1])
      ) {
        push("removed", original[start + i++]);
      } else push("added", rewritten[start + j++]);
    }
  }
  push("same", rewritten.slice(endB).join(""));
  return { changes, grouped };
}

export function RewriteChanges({
  input,
  output,
}: {
  input: string;
  output: string;
}) {
  const { changes, grouped } = useMemo(
    () => compare(input, output),
    [input, output],
  );
  return (
    <div
      className="change-view"
      tabIndex={0}
      role="region"
      aria-label="Changes from current draft"
    >
      <p>
        {changes.every((c) => c.kind === "same") ? (
          "No wording changes"
        ) : (
          <>
            <del>Removed</del> <ins>Added</ins>
            {grouped && " · Grouped for long drafts"}
          </>
        )}
      </p>
      {changes.map(({ kind, text }, key) =>
        kind === "same" ? (
          text
        ) : kind === "removed" ? (
          <del key={key}>{text}</del>
        ) : (
          <ins key={key}>{text}</ins>
        ),
      )}
    </div>
  );
}
