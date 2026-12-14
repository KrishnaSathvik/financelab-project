"use client";

import { calculatorIcons } from "@/components/brand/calculator-icons";
import { calculatorTints } from "@/components/brand/icon-tints";
import type { CalculatorSlug } from "@/lib/calculators/catalog";
import { formatMoney } from "@/lib/format";
import { useFieldErrors } from "@/components/calculator/field-errors";

export type ResultStat = {
  label: string;
  value: string;
  note?: string;
  tone?: "default" | "positive" | "negative" | "primary";
};

function toneClass(tone?: ResultStat["tone"]) {
  switch (tone) {
    case "positive":
      return "text-positive";
    case "negative":
      return "text-negative";
    case "primary":
      return "text-primary";
    case "default":
    case undefined:
      return "text-foreground";
    default: {
      const exhaustive: never = tone;
      return exhaustive;
    }
  }
}

export function HeroResult({
  label,
  value,
  unit,
  note,
  tone = "primary",
  stats,
}: {
  label: string;
  value: string;
  unit?: string;
  note?: string;
  tone?: ResultStat["tone"];
  stats?: ResultStat[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow)] sm:p-8">
      <div aria-live="polite" aria-atomic="true">
      <p className="text-sm font-medium text-foreground">{label}</p>
      <p
        className={`mt-2 break-words tabular-nums text-[clamp(1.75rem,7vw,3rem)] font-semibold tracking-[-0.04em] ${toneClass(tone)}`}
      >
        {value}
        {unit ? (
          <span className="ml-1.5 text-lg font-medium text-muted">{unit}</span>
        ) : null}
      </p>
      </div>
      {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
      {stats?.length ? (
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3 border-t border-border pt-5">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="text-xs text-muted">{item.label}</p>
              <p
                className={`mt-1 text-sm font-semibold sm:text-base ${toneClass(item.tone)}`}
              >
                {item.value}
              </p>
              {item.note ? (
                <p className="mt-1 text-xs leading-5 text-muted">{item.note}</p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function EmptyResults({
  slug = "compound-interest",
}: {
  labels?: string[];
  slug?: CalculatorSlug;
}) {
  const Icon = calculatorIcons[slug];
  const errors = useFieldErrors();
  return (
    <div className="empty-results rounded-2xl border border-border bg-card p-6 sm:p-8" role="status">
      <span className={`icon-chip ${calculatorTints[slug]}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
      <p className="mt-5 text-xl font-semibold">Check your inputs</p>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
        {errors.length
          ? "Fix the fields below and your estimate will update automatically."
          : "One or more fields need a valid value. Your estimate will update once they’re fixed."}
      </p>
      {errors.length ? (
        <ul role="alert" className="mt-4 space-y-1.5 text-sm text-negative">
          {errors.map((error) => (
            <li key={`${error.field}-${error.message}`}>
              <span className="font-medium">{error.label ?? "An input"}:</span> {error.message}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function money(value: number) {
  return formatMoney(value);
}
