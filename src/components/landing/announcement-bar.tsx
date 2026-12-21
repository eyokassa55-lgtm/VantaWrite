"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  getPromoOfferEndDate,
  getPromoTimeLeft,
  padCountdownUnit,
} from "@/lib/promo-offer";

export function ClockDigits() {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  useEffect(() => {
    const end = getPromoOfferEndDate();
    const tick = () => setTime(getPromoTimeLeft(end));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="digits">
      {Object.entries(time).map(([label, value]) => (
        <span key={label}>
          {padCountdownUnit(value)}
          <small>{label[0]}</small>
          <b>{label}</b>
        </span>
      ))}
    </span>
  );
}
export function AnnouncementBar() {
  return (
    <div className="ribbon">
      <i className="holly" aria-hidden />
      <strong>50% OFF</strong>
      <span>Holiday gift on yearly plans</span>
      <b>Ends in</b>
      <ClockDigits />
      <Link href="/pricing#annual" aria-label="Claim offer">
        <span>Claim offer</span>
        <ArrowRight size={14} />
      </Link>
      <i className="holly" aria-hidden />
    </div>
  );
}
