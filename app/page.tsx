import { PageHero } from "@/components/layout/page-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorCard } from "@/components/brand/calculator-card";
import { HeroIllustration } from "@/components/brand/hero-illustration";
import { JsonLd } from "@/components/seo/json-ld";
import { calculatorCategories, calculators } from "@/lib/calculators/catalog";
import { webApplicationJsonLd } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { LearningCard } from "@/components/brand/learning-card";
import { guideList } from "@/lib/guides/catalog";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

const featuredGuides = ["mortgage-amortization", "gross-vs-net-pay", "compound-interest"];

export default function HomePage() {
  return (
    <div className="site-container pb-16">
      <JsonLd data={webApplicationJsonLd()} />
      <PageHero
        eyebrow="Free financial calculators"
        title="Understand the numbers behind your money."
        description="Tools for mortgages, investing, retirement, budgeting, debt and savings—with clear calculations and visual explanations."
        illustration={<HeroIllustration />}
      >
        <Link href="#tools" className="text-[17px] font-semibold text-foreground">
          See all tools <span aria-hidden="true">→</span>
        </Link>
        <Link href="/how-it-works" className="text-[17px] font-medium text-muted">
          How it works <span aria-hidden="true">→</span>
        </Link>
      </PageHero>
      <ul className="trust-grid">
        <li>Free to use</li>
        <li>No account required</li>
        <li>Calculations stay in your browser</li>
        <li>Formulas you can inspect</li>
      </ul>
      <section id="tools" className="home-section scroll-mt-24" aria-labelledby="tools-title">
        <h2 id="tools-title" className="section-title">All 10 calculators</h2>
        <div className="tools-grid tools-grid-home">
          {calculatorCategories.flatMap((category) => category.slugs).map((slug) => (
            <CalculatorCard key={slug} calculator={calculators[slug]} />
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="learn-title">
        <h2 id="learn-title" className="section-title">Learn the numbers</h2>
        <div className="learning-grid mt-7">
          {featuredGuides
            .map((slug) => guideList.find((guide) => guide.slug === slug))
            .filter((guide) => guide !== undefined)
            .map((guide) => (
              <LearningCard key={guide.slug} guide={guide} />
            ))}
        </div>
        <Link href="/guides" className="mt-7 inline-block font-semibold text-foreground">
          View all guides <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
