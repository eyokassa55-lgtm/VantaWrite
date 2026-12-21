"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Workspace = lazy(async () => ({
  default: (await import("@/components/humanizer/humanizer-workspace")).HumanizerWorkspace,
}));

export function DeferredEditor() {
  const target = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const section = target.current;
    if (!section || location.hash === "#humanizer" || !window.IntersectionObserver) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        setReady(true);
      }
    }, { rootMargin: "80px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const placeholder = (
    <div className="workbench editor-placeholder" role="status">
      <h2 className="text-xl font-semibold">AI text humanizer</h2>
      <p className="mt-3 text-muted">Paste a draft, choose a writing style and compare the rewritten text with your original.</p>
      <noscript>Enable JavaScript to use the editor.</noscript>
    </div>
  );
  return (
    <section ref={target} id="humanizer" aria-label="Text editor" className="studio">
      <Suspense fallback={placeholder}>{ready ? <Workspace /> : placeholder}</Suspense>
    </section>
  );
}
