import Link from "next/link";
import { calculatorIcons } from "@/components/brand/calculator-icons";
import { calculatorTints } from "@/components/brand/icon-tints";
import type { CalculatorDefinition } from "@/lib/calculators/catalog";

export function CalculatorCard({ calculator }: { calculator: CalculatorDefinition }) {
  const Icon = calculatorIcons[calculator.slug];
  return (
    <Link
      href={calculator.href}
      className="group flex h-full min-w-0 flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-foreground/25"
    >
      <span className={`icon-chip ${calculatorTints[calculator.slug]}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="mt-5 block text-xl font-semibold text-foreground">{calculator.shortName}</span>
      <span className="mt-1 block flex-1 text-sm leading-6 text-muted">{calculator.description}</span>
      <span className="mt-6 text-[15px] font-semibold text-foreground group-hover:underline">
        Open calculator <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
