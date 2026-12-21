import { ArrowRight } from "lucide-react";
import Link from "next/link";
export function AnnouncementBar() {
  return (
    <div className="ribbon">
      <i className="holly" aria-hidden />
      <strong>50% OFF</strong>
      <span>Holiday gift on yearly plans</span>

      <Link href="/pricing#annual" aria-label="Claim offer">
        <span>Claim offer</span>
        <ArrowRight size={14} />
      </Link>
      <i className="holly" aria-hidden />
    </div>
  );
}
