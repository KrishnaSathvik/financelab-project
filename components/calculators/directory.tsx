import { PageHero } from "@/components/layout/page-hero";
import { CalculatorIllustration } from "@/components/brand/calculator-illustration";
import { CalculatorCard } from "@/components/brand/calculator-card";
import { calculatorCategories, calculators } from "@/lib/calculators/catalog";

export function CalculatorDirectory() {
  return (
    <div className="site-container pb-16">
      <PageHero
        eyebrow="Ten free calculators"
        title="Tools for everyday money decisions."
        description="Clear inputs, visual answers, and the numbers behind every estimate."
        illustration={<CalculatorIllustration />}
      />
      <div className="mt-6 space-y-14">
        {calculatorCategories.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-24" aria-labelledby={`${category.id}-title`}>
            <h2 id={`${category.id}-title`} className="section-title">{category.title}</h2>
            <p className="mt-2 text-muted">{category.description}</p>
            <div className="tools-grid tools-grid-2">
              {category.slugs.map((slug) => (
                <CalculatorCard key={slug} calculator={calculators[slug]} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
