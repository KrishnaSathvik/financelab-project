import Link from "next/link";
import { GuidePreview } from "@/components/brand/guide-preview";
import type { GuideDefinition } from "@/lib/guides/catalog";
export function guideCategory(g: GuideDefinition) { return g.category; }
export function guideReadingTime(g: GuideDefinition) { return g.readingTime; }

export function GuideCard({ guide: g }: { guide: GuideDefinition }) {
  return (
    <Link href={g.href} className="group grid min-w-0 content-start gap-6 rounded-2xl border border-border bg-card p-5 transition hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
      <div>
        <p className="text-xs font-medium text-muted">{`${guideCategory(g)} · ${guideReadingTime(g)} min read`}</p>
        <h3 className="mt-3 text-xl font-semibold leading-7 tracking-tight">{g.title}</h3>
        <p className="mt-4 text-sm leading-6 text-muted">{g.summary}</p>
        <span className="mt-5 inline-block text-sm font-semibold text-foreground group-hover:underline">Read guide →</span>
      </div>
      <GuidePreview slug={g.slug} compact />
    </Link>
  );
}
