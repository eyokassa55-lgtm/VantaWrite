"use client";

import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ROUTES } from "@/lib/constants";

const STORAGE_KEY = "vantawrite-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(STORAGE_KEY);
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        choice: "necessary",
        savedAt: new Date().toISOString(),
      }),
    );
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <aside
      className="flex items-center justify-center gap-3 px-5 py-4 text-xs text-muted bg-mint"
      aria-label="Necessary cookies"
    >
      <Cookie size={17} />{" "}
      <p>
        VantaWriter and Clerk use cookies for site features and sign-in. Polar
        uses cookies at checkout.{" "}
        <Link className="underline" href={ROUTES.privacy}>
          Privacy policy
        </Link>
      </p>
      <button
        className="p-2"
        onClick={dismiss}
        aria-label="Close cookie notice"
      >
        <X size={16} />
      </button>
    </aside>
  );
}
