import type { RentVsBuyResult } from "@/lib/calculators/rent-vs-buy";
import type { ChartModel } from "./types";
import { money } from "./helpers";

export function rentBuyChart(result: RentVsBuyResult): ChartModel {
  return {
    title: "Net position over time",
    summary: `Estimated wealth on each path, year by year. After ${result.yearsToStay} years: ${money(result.buyAtHorizon)} if you buy, ${money(result.rentAtHorizon)} if you rent. The solid line marks how long you plan to stay.`,
    views: [
      {
        id: "position",
        label: "Net position",
        kind: "line",
        columns: [
          { label: "If you buy", tone: "primary" },
          { label: "If you rent", tone: "growth" },
          { label: "Difference", plot: false },
        ],
        points: result.series.map((point) => ({
          x: point.year,
          label: `Year ${point.year}`,
          values: [point.buyNetWorth, point.rentNetWorth, point.buyNetWorth - point.rentNetWorth],
        })),
        markers: [
          { index: result.series.findIndex((point) => point.year === result.yearsToStay), label: "Your planned stay", chip: `Your stay: ${result.yearsToStay} years`, style: "solid" },
          ...(result.breakevenYear === null
            ? []
            : [{ index: result.series.findIndex((point) => point.year === result.breakevenYear), label: `Buying pulls ahead · Year ${result.breakevenYear}`, chip: `Buying pulls ahead: Year ${result.breakevenYear}`, style: "dashed" as const }]),
        ],
      },
      {
        id: "costs",
        label: "Cash costs",
        kind: "horizontal",
        columns: [
          { label: "Buying", tone: "primary" },
          { label: "Renting", tone: "growth" },
        ],
        points: result.costRows
          .filter((row) => !/down payment|invested/i.test(row.label))
          .map((row) => ({ label: row.label, values: [row.buy, row.rent] })),
      },
    ],
  };
}
