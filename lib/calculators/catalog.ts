import { financialSources, sourceLinks } from "@/lib/sources";
export const calculatorSlugs = [
  "mortgage",
  "compound-interest",
  "salary-hourly",
  "loan-payoff",
  "net-worth",
  "budget",
  "retirement",
  "savings-goal",
  "debt-snowball",
  "rent-vs-buy",
] as const;

export type CalculatorSlug = (typeof calculatorSlugs)[number];

export type CalculatorCategoryId = "home" | "grow" | "manage";

export type CalculatorDefinition = {
  slug: CalculatorSlug;
  href: `/calculators/${CalculatorSlug}`;
  name: string;
  shortName: string;
  description: string;
  subtitle: string;
  intro: string;
  llmsSummary: string;
  title: string;
  metaDescription: string;
  icon: CalculatorSlug;
  category: CalculatorCategoryId;
  related: CalculatorSlug[];
  inputs: string[];
  formula: string;
  formulaNote: string;
  assumptions: string[];
  sources: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
  ogDescription: string;
  dataNote?: {
    label: string;
    value: string;
    sourceLabel: string;
    sourceHref: string;
  };
};

export const calculatorCategories: {
  id: CalculatorCategoryId;
  title: string;
  description: string;
  slugs: CalculatorSlug[];
}[] = [
  {
    id: "home",
    title: "Plan a Home",
    description: "Estimate housing costs and compare buying with renting under your own assumptions.",
    slugs: ["mortgage", "rent-vs-buy"],
  },
  {
    id: "grow",
    title: "Save & Grow",
    description: "Explore investment growth, retirement savings, goals and net worth.",
    slugs: ["compound-interest", "retirement", "savings-goal", "net-worth"],
  },
  {
    id: "manage",
    title: "Manage Your Money",
    description: "Compare income, expenses, loans and debt payoff using the numbers you enter.",
    slugs: ["budget", "salary-hourly", "loan-payoff", "debt-snowball"],
  },
];

