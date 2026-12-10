"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { debtChart } from "@/lib/chart-data/adapters";

import { Plus, X } from "lucide-react";
import { evaluateCalculation } from "@/lib/calculation-result";
import { addCalendarMonths } from "@/lib/calendar";
import { useMemo, useState } from "react";
import { DeviceSaveButton } from "@/components/calculator/device-save";
import {
  CalculatorActions,
  CalculatorFrame,
} from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, YearSelector, moneyCell } from "@/components/calculator/result-detail";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { formatMonthYear, useToday } from "@/lib/use-today";
import { NumberInput, NumberField } from "@/components/inputs/fields";
import { SegmentedControl } from "@/components/inputs/segmented";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { calculators } from "@/lib/calculators/catalog";
import {
  calculateDebtSnowball,
  defaultDebts,
  type DebtItem,
  type DebtMethod,
} from "@/lib/calculators/debt-snowball";
import { formatDurationLong, formatMoney } from "@/lib/format";
import { useDeviceRecord } from "@/lib/use-device-record";


type SavedDebts = {
  monthlyBudget: number;
  debts: DebtItem[];
  method: DebtMethod;
};

const debtFallback: SavedDebts = {
  monthlyBudget: 800,
  debts: defaultDebts,
  method: "snowball",
};

const emptyDraft = { name: "", balance: Number.NaN, rate: Number.NaN, minimumPayment: Number.NaN };

