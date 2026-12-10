import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Eye, LockKeyhole } from "lucide-react";
import { TrustPage, TrustSection } from "@/components/layout/trust-page";
import { ClearSavedData } from "@/components/privacy/clear-saved-data";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `About, Privacy & Disclaimer | ${SITE_NAME}` },
  description: `${SITE_NAME} makes free, private financial calculators and guides. Your numbers stay in your browser, and results are educational estimates, not financial advice.`,
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Eye,
    title: "See what drives the number",
    body: "Change a rate, a date or an amount and watch the result move.",
  },
  {
    icon: BookOpen,
    title: "Open math",
    body: "Every calculator shows its formula, its assumptions and its sources.",
  },
  {
    icon: LockKeyhole,
    title: "Private by default",
    body: "The math runs in your browser. No account, and nothing you type is uploaded.",
  },
] as const;

const notAdvice = ["Personal financial advice", "Investment advice", "Tax advice", "Legal or accounting advice"] as const;

export default function AboutPage() {
  return (
    <TrustPage
      eyebrow="About"
      title="Clear numbers for everyday money decisions."
      description={`${SITE_NAME} is a set of free calculators and plain-language guides. Start with your own numbers and see what changes the result.`}
      actions={
        <>
          <Link href="/calculators" className="text-[17px] font-semibold text-foreground">
            Explore calculators →
          </Link>
          <Link href="/how-it-works" className="text-[17px] font-medium text-muted">
            How it works →
          </Link>
        </>
      }
    >
      <TrustSection title={`What ${SITE_NAME} is`}>
        <div className="principle-grid">
          {principles.map((item) => (
            <article key={item.title} className="principle-card">
              <item.icon className="h-5 w-5" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </TrustSection>

      <TrustSection id="privacy" title="Privacy" description="Your calculator numbers stay on your device.">
        <div className="privacy-split">
          <div className="privacy-panel">
            <h3>Stays on your device</h3>
            <p>Calculations run in your browser. The numbers you type are never sent to a {SITE_NAME} server.</p>
            <p>If you press Save on Budget, Net Worth or Debt Snowball, that record is kept in this browser only.</p>
          </div>
          <div className="privacy-panel">
            <h3>Only if you choose</h3>
            <p>Share links hold no numbers unless you pick <strong className="font-semibold text-foreground">Include my current inputs</strong>. Then your inputs are added to the link, and anyone with it can read them.</p>
          </div>
        </div>
        <div className="privacy-panel mt-4">
          <h3>Analytics and cookies</h3>
          <p>
            We use Google Analytics 4 to count page views and see which pages are used. It never receives your calculator numbers.
            Visitors in the EEA, UK and Switzerland, and browsers that send a Global Privacy Control signal, are measured without analytics cookies.
            Google signals and ad personalization are off, and we set no advertising cookies. Our host keeps the standard technical logs needed to run the site.
          </p>
        </div>
        <div className="mt-6">
          <ClearSavedData />
        </div>
      </TrustSection>

      <TrustSection id="disclaimer" title="Not financial advice" description="Results are estimates based on what you enter and the assumptions shown. Real outcomes can differ.">
        <p className="trust-prose">{SITE_NAME} is educational software. It does not give:</p>
        <ul className="limit-list">
          {notAdvice.map((item) => (
            <li key={item}><span aria-hidden="true">•</span>{item}</li>
          ))}
        </ul>
        <p className="trust-prose">Taxes, rates, laws and markets change. Check important numbers yourself, and talk to a qualified professional before a big decision.</p>
      </TrustSection>
    </TrustPage>
  );
}
