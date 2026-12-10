import { describe, expect, it } from "vitest";
import { calculateDebtSnowball } from "@/lib/calculators/debt-snowball";
import { calculateRentVsBuy } from "@/lib/calculators/rent-vs-buy";
import { calculateRetirement } from "@/lib/calculators/retirement";
import { calculateSalary } from "@/lib/calculators/salary";
import { monthsToGoal } from "@/lib/calculators/savings-goal";
import { matchesSharedInput } from "@/lib/use-shared-inputs";

const rentBuyDefaults = {
  homePrice: 400000,
  downPaymentPercent: 20,
  mortgageRatePercent: 6.5,
  loanTermYears: 30,
  annualPropertyTax: 4800,
  annualInsurance: 2000,
  annualMaintenance: 4000,
  closingCostPercent: 3,
  appreciationPercent: 3,
  monthlyRent: 2200,
  rentIncreasePercent: 3.5,
  monthlyRenterInsurance: 20,
  investmentReturnPercent: 7,
  yearsToStay: 10,
};

describe("rent vs buy selling costs", () => {
  it("defaults to no selling costs so existing fixtures are unchanged", () => {
    const withZero = calculateRentVsBuy({ ...rentBuyDefaults, sellingCostPercent: 0 });
    const omitted = calculateRentVsBuy(rentBuyDefaults);
    expect(omitted.buyAtHorizon).toBeCloseTo(withZero.buyAtHorizon, 6);
    expect(omitted.sellingCostsAtHorizon).toBe(0);
  });

  it("subtracts selling costs from the buyer position and delays the crossover", () => {
    const without = calculateRentVsBuy(rentBuyDefaults);
    const withCosts = calculateRentVsBuy({ ...rentBuyDefaults, sellingCostPercent: 6 });
    const homeValueAt10 = 400000 * 1.03 ** 10;
    expect(withCosts.sellingCostsAtHorizon).toBeCloseTo(homeValueAt10 * 0.06, 2);
    expect(without.buyAtHorizon - withCosts.buyAtHorizon).toBeCloseTo(homeValueAt10 * 0.06, 2);
    expect(withCosts.rentAtHorizon).toBeCloseTo(without.rentAtHorizon, 6);
    expect(withCosts.breakevenYear ?? Infinity).toBeGreaterThan(without.breakevenYear ?? Infinity);
    expect(withCosts.costRows.some((row) => row.label === "Selling costs")).toBe(true);
  });
});

describe("retirement drawdown status", () => {
  it("reports depletion even when the 4% rule says the target is met", () => {
    const result = calculateRetirement({
      currentAge: 60,
      retirementAge: 60,
      currentSavings: 1_500_000,
      monthlyContribution: 0,
      annualReturnPercent: 3,
      monthlyNeed: 5000,
      inflationPercent: 3,
      lifeExpectancy: 95,
    });
    expect(result.exceedsTarget).toBe(true);
    expect(result.drawdownStatus).toBe("depleted");
    expect(Number.isFinite(result.monthsFundsLast)).toBe(true);
  });

  it("treats a zero spending need as funded", () => {
    const result = calculateRetirement({
      currentAge: 30,
      retirementAge: 65,
      currentSavings: 0,
      monthlyContribution: 0,
      annualReturnPercent: 5,
      monthlyNeed: 0,
    });
    expect(result.drawdownStatus).toBe("funded-through-horizon");
    expect(result.monthsFundsLast).toBe(Infinity);
  });
});

describe("debt budgets that cannot outpace interest", () => {
  it("returns non-amortizing instead of runaway totals", () => {
    const result = calculateDebtSnowball({
      monthlyBudget: 100,
      debts: [{ id: "a", name: "Card", balance: 10000, rate: 30, minimumPayment: 100 }],
    });
    expect(result.status).toBe("non-amortizing");
    expect(result.startingMonthlyInterest).toBeCloseTo(250, 6);
    expect(result.totalInterest).toBe(0);
    expect(result.months).toBe(Infinity);
  });

  it("still pays off a budget that beats interest", () => {
    const result = calculateDebtSnowball({
      monthlyBudget: 400,
      debts: [{ id: "a", name: "Card", balance: 10000, rate: 30, minimumPayment: 100 }],
    });
    expect(result.status).toBe("paid-off");
  });
});

describe("salary conversions", () => {
  const base = {
    mode: "salary" as const,
    annualSalary: 100000,
    hourlyRate: 0,
    hoursPerWeek: 40,
    weeksPerYear: 50,
    filingStatus: "single" as const,
    taxYear: 2026 as const,
  };

  it("keeps biweekly equal to two weekly periods for any paid-week count", () => {
    const result = calculateSalary(base);
    const weekly = result.periods.find((row) => row.id === "weekly")!;
    const biweekly = result.periods.find((row) => row.id === "biweekly")!;
    expect(biweekly.gross).toBeCloseTo(weekly.gross * 2, 6);
    expect(biweekly.net).toBeCloseTo(weekly.net * 2, 6);
  });

  it("ignores a blank pay field for the inactive mode", () => {
    expect(() => calculateSalary({ ...base, hourlyRate: Number.NaN })).not.toThrow();
    expect(() => calculateSalary({ ...base, mode: "hourly", hourlyRate: 40, annualSalary: Number.NaN })).not.toThrow();
  });
});

describe("savings goal what-if horizon", () => {
  it("finds goals beyond 50 years instead of returning Infinity", () => {
    const months = monthsToGoal({ goalAmount: 1_000_000, alreadySaved: 0, years: 80, annualReturnPercent: 0 }, 1200);
    expect(months).toBe(834);
  });
});

describe("share links", () => {
  it("accepts older links that predate the selling-cost field", () => {
    const example = { homePrice: 1, sellingCostPercent: 6 };
    expect(matchesSharedInput({ homePrice: 400000 }, example)).toBe(true);
    expect(matchesSharedInput({ sellingCostPercent: 6 }, example)).toBe(false);
  });
});
