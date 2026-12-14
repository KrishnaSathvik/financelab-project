"use client";

import { useEffect, useState } from "react";
import { LockKeyhole, SlidersHorizontal } from "lucide-react";
import { FieldErrorsContext } from "@/components/calculator/field-errors";
import { CALCULATOR_RESET_EVENT } from "@/components/calculator/share-bar";
import type { FieldError } from "@/lib/validation/index";

export function CalculatorActions({
  onReset,
  onCalculate,
  confirmReset = false,
}: {
  onReset: () => void;
  onCalculate?: () => void;
  confirmReset?: boolean;
}) {
  return (
    <div className="space-y-3 pt-3">
      {onCalculate ? (
        <button
          type="button"
          onClick={onCalculate}
          className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-inverse hover:bg-primary-hover see-results-button"
        >
          See results
        </button>
      ) : null}
      <button
        type="button"
        onClick={() => {
          if (confirmReset && !window.confirm("Reset calculator to its default values?")) return;
          onReset();
          window.dispatchEvent(new Event(CALCULATOR_RESET_EVENT));
        }}
        className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-border bg-card text-sm font-medium text-foreground hover:bg-surface"
      >
        Reset to defaults
      </button>
    </div>
  );
}

const NO_ERRORS: FieldError[] = [];

export function CalculatorFrame({
  title,
  description,
  formTitle = "Your details",
  formNote,
  inputs,
  results,
  analysis,
  aside,
  share,
  validationError,
}: {
  validationError?: FieldError[] | null;
  title: string;
  description: string;
  formTitle?: string;
  formNote?: string;
  inputs: React.ReactNode;
  results: React.ReactNode;
  analysis?: React.ReactNode;
  aside?: React.ReactNode;
  share?: React.ReactNode;
  illustration?: React.ReactNode;
}) {
  const [restoreError, setRestoreError] = useState<string | null>(null);
  useEffect(() => {
    const onError = (event: Event) => setRestoreError((event as CustomEvent<string>).detail);
    window.addEventListener("moneybasis-input-error", onError);
    return () => window.removeEventListener("moneybasis-input-error", onError);
  }, []);
  return (
    <div>
      {restoreError ? <p role="alert" className="mb-4 text-sm text-negative">{restoreError}</p> : null}
      <header className="calculator-header rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4"><h1>{title}</h1>{share}</div>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          {description}
        </p>
        <div className="mt-5 flex flex-wrap gap-5 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <LockKeyhole size={15} aria-hidden="true" /> Runs in your browser
          </span>
        </div>
      </header>
      <FieldErrorsContext.Provider value={validationError ?? NO_ERRORS}>
      <div
        id="results"
        className="calculator-product"
        role="region"
        aria-label="Calculation results"
      >
        <div className="calculator-workspace">
        <section className="calculator-form">
          <h2 className="flex items-center gap-3 text-lg font-semibold"><SlidersHorizontal className="h-5 w-5 text-primary" aria-hidden="true" />{formTitle}</h2>
          {formNote ? (
            <p className="mt-2 text-sm leading-6 text-muted">{formNote}</p>
          ) : null}
          <div className="mt-6">{inputs}</div>
        </section>
        <section className="calculator-summary" tabIndex={-1} aria-label="Results summary">
          {results}
        </section>
        </div>
        {analysis ? <div className="calculator-analysis">{analysis}</div> : null}
      </div>
      </FieldErrorsContext.Provider>
      {aside ? <aside className="mt-6">{aside}</aside> : null}
    </div>
  );
}
