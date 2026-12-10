import type { CalculatorSlug } from "./catalog";

/** Consumer labels; calculator input identifiers remain unchanged for API users. */
export function inputLabel(input: string) {
  const labels: Record<string, string> = {
    homePrice: "Home price",
    downPayment: "Down payment",
    interestRate: "Interest rate",
    loanTerm: "Loan term",
    startingBalance: "Starting amount",
    monthlyContribution: "Monthly contribution",
    annualReturn: "Expected yearly return",
    years: "Number of years",
    annualSalary: "Yearly salary",
    hourlyWage: "Hourly pay",
    hoursPerWeek: "Hours per week",
    filingStatus: "Tax filing status",
    balance: "Loan balance",
    monthlyPayment: "Monthly payment",
    extraPayment: "Extra monthly payment",
    assets: "What you own (assets)",
    liabilities: "What you owe (debts)",
    monthlyIncome: "Monthly take-home pay",
    expenseCategories: "Monthly expenses by category",
    currentAge: "Your age now",
    retirementAge: "Retirement age",
    currentSavings: "Savings so far",
    goalAmount: "Goal amount",
    debts: "Your debts",
    monthlyBudget: "Monthly amount for debts",
    payoffMethod: "Payoff method",
    monthlyRent: "Monthly rent",
  };
  return labels[input] ?? input.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/^./, c => c.toUpperCase());
}

export const calculationScope: Record<CalculatorSlug, { included: string[]; notModeled: string[] }> = {
  mortgage: {
    included: ["An interest rate that stays the same", "Property tax and home insurance, if you enter them", "PMI and HOA fees, if you enter them"],
    notModeled: ["Rates that change over time", "Late or missed payments", "Costs of selling the home"],
  },
  "compound-interest": {
    included: ["Your starting amount", "Monthly deposits at the end of each month", "The compounding frequency you pick", "A yearly deposit increase, if you set one", "Today’s-dollar value, if you enter inflation"],
    notModeled: ["Taxes and investment fees", "Ups and downs in the market"],
  },
  "salary-hourly": {
    included: ["Salary to hourly and hourly to salary", "Federal income tax for the year you pick", "Social Security and Medicare taken from your pay", "Pre-tax deductions you enter, like a 401(k) or health insurance"],
    notModeled: ["State and local taxes", "Tax credits and itemized deductions", "A spouse’s income", "Your actual paycheck withholding"],
  },
  "loan-payoff": {
    included: ["Monthly interest on the balance you still owe", "Your regular payment plus extra monthly payments", "A one-time extra payment, if you add one"],
    notModeled: ["Fees", "Paused payments", "Interest rates that change"],
  },
  "net-worth": {
    included: ["What you own minus what you owe", "An optional month-by-month look ahead with growth, savings and debt payments"],
    notModeled: ["Inflation", "Taxes", "Ups and downs in the market"],
  },
  budget: {
    included: ["The monthly income and expenses you enter", "How much is left over each month", "The share of your income left over"],
    notModeled: ["Moving leftover money into savings for you", "Which day of the month each bill is due"],
  },
  retirement: {
    included: ["Monthly contributions until you retire", "The return you expect", "A spending target that grows with inflation", "Example withdrawals after you retire"],
    notModeled: ["Social Security and pensions", "Taxes", "Ups and downs in the market"],
  },
  "savings-goal": {
    included: ["Growth on what you’ve already saved", "Deposits at the end of each month to cover the gap", "A return that stays the same"],
    notModeled: ["Taxes and fees", "Inflation", "Returns that change over time"],
  },
  "debt-snowball": {
    included: ["The minimum payment for each debt", "Monthly interest", "Snowball and avalanche payoff orders", "Leftover money moving to the next debt in the same month"],
    notModeled: ["New borrowing", "Interest rates that change", "Fees or lender changes to minimum payments"],
  },
  "rent-vs-buy": {
    included: ["The same starting cash for buyer and renter", "Home costs, rent increases and home value growth", "Closing costs and selling costs for the buyer", "Investing the monthly difference in costs"],
    notModeled: ["PMI", "Tax deductions", "Moving costs"],
  },
};
