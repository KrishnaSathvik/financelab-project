import type { BudgetResult } from "@/lib/calculators/budget";
import type { ChartModel, ChartView } from "./types";
import { composition, money, percent } from "./helpers";

export function budgetChart(result: BudgetResult): ChartModel {
  const income = result.expenses + result.surplus;
  const view = composition(result.chartItems, result.expenses, "expenses");
  view.centerLabel = "Expenses";
  view.columns.push({ label: "% of income", format: "percent", plot: false });
  view.points.forEach((point) => point.values.push(percent(point.values[0]!, income)));
  const categories: ChartView = {
    ...view,
    id: "categories",
    label: "All categories",
    kind: "horizontal",
    centerLabel: undefined,
    points: result.chartItems.map((item) => ({
      label: item.name,
      values: [item.amount, percent(item.amount, result.expenses), percent(item.amount, income)],
    })),
  };
  return {
    title: "Spending breakdown",
    summary: `${money(result.expenses)} total expenses. ${result.surplus < 0 ? `Expenses exceed income by ${money(-result.surplus)}.` : `${money(result.surplus)} left over.`}`,
    views: [view, categories],
  };
}
