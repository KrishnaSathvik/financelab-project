import { getCalculator, calculatorSlugs } from "@/lib/calculators/catalog";
import { ogSize, renderCalculatorOgImage } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return calculatorSlugs.map((slug) => ({ slug }));
}

export function generateImageMetadata({ params }: { params: { slug: string } }) {
  const calculator = getCalculator(params.slug);
  return [
    {
      id: "card",
      size: ogSize,
      contentType: "image/png",
      alt: calculator ? `${calculator.name} by ${SITE_NAME}: ${calculator.ogDescription}` : `${SITE_NAME} calculator`,
    },
  ];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  return renderCalculatorOgImage(
    slug,
    calculator?.name ?? SITE_NAME,
    calculator?.ogDescription ?? "Free, private personal finance calculators.",
  );
}
