import type { NetWorthResult } from "@/lib/calculators/net-worth";
import type { ChartModel } from "./types";
import { composition, money } from "./helpers";

export function netWorthChart(assets: number, debts: number, items: { name: string; amount: number }[]): ChartModel {
  return {
    title: "Assets vs liabilities",
    summary: `${money(assets)} in assets and ${money(debts)} in liabilities. Your net worth is the gap between the two bars.`,
    views: [
      {
        id: "snapshot",
        label: "Assets vs liabilities",
        kind: "horizontal",
        stacked: true,
        columns: [{ label: "Assets", tone: "primary" }, { label: "Liabilities", tone: "cost" }],
        points: [
          { label: "Assets", values: [assets, null] },
          { label: "Liabilities", values: [null, debts] },
        ],
      },
      composition(items, assets, "assets"),
    ],
  };
}

export function netWorthProjection(result: NetWorthResult): ChartModel {
  return {
    title: "Projected net worth",
    summary: "An estimate of how net worth could change with your monthly saving, asset growth and debt payments.",
    views: [{
      id: "projection",
      label: "Projection",
      kind: "area",
      columns: [
        { label: "Net worth", tone: "net-worth" },
        { label: "Assets", plot: false },
        { label: "Liabilities", plot: false },
      ],
      points: result.series.map((point) => ({
        x: point.year,
        label: `Year ${point.year}`,
        values: [point.netWorth, point.assets, point.liabilities],
      })),
    }],
  };
}
