import { getGuide, guideList } from "@/lib/guides/catalog";
import { ogSize, renderOgImage } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return guideList.map((guide) => ({ slug: guide.slug }));
}

export function generateImageMetadata({ params }: { params: { slug: string } }) {
  const guide = getGuide(params.slug);
  return [
    {
      id: "card",
      size: ogSize,
      contentType: "image/png",
      alt: guide ? `${guide.ogHeadline} — ${SITE_NAME} guide` : `${SITE_NAME} guide`,
    },
  ];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  return renderOgImage(
    guide?.ogHeadline ?? "MoneyBasis guides",
    guide?.ogSubheadline ?? "Understand the numbers behind a decision.",
  );
}
