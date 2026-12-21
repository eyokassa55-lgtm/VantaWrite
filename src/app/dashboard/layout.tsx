import { Navbar } from "@/components/landing/navbar";
import type { Metadata } from "next";
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-mint">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">{children}</main>
    </div>
  );
}