export function DebtSnowballCalculator() {
  const { calculate } = useCalculatorFlow();
  const { value, update, save, clear, saved, dirty } = useDeviceRecord(
    "debt-snowball",
    debtFallback,
  );
  const { monthlyBudget, debts, method } = value;
  const [draft, setDraft] = useState(emptyDraft);
  const [draftError, setDraftError] = useState<string | null>(null);
  const { result, error } = useMemo(
    () => evaluateCalculation(() => calculateDebtSnowball({ monthlyBudget, debts, method })),
    [monthlyBudget, debts, method],
  );
  const otherMethod = method === "snowball" ? "avalanche" : "snowball";
  const alternative = useMemo(
    () => evaluateCalculation(() => calculateDebtSnowball({ monthlyBudget, debts, method: otherMethod })).result,
    [monthlyBudget, debts, otherMethod],
  );
  const today = useToday();
  const payoffDate = today && addCalendarMonths(today, Number.isFinite(result?.months) ? result!.months : 0);

  useSharedInputs({ monthlyBudget, debts, method }, (shared) => { update(shared); });

  const chartModel = useMemo(() => result ? debtChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<div className="flex flex-wrap items-center gap-2"><DeviceSaveButton saved={saved} dirty={dirty} onSave={save} onClear={clear} /><ShareBar
              slug="debt-snowball"
              payload={{ monthlyBudget, debts, method }}
            /></div>}
      title="Debt Snowball Calculator"
      description={calculators["debt-snowball"].subtitle}
      formTitle="Your debts"
      formNote="Compare repayment methods with the same monthly budget."
      inputs={
        <div className="space-y-4">
          <NumberField
            id="budget"
            label="Total amount available each month"
            prefix="$"
            value={monthlyBudget}
            onChange={(next) => update({ ...value, monthlyBudget: next })}
          />
          <div>
            <p className="mb-2 text-sm font-medium">Method</p>
            <SegmentedControl
              label="Payoff method"
              value={method}
              onChange={(next) => update({ ...value, method: next })}
              options={[
                { value: "snowball", label: "Snowball" },
                { value: "avalanche", label: "Avalanche" },
              ]}
            />
            <p className="mt-2 text-xs leading-5 text-muted">
              {method === "snowball"
                ? "Snowball: smallest balance first."
                : "Avalanche: highest interest rate first."}
            </p>
          </div>
          <div className="space-y-2">
            {debts.map((debt) => (
              <div key={debt.id} className="debt-editor">
                <label className="debt-name">
                  <span>Debt</span>
                  <input
                    aria-label="Debt name"
                    value={debt.name}
                    onChange={(e) =>
                      update({
                        ...value,
                        debts: debts.map((x) =>
                          x.id === debt.id ? { ...x, name: e.target.value } : x,
                        ),
                      })
                    }
                  />
                </label>
                {(
                  [
                    ["balance", "Balance"],
                    ["rate", "APR %"],
                    ["minimumPayment", "Minimum"],
                  ] as const
                ).map(([field, label]) => (
                  <label key={field}>
                    <span>{label}</span>
                    <NumberInput
                      step={field === "rate" ? "0.01" : "1"}
                      aria-label={`${debt.name || "Debt"} ${label}`}
                      invalid={!Number.isFinite(debt[field])}
                      value={debt[field]}
                      onChange={(next) =>
                        update({
                          ...value,
                          debts: debts.map((x) =>
                            x.id === debt.id ? { ...x, [field]: next } : x,
                          ),
                        })
                      }
                    />
                  </label>
                ))}
                <button
                  type="button"
                  aria-label={`Remove ${debt.name || "debt"}`}
                  onClick={() =>
                    update({
                      ...value,
                      debts: debts.filter((x) => x.id !== debt.id),
                    })
                  }
                  className="debt-remove"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          <fieldset className="space-y-2">
            <legend className="mb-1 text-sm font-semibold">Add a debt</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                placeholder="Debt name"
                aria-label="New debt name"
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                className="field-control h-12 rounded-xl border border-border bg-card px-3 text-base"
              />
              {(
                [
                  ["balance", "Balance", "1", "Balance"],
                  ["rate", "APR %", "0.01", "APR %"],
                  ["minimumPayment", "Minimum payment", "1", "Min. payment"],
                ] as const
              ).map(([field, label, step, hint]) => (
                <NumberInput
                  key={field}
                  step={step}
                  placeholder={hint}
                  aria-label={`New debt ${label}`}
                  value={draft[field]}
                  invalid={field === "balance" && !!draftError}
                  describedBy={field === "balance" && draftError ? "new-debt-error" : undefined}
                  onChange={(next) => {
                    setDraft({ ...draft, [field]: next });
                    setDraftError(null);
                  }}
                  className="field-control h-12 rounded-xl border border-border bg-card px-3 text-base"
                />
              ))}
            </div>
            {draftError ? <p id="new-debt-error" role="alert" className="text-sm text-negative">{draftError}</p> : null}
            <button
              type="button"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold hover:bg-surface"
              onClick={() => {
                const balance = Number.isFinite(draft.balance) ? draft.balance : 0;
                const rate = Number.isFinite(draft.rate) ? draft.rate : 0;
                const minimum = Number.isFinite(draft.minimumPayment) ? draft.minimumPayment : 0;
                if (balance <= 0) {
                  setDraftError("Enter a balance greater than $0 to add this debt.");
                  return;
                }
                if (rate < 0 || rate > 100 || minimum < 0) {
                  setDraftError("Enter an APR between 0% and 100% and a minimum payment of $0 or more.");
                  return;
                }
                update({
                  ...value,
                  debts: [
                    ...debts,
                    {
                      id: crypto.randomUUID(),
                      name: draft.name.trim() || `Debt ${debts.length + 1}`,
                      balance,
                      rate,
                      minimumPayment: minimum || Math.max(25, Math.round(balance * 0.02)),
                    },
                  ],
                });
                setDraft(emptyDraft);
              }}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add debt
            </button>
          </fieldset>
          <CalculatorActions
            confirmReset
            onCalculate={calculate}
            onReset={() => {
              update(debtFallback);
              setDraft({ name: "", balance: 0, rate: 0, minimumPayment: 0 });
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="debt-snowball"
            labels={["Debt-free date", "Total debt", "Interest paid"]}
          />
        ) : (
          <>
            <HeroResult
              label="Debt free in"
              value={
                result.status === "non-amortizing"
                  ? "Never at this budget"
                  : result.budgetTooLow
                    ? "More than 50 years"
                    : formatDurationLong(result.months)
              }
              note={
                result.status === "non-amortizing"
                  ? `These debts add about ${formatMoney(result.startingMonthlyInterest)} of interest a month, which is more than your ${formatMoney(monthlyBudget)} budget, so the balances grow. Raise the budget above ${formatMoney(result.startingMonthlyInterest)} to start paying them down.`
                  : result.budgetTooLow
                    ? "Debt remains after 50 years at this budget. Increase your monthly budget or review the rates."
                    : `Payoff date ${formatMonthYear(payoffDate)}`
              }
              stats={[
                {
                  label: "Starting debt",
                  value: formatMoney(result.totalDebt),
                },
                {
                  label: `Interest paid (${method})`,
                  value: result.budgetTooLow ? "—" : formatMoney(result.totalInterest),
                },
                ...(alternative && !alternative.budgetTooLow && !result.budgetTooLow
                  ? [{
                      label: `Interest with ${otherMethod}`,
                      value: formatMoney(alternative.totalInterest),
                    }]
                  : []),
              ]}
            />
            {result.series.length > 1 && !result.budgetTooLow ? (
              <InteractiveChart model={chartModel!} />
            ) : null}
            <ResultDetailSection
              title="Debt payoff timeline"
              description="The order your debts are paid off, and when."
            >
              <div className="payoff-timeline">
                <ol>{result.payoffOrder.map((item, index) => {
                  const debt = result.ordered.find(d => d.id === item.id)!;
                  return <li key={item.id}><p className="font-medium">Month {item.months}</p><p>{index + 1}. {item.name} paid off</p><p>Starting balance {formatMoney(debt.balance)} · APR {debt.rate}% · Minimum {formatMoney(debt.minimumPayment)}/month</p></li>;
                })}</ol>
                {!result.payoffOrder.length && <p>No debt payoff occurs within the modeled period.</p>}
              </div>
            </ResultDetailSection>
          </>
        )
      }
      analysis={
        result && result.series.length > 1 ? (
          <ResultDetailSection
            title="Monthly remaining balances"
            description="Total debt left at the end of each month, one year at a time."
          >
            <DebtMonthlyBalances series={result.series} />
          </ResultDetailSection>
        ) : null
      }
    />
  );
}

function DebtMonthlyBalances({ series }: { series: { month: number; total: number }[] }) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(1);
  const maxYear = Math.max(1, Math.ceil(Math.max(...series.map((row) => row.month)) / 12));
  const rows = series.filter((row) => row.month > 0 && Math.ceil(row.month / 12) === year);
  if (!open) {
    return (
      <button type="button" className="expand-action" aria-expanded={false} onClick={() => setOpen(true)}>
        View monthly balances
      </button>
    );
  }
  return (
    <div className="mt-4">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <YearSelector value={year} years={Array.from({ length: maxYear }, (_, index) => index + 1)} onChange={setYear} />
        <button type="button" className="expand-action mt-0" aria-expanded={true} onClick={() => setOpen(false)}>
          Hide monthly balances
        </button>
      </div>
      <ResultDataTable
        caption={`Monthly remaining debt, year ${year}`}
        note={`Showing ${rows.length} of ${series.filter((row) => row.month > 0).length} months`}
        columns={[
          { key: "month", label: "Month" },
          { key: "total", label: "Remaining debt" },
        ]}
        rows={rows.map((row) => ({
          key: `Month ${row.month}`,
          cells: { month: row.month, total: moneyCell(row.total, false) },
        }))}
      />
    </div>
  );
}