export const calculators: Record<CalculatorSlug, CalculatorDefinition> = {
  mortgage: {
    slug: "mortgage",
    href: "/calculators/mortgage",
    name: "Mortgage Calculator",
    shortName: "Mortgage",
    description: "Estimate your monthly payment with taxes and fees, total interest and amortization.",
    subtitle:
      "Estimate your monthly mortgage payment, including property tax, insurance, HOA and PMI, and see how your loan balance changes over time.",
    intro:
      "See your monthly payment on a fixed-rate home loan. Enter the home price, down payment, interest rate and loan term, and add taxes and fees if you want the full monthly cost.",
    llmsSummary: "Estimate monthly principal and interest, total interest and amortization.",
    title: "Mortgage Calculator — Monthly Payment & Amortization | MoneyBasis",
    metaDescription:
      "Calculate monthly mortgage principal and interest, total interest, total loan cost and an amortization schedule using your home price, down payment, rate and term.",
    icon: "mortgage",
    category: "home",
    related: ["rent-vs-buy", "savings-goal", "loan-payoff"],
    inputs: ["homePrice", "downPayment", "interestRate", "loanTerm"],
    formula: "Monthly payment = Loan × r × (1 + r)^n ÷ ((1 + r)^n − 1)",
    formulaNote:
      "Loan is the home price minus your down payment. r is your yearly interest rate divided by 12. n is the number of monthly payments, so a 30-year loan has 360. At a 0% rate, the payment is just Loan ÷ n.",
    assumptions: [
      "Property tax, home insurance, HOA fees and PMI are added only when you fill them in under Taxes, insurance & fees.",
      "Your interest rate stays the same for the whole loan. Interest is charged monthly.",
      "Every payment is made in full and on time.",
    ],
    sources: sourceLinks("mortgage", "housing"),
    faqs: [
      { question: "How does a down payment change the result?", answer: "For the same home price, a bigger down payment means you borrow less. That lowers your monthly payment and the total interest you pay. Try a few amounts to compare." },
      { question: "Can I see how each payment is split?", answer: "Yes. The Amortization schedule below the results shows how much of each payment goes to principal and to interest, and the balance left. Switch between Yearly and Monthly rows, or download the full schedule as a CSV file." },

      {
        question: "How do I calculate my monthly mortgage payment?",
        answer:
          "Use this formula: Monthly payment = Loan × r × (1 + r)^n ÷ ((1 + r)^n − 1). Loan is the amount you borrow. r is your yearly interest rate divided by 12. n is the total number of monthly payments.",
      },
      {
        question: "Does this include taxes and insurance?",
        answer:
          "The payment always includes principal and interest. Fill in the optional Taxes, insurance & fees section (property tax, home insurance, HOA and PMI) to see your full estimated monthly cost.",
      },
    ],
    ogDescription: "Monthly payment, amortization and total interest.",
  },
  "compound-interest": {
    slug: "compound-interest",
    href: "/calculators/compound-interest",
    name: "Compound Interest Calculator",
    shortName: "Compound Interest",
    description: "Explore how contributions and compound growth may affect an investment over time.",
    subtitle: "Explore how contributions and compound growth can affect an investment over time.",
    intro:
      "See how your money could grow from a starting amount plus monthly deposits. The return you enter is a guess you pick, not a promise.",
    llmsSummary:
      "Estimate investment growth using a starting amount, recurring contributions, expected return and time period.",
    title: "Compound Interest Calculator — Investment Growth | MoneyBasis",
    metaDescription:
      "Estimate how an investment may grow over time using a starting amount, recurring contributions, expected annual return and investment period.",
    icon: "compound-interest",
    category: "grow",
    related: ["retirement", "savings-goal", "net-worth"],
    inputs: ["startingBalance", "monthlyContribution", "annualReturn", "years"],
    formula: "Future value = Start × (1 + r)^n + Monthly deposit × ((1 + r)^n − 1) ÷ r",
    formulaNote:
      "Start is your initial investment. r is the monthly growth rate that matches your yearly return and compounding choice. n is the number of months. With a yearly deposit increase, the calculator adds it up month by month instead.",
    assumptions: [
      "The return is a number you choose. The default is not a forecast or a promise.",
      "The return you enter is a yearly rate before inflation. It is turned into a monthly rate based on the compounding frequency you pick: monthly rate = (1 + yearly rate ÷ times per year)^(times per year ÷ 12) − 1.",
      "You add your deposit at the end of each month. If you set a yearly contribution increase, the deposit goes up once a year.",
      "Taxes and fees are left out. If you enter inflation, the result also shows what the total would buy in today’s dollars.",
    ],
    sources: sourceLinks("compound", "investment"),
    faqs: [
      { question: "Does the result include my starting amount?", answer: "Yes. The future value includes your starting amount. Below it, you see your starting amount, your monthly contributions and the modeled growth as separate numbers." },
      { question: "Can I compare different return assumptions?", answer: "Yes. Change only the annual return and keep everything else the same. The result and chart update. Each return is a what-if, not a forecast." },

      {
        question: "How often does this calculator compound?",
        answer:
          "You choose. The Compounding frequency menu offers annually, semiannually, quarterly, monthly (the default) or daily. Deposits still go in monthly, so the calculator turns your yearly return into a matching monthly rate. At the same yearly rate, more frequent compounding gives a slightly bigger result.",
      },
    ],
    ogDescription: "See how contributions and compound growth add up.",
  },
  "salary-hourly": {
    slug: "salary-hourly",
    href: "/calculators/salary-hourly",
    name: "Salary ↔ Hourly Calculator",
    shortName: "Salary",
    description: "Convert annual salary and hourly pay and estimate federal taxes and FICA.",
    subtitle: "Convert annual and hourly compensation and explore estimated federal tax and FICA deductions.",
    intro:
      "Turn a yearly salary into an hourly rate, or the other way around, and estimate your take-home pay. It counts federal income tax, Social Security and Medicare, but not state or local taxes.",
    llmsSummary: "Convert annual and hourly compensation and estimate supported federal tax components.",
    title: "Salary to Hourly Calculator — Pay & Tax Estimate | MoneyBasis",
    metaDescription:
      "Convert salary to hourly pay or hourly pay to annual salary and estimate federal income tax and FICA using clearly stated tax-year assumptions.",
    icon: "salary-hourly",
    category: "manage",
    related: ["budget", "savings-goal", "retirement"],
    inputs: ["annualSalary", "hourlyWage", "hoursPerWeek", "filingStatus"],
    formula: "Take-home pay = Pay before tax − Pre-tax deductions − Federal income tax − Social Security − Medicare",
    formulaNote:
      "Everything is worked out for one worker over a full year, then split into monthly, every-two-weeks, weekly and hourly amounts. Federal income tax uses the brackets for the tax year you pick. It’s an estimate, not your actual paycheck withholding.",
    assumptions: [
      "The tax year is 2026 unless you pick 2025. Sources for both years are listed on the page.",
      "Only the federal standard deduction is used. Tax credits and itemized deductions are left out.",
      "State and local taxes, tax credits and a spouse’s income are left out. Married filing jointly assumes only one of you works.",
      "Social Security tax stops at the wage base: $184,500 for 2026 ($176,100 for 2025).",
      "Medicare is 1.45% of your wages, plus 0.9% on wages over $200,000 if you file single or head of household, or over $250,000 if you are married filing jointly.",
      "A traditional 401(k) lowers the pay used for income tax, but not for Social Security and Medicare. Health insurance and other pre-tax entries lower both.",
    ],
    sources: sourceLinks("irs2026", "irs2025", "ssa", "medicare"),
    faqs: [
      { question: "Can I see my pay by month, week or hour?", answer: "Yes. The main result is your monthly take-home pay. Below it, the Pay by period table shows take-home pay and pay before tax for a year, a month, every two weeks, a week and an hour." },
      { question: "Which tax year does the estimate use?", answer: "2026, unless you pick 2025 in the Tax year menu. The year you pick shows above the result, and the estimate uses that year\u2019s tax brackets, standard deduction and Social Security wage base." },

      {
        question: "Does this include state tax?",
        answer:
          "No. State and local taxes are left out. The estimate covers federal income tax plus the Social Security and Medicare taxes taken from your pay.",
      },
    ],
    ogDescription: "Hourly, annual and estimated take-home pay for tax year 2026.",
    dataNote: {
      label: "Tax year",
      value: "2026",
      sourceLabel: "Internal Revenue Service",
      sourceHref: financialSources.irs2026.url,
    },
  },
  "loan-payoff": {
    slug: "loan-payoff",
    href: "/calculators/loan-payoff",
    name: "Loan Payoff Calculator",
    shortName: "Loan Payoff",
    description: "Estimate payoff time, interest and the effect of additional payments.",
    subtitle: "Estimate how long a loan may take to repay and see how additional payments can change the result.",
    intro:
      "See how long it could take to pay off a loan and how much interest you’ll pay. Add an extra payment to see how much time and money it could save.",
    llmsSummary: "Estimate loan payoff time, interest and the impact of additional payments.",
    title: "Loan Payoff Calculator — Payoff Time & Interest | MoneyBasis",
    metaDescription:
      "Estimate how long a loan may take to repay and see how additional monthly payments can change payoff time and total interest.",
    icon: "loan-payoff",
    category: "manage",
    related: ["debt-snowball", "budget", "mortgage"],
    inputs: ["balance", "interestRate", "monthlyPayment", "extraPayment"],
    formula: "Each month:\nInterest = Balance × r\nPrincipal paid = Payment − Interest\nNew balance = Balance − Principal paid",
    formulaNote:
      "r is your yearly interest rate divided by 12. The calculator repeats this month by month until the balance reaches zero, for up to 100 years. If your payment doesn’t cover a month’s interest, the loan never gets paid off.",
    assumptions: [
      "Interest is charged each month on the balance you still owe.",
      "Extra payments go fully toward the balance, not interest. A one-time extra payment is added in the month you choose.",
      "The last payment is only what’s left to pay off the loan.",
      "Fees, paused payments and changing interest rates are left out.",
    ],
    sources: sourceLinks("mortgage", "debt"),
    faqs: [
      { question: "How do I compare an extra payment?", answer: "Keep the balance, rate and current payment the same, then enter an extra monthly payment. The result shows the time and interest you’d save, and the chart compares your current plan with the extra-payment plan." },
      { question: "Where can I see the principal paid?", answer: "Look at the Payoff schedule below the chart. It lists each payment, the principal, the interest and the balance left, with your extra payment included. Switch between Yearly and Monthly rows." },

      {
        question: "Why does it say the payment is too low?",
        answer:
          "Your monthly payment has to be more than that month’s interest. If it isn’t, the balance never goes down, so the loan never gets paid off.",
      },
    ],
    ogDescription: "Payoff time, total interest and the impact of extra payments.",
  },
  "net-worth": {
    slug: "net-worth",
    href: "/calculators/net-worth",
    name: "Net Worth Calculator",
    shortName: "Net Worth",
    description: "Compare assets and liabilities and calculate your current net worth.",
    subtitle: "Calculate net worth by subtracting total liabilities from total assets.",
    intro:
      "Your net worth is what you own minus what you owe. Turn on the projection to see how it could change, based on the growth, savings and debt payments you enter.",
    llmsSummary: "Calculate net worth from assets and liabilities.",
    title: "Net Worth Calculator — Assets & Liabilities | MoneyBasis",
    metaDescription:
      "Calculate your net worth by comparing assets and liabilities, then explore how changes in savings and debt may affect future estimates.",
    icon: "net-worth",
    category: "grow",
    related: ["retirement", "budget", "debt-snowball"],
    inputs: ["assets", "liabilities"],
    formula: "Net worth = Assets − Liabilities",
    formulaNote:
      "Assets are what you own. Liabilities are what you owe. The optional projection works month by month: assets grow and get your savings, and debts get interest and your payments. Once debts reach zero, that payment goes to your assets.",
    assumptions: [
      "Asset growth and debt interest stay at the rates you pick. They are not forecasts.",
      "Your monthly savings and debt payments stay the same every month.",
      "Inflation and taxes are left out.",
    ],
    sources: sourceLinks("netWorth"),
    faqs: [
      { question: "Should I enter home equity or home value?", answer: "Enter the full home value as an asset and the mortgage balance as a liability. If you enter equity and also list the mortgage, the debt gets counted twice." },
      { question: "Are my entries automatically saved?", answer: "No. Press Save to keep your list in this browser for next time. Nothing is uploaded. Press Forget to remove the saved copy. Sharing a link is a separate choice." },

      {
        question: "Is this a full financial plan?",
        answer:
          "No. It’s a simple snapshot, plus an optional projection. The projection shows which way things could go if your savings, returns and debt payments stay about the same.",
      },
    ],
    ogDescription: "Assets, liabilities and a private net-worth snapshot.",
  },
  budget: {
    slug: "budget",
    href: "/calculators/budget",
    name: "Monthly Budget Planner",
    shortName: "Budget",
    description: "Compare monthly income and expenses and understand your remaining cash flow.",
    subtitle: "See where your monthly money goes and how much remains after expenses.",
    intro:
      "Add up your monthly take-home pay and your bills to see how much is left over each month. It also shows where your money goes.",
    llmsSummary: "Compare monthly income and expenses and calculate remaining cash flow.",
    title: "Monthly Budget Planner — Income & Expense Calculator | MoneyBasis",
    metaDescription:
      "Build a simple monthly budget, compare income and expenses, calculate remaining cash flow and see your spending breakdown.",
    icon: "budget",
    category: "manage",
    related: ["savings-goal", "debt-snowball", "salary-hourly", "net-worth"],
    inputs: ["monthlyIncome", "expenseCategories"],
    formula: "Left over each month = Take-home income − Expenses\nShare left over = Left over each month ÷ Take-home income",
    formulaNote:
      "Expenses are all your spending categories added up. The share left over can’t be worked out when income is zero. Money left over isn’t savings until you actually set it aside.",
    assumptions: [
      "Income is your take-home pay, after taxes.",
      "Every category is a monthly amount. For a yearly bill, divide it by 12 first.",
      "Bills are counted for the month as a whole, not by the day they’re due.",
    ],
    sources: sourceLinks("budget"),
    faqs: [
      { question: "How do I enter a yearly bill?", answer: "Divide the yearly amount by 12 and enter that as a monthly amount. For example, a $1,200 yearly bill becomes $100 a month." },
      { question: "Does money left over mean I have saved it?", answer: "No. Left over is your income minus the expenses you entered. It only becomes savings when you move it into savings." },

      {
        question: "What does the share of income left over measure?",
        answer:
          "It’s the amount left over divided by your income. It isn’t a savings rate, because money left over only becomes savings when you set it aside.",
      },
    ],
    ogDescription: "Monthly income, expenses and how much is left over each month.",
  },
  retirement: {
    slug: "retirement",
    href: "/calculators/retirement",
    name: "Retirement Calculator",
    shortName: "Retirement",
    description: "Estimate retirement savings based on contributions, time and return assumptions.",
    subtitle: "Explore how your savings could change between now and retirement under different assumptions.",
    intro:
      "See how much you could have saved by the time you retire, and how long it might last. The results are estimates based on your numbers, not promises.",
    llmsSummary: "Estimate future retirement savings based on contributions, time and return assumptions.",
    title: "Retirement Calculator — Estimate Future Savings | MoneyBasis",
    metaDescription:
      "Estimate retirement savings using your age, current balance, contributions, retirement age and expected-return assumptions.",
    icon: "retirement",
    category: "grow",
    related: ["compound-interest", "savings-goal", "net-worth"],
    inputs: ["currentAge", "retirementAge", "currentSavings", "monthlyContribution", "annualReturn"],
    formula: "Each month before retirement: New balance = Balance × (1 + r) + Monthly contribution\nMonthly income estimate = Savings at retirement × Withdrawal rate ÷ 12",
    formulaNote:
      "r is your expected yearly return divided by 12. The withdrawal rate is a planning number you choose, not guaranteed income. Your spending is entered in today’s dollars, grown with inflation until you retire, then raised once a year.",
    assumptions: [
      "You keep contributing every month until your retirement age. If you set a yearly contribution increase, your contribution goes up once a year.",
      "The expected return is a number you choose. It is not a prediction of what markets will do.",
      "After you retire, the calculator uses your expected return or 5% a year, whichever is lower. That’s a planning choice, not a forecast.",
      "Withdrawals are shown up to your life expectancy, which is 90 unless you change it.",
      "Social Security, pensions and taxes are left out.",
      "Inflation raises your spending target. The balances on the chart are in future dollars, not today’s dollars.",
    ],
    sources: sourceLinks("retirement"),
    faqs: [
      { question: "What do the two monthly amounts mean?", answer: "The first is your estimated savings at retirement times your withdrawal rate, divided by 12. The second is the monthly spending you entered, grown with inflation to your retirement age. Comparing them gives a rough check. Neither one is guaranteed." },
      { question: "Can I change the retirement age?", answer: "Yes. A later retirement age gives you more years to contribute and fewer years of withdrawals before your life expectancy. An earlier age does the opposite." },

      {
        question: "What is the 4% rule for retirement?",
        answer:
          "The 4% rule comes from the 1998 Trinity Study. It found that taking out 4% of your savings in the first year, then raising that amount with inflation, lasted through many past 30-year retirements with a mix of stocks and bonds. It’s a rule of thumb from history, not a promise.",
      },
    ],
    ogDescription: "Estimate your future retirement savings.",
  },
  "savings-goal": {
    slug: "savings-goal",
    href: "/calculators/savings-goal",
    name: "Savings Goal Calculator",
    shortName: "Savings Goal",
    description: "Estimate how much to save each month toward a financial goal.",
    subtitle: "Estimate the monthly savings that may reach a target under the assumptions you enter.",
    intro:
      "Find out how much to save each month to reach a goal by a set date. It counts what you’ve already saved and the growth rate you choose.",
    llmsSummary: "Estimate the monthly savings needed to reach a specified financial goal.",
    title: "Savings Goal Calculator — Monthly Savings Planner | MoneyBasis",
    metaDescription:
      "Estimate how much you may need to save each month to reach a target amount based on your current savings, time horizon and return assumption.",
    icon: "savings-goal",
    category: "grow",
    related: ["compound-interest", "budget", "retirement"],
    inputs: ["goalAmount", "currentSavings", "years", "annualReturn"],
    formula: "Future gap = Goal − Current savings × (1 + r)^n\nMonthly deposit = Future gap ÷ Growth factor (or $0 if the gap is $0 or less)\nGrowth factor = ((1 + r)^n − 1) ÷ r; at r = 0, use n",
    formulaNote:
      "First, the calculator grows what you’ve already saved. Then it finds the deposit, made at the end of each month, that covers the gap left over. r is your expected yearly return divided by 12. n is the number of months.",
    assumptions: [
      "Growth is added monthly, and the return stays the same the whole time. It’s a number you choose, not a forecast.",
      "Any money you’ve already saved earns the same return as your new deposits.",
      "Taxes, fees and inflation are left out.",
    ],
    sources: sourceLinks("savings", "compound"),
    faqs: [
      { question: "What if I have already saved part of the goal?", answer: "Enter that amount in Already saved. The calculator starts from that balance and works out the monthly deposit for the rest." },
      { question: "What happens if I change the time available?", answer: "Change Years to target and the monthly amount updates. More time usually means a smaller deposit. Set the expected return to 0% to see what you’d need without any growth." },

      {
        question: "What if I already have enough?",
        answer:
          "If what you’ve saved today can grow to the goal on its own at the return you entered, the monthly amount is $0. If your balance already meets the goal, the result says so.",
      },
    ],
    ogDescription: "Monthly savings needed to reach a specific goal.",
  },
  "debt-snowball": {
    slug: "debt-snowball",
    href: "/calculators/debt-snowball",
    name: "Debt Snowball Calculator",
    shortName: "Debt Snowball",
    description: "Create an estimated debt payoff schedule based on balance-first repayment.",
    subtitle:
      "Organize debts from smallest balance to largest and estimate a snowball payoff schedule.",
    intro:
      "List your debts and how much you can pay each month to see when you could be debt-free. Compare the snowball method with the avalanche method.",
    llmsSummary: "Estimate a debt payoff schedule using the debt snowball method.",
    title: "Debt Snowball Calculator — Debt Payoff Planner | MoneyBasis",
    metaDescription:
      "Organize debts from smallest balance to largest and estimate a debt snowball payoff schedule using your balances, rates and monthly payment budget.",
    icon: "debt-snowball",
    category: "manage",
    related: ["loan-payoff", "budget", "net-worth"],
    inputs: ["debts", "monthlyBudget", "payoffMethod"],
    formula: "Each month:\n1. Interest is added to every debt you still owe.\n2. Required minimum payments are reserved for every debt.\n3. The rest of your budget goes to the first debt in your payoff order.\n4. If that debt is paid off, the leftover money moves to the next debt in the same month.",
    formulaNote:
      "Snowball puts the debt with the smallest starting balance first. Avalanche puts the highest interest rate (APR) first; if two rates match, the smaller balance goes first. Every debt gets its minimum payment before any extra money follows the order.",
    assumptions: [
      "Each debt’s minimum payment stays the same until it’s paid off. It’s never more than what you still owe.",
      "Your monthly budget is the total you can pay toward all your debts each month.",
      "Your budget has to cover all the minimum payments before a plan can be worked out.",
      "The plan runs for up to 50 years.",
    ],
    sources: sourceLinks("debt"),
    faqs: [
      { question: "How do I compare snowball and avalanche?", answer: "When both plans pay off, the result shows the interest you’d pay with the other method next to your own. To compare the payoff order and time too, keep the same debts and budget and switch the Payoff method." },
      { question: "Why is my budget too low?", answer: "Your monthly budget has to cover every minimum payment. It also has to be more than the interest your debts add each month, or the balances keep growing. Raise the budget or check your minimums." },

      {
        question: "How does the debt snowball method work?",
        answer:
          "You pay the minimum on every debt and put any extra money toward the smallest balance. When that debt is gone, its payment rolls into the next smallest debt.",
      },
    ],
    ogDescription: "Smallest-balance-first payoff plan and debt-free timeline.",
  },
  "rent-vs-buy": {
    slug: "rent-vs-buy",
    href: "/calculators/rent-vs-buy",
    name: "Rent vs Buy Calculator",
    shortName: "Rent vs Buy",
    description: "Compare estimated long-term outcomes of buying versus renting and investing.",
    subtitle: "Compare two financial scenarios using your own assumptions.",
    intro:
      "Compare where you could end up if you buy a home or keep renting and invest the difference. The answer depends on your numbers, and neither choice wins for everyone.",
    llmsSummary: "Compare estimated financial outcomes of renting and buying under selected assumptions.",
    title: "Rent vs Buy Calculator — Compare Long-Term Costs | MoneyBasis",
    metaDescription:
      "Compare estimated long-term financial outcomes of renting versus buying using home price, mortgage rate, rent, appreciation and investment-return assumptions.",
    icon: "rent-vs-buy",
    category: "home",
    related: ["mortgage", "compound-interest", "savings-goal"],
    inputs: ["homePrice", "downPayment", "interestRate", "monthlyRent", "years"],
    formula: "If you buy = Home value − Selling costs − Loan balance + Buyer’s investments\nIf you rent = Renter’s investments",
    formulaNote:
      "Both start with the same cash. The buyer spends it on the down payment and closing costs; the renter invests it. Each month, whoever spends less invests the difference. Investments grow at your yearly return divided by 12.",
    assumptions: [
      "Closing costs start at 3% of the home price. You can change this.",
      "Property tax, home insurance and maintenance start at the yearly dollar amounts you enter. The defaults are about 1.2%, 0.5% and 1.0% of the home price. They are planning numbers, not your local tax rate.",
      "Those three costs rise each year at the same rate as the home’s value.",
      "The home’s value grows smoothly at the yearly appreciation rate you enter. Rent goes up once a year by the rent increase you enter.",
      "The loan has the fixed term you choose. Mortgage payments stop once it’s paid off.",
      "Selling costs (6% of the sale price by default) come out of the buyer’s result.",
      "Appreciation, rent increases and investment returns are numbers you choose, not forecasts.",
      "PMI, tax deductions and moving costs are left out.",
    ],
    sources: sourceLinks("mortgage", "housing"),
    faqs: [
      { question: "Why can “Buying pulls ahead” show a year after my stay?", answer: "The calculator looks at least 30 years ahead, or longer if your stay is longer. It shows the first year buying comes out ahead, which can be after you plan to move, and the lead can switch back later. The two main numbers still show only the year you plan to stay." },
      { question: "What does renting plus investing mean?", answer: "The renter invests the cash a buyer would spend up front. Then, in any month renting costs less than owning, the renter invests the difference too. It all grows at the investment return you choose." },

      {
        question: "Is it better to rent or buy a home?",
        answer:
          "It depends on home prices, rates, rent, how long you stay and investment returns. This calculator compares what a buyer would walk away with after selling to what a renter would have invested, using your numbers. Those numbers are guesses, not predictions.",
      },
    ],
    ogDescription: "Compare long-term renting and buying costs using your assumptions.",
  },
};

export const calculatorList = calculatorSlugs.map((slug) => calculators[slug]);

export type CalculatorFilter = "home" | "investing" | "retirement" | "budgeting" | "debt";

export function getCalculator(slug: string) {
  if (isCalculatorSlug(slug)) return calculators[slug];
  return null;
}

export function isCalculatorSlug(slug: string): slug is CalculatorSlug {
  return calculatorSlugs.some((item) => item === slug);
}

export function relatedCalculators(slug: CalculatorSlug) {
  return calculators[slug].related.map((item) => calculators[item]);
}
