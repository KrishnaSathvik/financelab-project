"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { rentBuyChart } from "@/lib/chart-data/adapters";

import { evaluateCalculation } from "@/lib/calculation-result";
import { useMemo, useState } from "react";
import {
  CalculatorActions,
  CalculatorFrame,
} from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField } from "@/components/inputs/fields";
import { EmptyResults } from "@/components/results/stats";
import { calculators } from "@/lib/calculators/catalog";
import { calculateRentVsBuy } from "@/lib/calculators/rent-vs-buy";
import { formatMoney } from "@/lib/format";
import { percentFieldMessage, rateFieldMessage } from "@/lib/validation";

const defaults = {
  homePrice: 400000,
  downPaymentPercent: 20,
  mortgageRatePercent: 6.5,
  loanTermYears: 30,
  annualPropertyTax: 4800,
  annualInsurance: 2000,
  annualMaintenance: 4000,
  closingCostPercent: 3,
  sellingCostPercent: 6,
  appreciationPercent: 3,
  monthlyRent: 2200,
  rentIncreasePercent: 3.5,
  monthlyRenterInsurance: 20,
  investmentReturnPercent: 7,
  yearsToStay: 10,
};

export function RentVsBuyCalculator() {
  const { calculate } = useCalculatorFlow();
  const [homePrice, setHomePrice] = useState(defaults.homePrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(
    defaults.downPaymentPercent,
  );
  const [mortgageRatePercent, setMortgageRatePercent] = useState(
    defaults.mortgageRatePercent,
  );
  const [loanTermYears, setLoanTermYears] = useState(defaults.loanTermYears);
  const [annualPropertyTax, setAnnualPropertyTax] = useState(
    defaults.annualPropertyTax,
  );
  const [annualInsurance, setAnnualInsurance] = useState(
    defaults.annualInsurance,
  );
  const [annualMaintenance, setAnnualMaintenance] = useState(
    defaults.annualMaintenance,
  );
  const [closingCostPercent, setClosingCostPercent] = useState(
    defaults.closingCostPercent,
  );
  const [sellingCostPercent, setSellingCostPercent] = useState(
    defaults.sellingCostPercent,
  );
  const [appreciationPercent, setAppreciationPercent] = useState(
    defaults.appreciationPercent,
  );
  const [monthlyRent, setMonthlyRent] = useState(defaults.monthlyRent);
  const [rentIncreasePercent, setRentIncreasePercent] = useState(
    defaults.rentIncreasePercent,
  );
  const [monthlyRenterInsurance, setMonthlyRenterInsurance] = useState(
    defaults.monthlyRenterInsurance,
  );
  const [investmentReturnPercent, setInvestmentReturnPercent] = useState(
    defaults.investmentReturnPercent,
  );
  const [yearsToStay, setYearsToStay] = useState(defaults.yearsToStay);
  const { result, error } = useMemo(
    () =>
      evaluateCalculation(() => calculateRentVsBuy({
        homePrice,
        downPaymentPercent,
        mortgageRatePercent,
        monthlyRent,
        appreciationPercent,
        investmentReturnPercent,
        rentIncreasePercent,
        loanTermYears,
        annualPropertyTax,
        annualInsurance,
        annualMaintenance,
        closingCostPercent,
        sellingCostPercent,
        monthlyRenterInsurance,
        yearsToStay,
      })),
    [
      homePrice,
      downPaymentPercent,
      mortgageRatePercent,
      monthlyRent,
      appreciationPercent,
      investmentReturnPercent,
      rentIncreasePercent,
      loanTermYears,
      annualPropertyTax,
      annualInsurance,
      annualMaintenance,
      closingCostPercent,
      sellingCostPercent,
      monthlyRenterInsurance,
      yearsToStay,
    ],
  );
  const rateMessage = rateFieldMessage(mortgageRatePercent);

  useSharedInputs({
                homePrice,
                downPaymentPercent,
                mortgageRatePercent,
                loanTermYears,
                annualPropertyTax,
                annualInsurance,
                annualMaintenance,
                closingCostPercent,
                sellingCostPercent,
                appreciationPercent,
                monthlyRent,
                rentIncreasePercent,
                monthlyRenterInsurance,
                investmentReturnPercent,
                yearsToStay,
              }, (shared) => { setHomePrice(shared.homePrice); setDownPaymentPercent(shared.downPaymentPercent); setMortgageRatePercent(shared.mortgageRatePercent); setLoanTermYears(shared.loanTermYears); setAnnualPropertyTax(shared.annualPropertyTax); setAnnualInsurance(shared.annualInsurance); setAnnualMaintenance(shared.annualMaintenance); setClosingCostPercent(shared.closingCostPercent); setSellingCostPercent(shared.sellingCostPercent ?? defaults.sellingCostPercent); setAppreciationPercent(shared.appreciationPercent); setMonthlyRent(shared.monthlyRent); setRentIncreasePercent(shared.rentIncreasePercent); setMonthlyRenterInsurance(shared.monthlyRenterInsurance); setInvestmentReturnPercent(shared.investmentReturnPercent); setYearsToStay(shared.yearsToStay); });

  const chartModel = useMemo(() => result ? rentBuyChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar
              slug="rent-vs-buy"
              payload={{
                homePrice,
                downPaymentPercent,
                mortgageRatePercent,
                loanTermYears,
                annualPropertyTax,
                annualInsurance,
                annualMaintenance,
                closingCostPercent,
                sellingCostPercent,
                appreciationPercent,
                monthlyRent,
                rentIncreasePercent,
                monthlyRenterInsurance,
                investmentReturnPercent,
                yearsToStay,
              }}
            />}
      title="Rent vs Buy Calculator"
      description={calculators["rent-vs-buy"].subtitle}
      formTitle="Compare the two paths"
      inputs={
        <div className="space-y-5">
          <details className="input-group" open>
            <summary>Buying</summary>
            <NumberField
              id="price"
              label="Home price"
              prefix="$"
              value={homePrice}
              onChange={setHomePrice}
            />
            <NumberField
              id="down"
              label="Down payment"
              suffix="%"
              value={downPaymentPercent}
              onChange={setDownPaymentPercent}
            />
            <NumberField
              id="mrate"
              label="Mortgage rate"
              suffix="%"
              step="0.1"
              value={mortgageRatePercent}
              onChange={setMortgageRatePercent}
              error={rateMessage.error}
              warning={rateMessage.warning}
            />
            <NumberField
              id="term"
              label="Loan term"
              value={loanTermYears}
              onChange={setLoanTermYears}
              hint="Years"
            />
          </details>
          <details className="input-group">
            <summary>Ownership costs</summary>
            <NumberField
              id="tax"
              label="Property tax"
              prefix="$"
              value={annualPropertyTax}
              onChange={setAnnualPropertyTax}
              hint="Annual"
            />
            <NumberField
              id="ins"
              label="Insurance"
              prefix="$"
              value={annualInsurance}
              onChange={setAnnualInsurance}
              hint="Annual"
            />
            <NumberField
              id="maint"
              label="Maintenance"
              prefix="$"
              value={annualMaintenance}
              onChange={setAnnualMaintenance}
              hint="Annual"
            />
            <NumberField
              id="close"
              label="Closing costs"
              suffix="%"
              step="0.1"
              value={closingCostPercent}
              onChange={setClosingCostPercent}
              hint="Paid when you buy"
            />
            <NumberField
              id="sell"
              label="Selling costs"
              suffix="%"
              step="0.5"
              value={sellingCostPercent}
              onChange={setSellingCostPercent}
              hint="Agent fees and transfer costs when you sell, often 5–7%"
            />
            <NumberField
              id="appr"
              label="Home appreciation"
              suffix="%/yr"
              step="0.5"
              value={appreciationPercent}
              onChange={setAppreciationPercent}
              {...percentFieldMessage(appreciationPercent, 15, "Appreciation")}
            />
          </details>
          <details className="input-group" open>
            <summary>Renting</summary>
            <NumberField
              id="rent"
              label="Monthly rent"
              prefix="$"
              value={monthlyRent}
              onChange={setMonthlyRent}
            />
            <NumberField
              id="rinc"
              label="Annual rent increase"
              suffix="%"
              step="0.5"
              value={rentIncreasePercent}
              onChange={setRentIncreasePercent}
            />
            <NumberField
              id="rins"
              label="Renter insurance"
              prefix="$"
              value={monthlyRenterInsurance}
              onChange={setMonthlyRenterInsurance}
              hint="Monthly"
            />
          </details>
          <details className="input-group" open>
            <summary>Comparison assumptions</summary>
            <NumberField
              id="inv"
              label="Expected investment return"
              suffix="%/yr"
              step="0.5"
              value={investmentReturnPercent}
              onChange={setInvestmentReturnPercent}
              {...percentFieldMessage(
                investmentReturnPercent,
                15,
                "Investment return",
              )}
            />
            <NumberField
              id="stay"
              label="Years you plan to stay"
              value={yearsToStay}
              onChange={setYearsToStay}
            />
          </details>
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setHomePrice(defaults.homePrice);
              setDownPaymentPercent(defaults.downPaymentPercent);
              setMortgageRatePercent(defaults.mortgageRatePercent);
              setLoanTermYears(defaults.loanTermYears);
              setAnnualPropertyTax(defaults.annualPropertyTax);
              setAnnualInsurance(defaults.annualInsurance);
              setAnnualMaintenance(defaults.annualMaintenance);
              setClosingCostPercent(defaults.closingCostPercent);
              setSellingCostPercent(defaults.sellingCostPercent);
              setAppreciationPercent(defaults.appreciationPercent);
              setMonthlyRent(defaults.monthlyRent);
              setRentIncreasePercent(defaults.rentIncreasePercent);
              setMonthlyRenterInsurance(defaults.monthlyRenterInsurance);
              setInvestmentReturnPercent(defaults.investmentReturnPercent);
              setYearsToStay(defaults.yearsToStay);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="rent-vs-buy"
            labels={[
              "Difference at your time horizon",
              "Buyer net position",
              "Renter net position",
            ]}
          />
        ) : (
          <>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-medium">{`After ${result.yearsToStay} years`}</p>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted">{result.difference > 0 ? <>If you buy<AheadBadge /></> : "If you buy"}</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight">{formatMoney(result.buyAtHorizon)}</dd>
                  <dd className="mt-1 text-xs text-muted">Home equity after selling, plus investments</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{result.difference < 0 ? <>If you rent<AheadBadge /></> : "If you rent"}</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight">{formatMoney(result.rentAtHorizon)}</dd>
                  <dd className="mt-1 text-xs text-muted">Investments from money not spent on buying</dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-border pt-5 text-base font-medium" aria-live="polite">
                {result.difference === 0
                  ? `Buying and renting end up about even after ${result.yearsToStay} years.`
                  : `${result.difference > 0 ? "Buying" : "Renting"} comes out ahead by ${formatMoney(Math.abs(result.difference))} after ${result.yearsToStay} years.`}
              </p>
              <details className="mt-5 text-sm"><summary className="min-h-11 content-center">{result.breakevenYear ? `Buying pulls ahead around year ${result.breakevenYear}` : "Buying doesn’t pull ahead within 30 years"}</summary><p className="mt-2 leading-6 text-muted">Buying: what the home would sell for after selling costs, minus the loan balance, plus anything the owner invests. Renting: the investments a renter builds with the down payment, closing costs and any monthly savings versus owning. Taxes are not included.</p></details>
            </div>
            <InteractiveChart model={chartModel!} />
            <ResultDetailSection
              title="Cost comparison"
              description={`Money paid over ${result.yearsToStay} years on each path.`}
            >
              <ResultDataTable
                caption="Cost comparison"
                columns={[
                  { key: "label", label: "Item" },
                  { key: "buy", label: "Buying" },
                  { key: "rent", label: "Renting" },
                ]}
                rows={[
                  ...result.costRows.filter((row) => row.label !== "Invested upfront difference").map((row) => ({
                    key: row.label,
                    cells: {
                      label: row.label,
                      buy: row.buy ? moneyCell(row.buy, false) : "—",
                      rent: row.rent ? moneyCell(row.rent, false) : "—",
                    },
                  })),
                  {
                    key: "total",
                    // Sum the whole-dollar rows shown above so the total always matches them.
                    cells: {
                      label: "Total paid",
                      buy: moneyCell(result.costRows.filter((row) => row.label !== "Invested upfront difference").reduce((sum, row) => sum + Math.round(row.buy), 0), false),
                      rent: moneyCell(result.costRows.filter((row) => row.label !== "Invested upfront difference").reduce((sum, row) => sum + Math.round(row.rent), 0), false),
                    },
                  },
                ]}
              />
            </ResultDetailSection>
          </>
        )
      }
      analysis={
        result ? (
          <>
            <p className="text-sm leading-6 text-muted">Initial equity transfer: {formatMoney(result.downPayment)} down payment. The renter invests the same starting resources, including {formatMoney(result.closingCosts)} that the buyer spends on closing costs. Mortgage cash payments include principal transferred to equity; invested resources are not expenses.</p>
            <p className="text-sm leading-6 text-muted">
              This comparison depends on mortgage rate, rent growth,
              appreciation, maintenance, selling costs, investment return and
              how long you stay. PMI and tax deductions are not modeled.
            </p>
          </>
        ) : null
      }
    />
  );
}

/** Visual "Ahead" pill; screen readers hear ", ahead" as part of the term. */
function AheadBadge() {
  return (
    <>
      <span className="sr-only">{", ahead"}</span>
      <span aria-hidden="true" className="ml-2 rounded-full bg-positive-soft px-2 py-0.5 text-xs font-medium text-positive">Ahead</span>
    </>
  );
}
