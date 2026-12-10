import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Browse MoneyBasis calculators and guides instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn’t exist. Try one of the calculators or guides instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/calculators" className="inline-flex h-12 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-inverse">
          Browse calculators
        </Link>
        <Link href="/guides" className="inline-flex h-12 items-center rounded-xl border border-border px-5 text-sm font-semibold">
          Read guides
        </Link>
      </div>
    </div>
  );
}
