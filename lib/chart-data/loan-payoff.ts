import type { LoanPayoffResult } from "@/lib/calculators/loan-payoff";
import type { ChartModel } from "./types";

const describe = (plan: LoanPayoffResult["standard"]) =>
  plan.status === "paid-off" ? `paid off in ${plan.months} months` : plan.status === "non-amortizing" ? "never pays off" : "not paid off within 100 years";

export function loanChart(result: LoanPayoffResult): ChartModel {
  // A payment below the monthly interest makes the balance grow without limit, and
  // 100 years of that swamps the chart. Then stop at the last payoff, or show the
  // first 10 years if neither plan pays off.
  const plans = [result.standard, result.accelerated];
  const paidMonths = plans.filter((plan) => plan.status === "paid-off").map((plan) => plan.months);
  const runaway = plans.some((plan) => plan.status === "non-amortizing");
  const lastMonth = !runaway ? Infinity : paidMonths.length ? Math.max(...paidMonths) : 120;
  const series = result.series.filter((point) => point.month <= lastMonth);
  const payoff = (plan: LoanPayoffResult["standard"], label: string, chip: string) =>
    plan.status === "paid-off"
      ? [{ index: result.series.findIndex((row) => row.month === plan.months), label: `${label} · Month ${plan.months}`, chip, emphasis: true as const, style: "dashed" as const }]
      : [];
  return {
    title: "Balance over time",
    summary: `Current plan: ${describe(result.standard)}. With extra payment: ${describe(result.accelerated)}. Both paths use the same starting balance.${runaway && !paidMonths.length ? " Showing the first 10 years." : ""}`,
    views: [{
      id: "balances",
      label: "Balance comparison",
      kind: "line",
      columns: [
        { label: "Current plan", tone: "neutral" },
        { label: "With extra payment", tone: "primary" },
        { label: "Difference", plot: false },
      ],
      points: series.map((point) => ({
        x: point.month,
        label: `Month ${point.month}`,
        values: [point.standardBalance, point.extraBalance, point.standardBalance - point.extraBalance],
      })),
      markers: [
        { index: 0, label: "Start", chip: "Start", emphasis: true, style: "solid" },
        ...payoff(result.standard, "Current payoff", `Current payoff: Month ${result.standard.months}`),
        ...payoff(result.accelerated, "Extra-payment payoff", `Extra payoff: Month ${result.accelerated.months}`),
      ],
    }],
  };
}
