import { money as m, percent as pct } from "./numbers";
import type { GuideSection } from "./types";
import { planningPresentations } from "./presentation-planning";

export type CalloutTone = "info" | "example" | "caution";

export type GuideCalloutData = {
  tone: CalloutTone;
  body: string;
};

export type GuideFormulaData = {
  title: string;
  expression: string;
  symbols: { symbol: string; meaning: string }[];
};

export type GuideComparisonColumn = {
  title: string;
  kicker?: string;
  points: string[];
};

export type GuideMetric = {
  label: string;
  value: string;
};

export type GuideExampleData = {
  kicker?: string;
  title: string;
  setup?: string[];
  metrics: GuideMetric[];
};

export type GuideDefinitionData = {
  term: string;
  expansion?: string;
  body: string;
};

export type GuideChecklistData = {
  title?: string;
  steps: string[];
};

export type GuideSectionPresentation = {
  kicker?: string;
  definitions?: GuideDefinitionData[];
  formula?: GuideFormulaData;
  comparison?: { columns: GuideComparisonColumn[] };
  example?: GuideExampleData;
  callouts?: GuideCalloutData[];
  checklist?: GuideChecklistData;
};

export type GuideOpening = {
  id: string;
  heading: string;
  kicker?: string;
  comparison?: { columns: GuideComparisonColumn[] };
};

export type GuidePresentation = {
  opening?: GuideOpening;
  sections: Record<string, GuideSectionPresentation>;
  exercise: {
    steps: string[];
    notice?: string;
  };
};

export const guidePresentations: Record<string, GuidePresentation> = {
  "apr-vs-apy": {
    opening: {
      id: "four-rates",
      heading: "Four rates that look alike but mean different things",
      comparison: {
        columns: [
          {
            title: "Note rate",
            kicker: "Borrowing",
            points: ["The interest charged on what you still owe", "Sets your regular loan payment"],
          },
          {
            title: "APR",
            kicker: "Borrowing",
            points: ["The yearly cost of borrowing, more broadly", "Can include some fees and charges"],
          },
          {
            title: "APY",
            kicker: "Deposits",
            points: ["What a savings account earns in a year", "Compounding is already built in"],
          },
          {
            title: "Investment return",
            kicker: "Scenario",
            points: ["A rate you pick for a “what if”", "Not a bank promise or a forecast"],
          },
        ],
      },
    },
    sections: {
      borrowing: {
        definitions: [
          {
            term: "APR",
            expansion: "Annual Percentage Rate",
            body: "A standard way to show what a loan costs. It can include interest plus some extra loan fees.",
          },
        ],
        callouts: [
          {
            tone: "info",
            body: "A mortgage’s APR can be higher than its note rate. That’s because APR can include extra loan fees the note rate leaves out.",
          },
        ],
      },
      "deposit-yield": {
        definitions: [
          {
            term: "APY",
            expansion: "Annual Percentage Yield",
            body: "What a savings account earns in a year. Compounding is already included, using the bank’s own rules.",
          },
        ],
        formula: {
          title: "What you really earn in a year",
          expression: "APY = (1 + a/k)^k − 1",
          symbols: [
            { symbol: "a", meaning: "the yearly rate before compounding" },
            { symbol: "k", meaning: "how many times it compounds each year" },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "12% a year, compounded monthly",
          setup: ["$10,000 deposit", "12% yearly rate before compounding", "Compounds every month"],
          metrics: [
            { label: "Stated rate", value: "12.00%" },
            { label: "Monthly rate", value: "1.00%" },
            { label: "What you earn in a year", value: pct("apy.effective12") },
          ],
        },
        callouts: [
          {
            tone: "example",
            body: `A 5% APY is not the same as 5% compounded monthly. To match a 5% APY with monthly compounding, enter about ${pct("apy.nominal5", 6)}.`,
          },
        ],
      },
      "investment-return": {
        callouts: [
          {
            tone: "caution",
            body: "An investment rate is just a “what if” guess. If you copy a past or advertised return with different compounding, you change what it means for a full year.",
          },
        ],
      },
      "field-check": {
        kicker: "Before you copy a rate",
        checklist: {
          title: "Match the rate to the right box",
          steps: [
            "First, name what it’s for: a loan, a savings account or an investment.",
            "Check if the rate already includes fees or compounding.",
            "Make sure the time period and compounding match the calculator box.",
          ],
        },
      },
    },
    exercise: {
      steps: [
        "Enter $10,000, no monthly deposits, one year and 5% with yearly compounding. You get $10,500.",
        "Switch to monthly compounding but keep 5%. Notice that the result changes.",
        "Now enter the monthly rate shown above. You’ll land close to the same yearly result. Rounding can cause a tiny gap.",
      ],
      notice: "Once you convert the rate the right way, the yearly result stays about the same.",
    },
  },
  "mortgage-amortization": {
    sections: {
      "rate-and-timing": {
        callouts: [
          {
            tone: "info",
            body: "The note rate sets the interest in your loan contract. If you use the APR instead, your monthly payment will come out wrong.",
          },
        ],
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "$320,000 loan at 6.5%",
          setup: ["$400,000 home", "$80,000 down payment", "6.5% fixed note rate", "360 monthly payments"],
          metrics: [
            { label: "Monthly loan payment", value: m("mortgage.payment") },
            { label: "Interest in month 1", value: m("mortgage.firstInterest") },
            { label: "Loan paid down in month 1", value: m("mortgage.firstPrincipal") },
            { label: "Total interest", value: m("mortgage.totalInterest") },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "Enter a $400,000 price, $80,000 down, a 6.5% note rate and a 30-year term.",
        "Leave taxes, insurance, HOA and PMI at zero to match the example. Compare the first payment with year 20.",
        "Next, change only the term to 15 years. Last, add your own estimates for other home costs.",
      ],
    },
  },
  "compound-interest": {
    sections: {
      frequency: {
        formula: {
          title: "How much $1 grows in a year",
          expression: "(1 + a/k)^k",
          symbols: [
            { symbol: "a", meaning: "the yearly rate as a decimal (5% = 0.05)" },
            { symbol: "k", meaning: "how many times it compounds each year" },
          ],
        },
      },
      "lump-sum": {
        example: {
          kicker: "Example A",
          title: "One deposit, compounded once a year",
          setup: ["$10,000 to start", "Nothing added later", "5% a year", "10 years"],
          metrics: [
            { label: "Contributions", value: "$10,000.00" },
            { label: "Ending value", value: m("compound.lump") },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "$10,000 plus $500 each month",
          setup: ["$10,000 to start", "$500 added at the end of each month", "7% a year, compounded monthly", "20 years"],
          metrics: [
            { label: "Contributed", value: m("compound.contributed") },
            { label: "Growth", value: m("compound.growth") },
            { label: "Final value", value: m("compound.total") },
            { label: "Today’s dollars at 3% inflation", value: m("compound.real") },
          ],
        },
      },
      "zero-and-negative": {
        callouts: [
          {
            tone: "example",
            body: `Put in $1,000 and lose 12% a year, compounded monthly. After one year you have ${m("compound.loss")}. Compounding doesn’t turn a loss into a gain.`,
          },
        ],
      },
    },
    exercise: {
      steps: [
        "Enter $10,000 to start, $500 a month, 7% a year, monthly compounding, 20 years, 0% contribution increase and 3% inflation.",
        "Compare the final value with what you put in and with the inflation-adjusted result. Then set the return to 0% and keep the deposits.",
        "As a separate check, try $1,000 plus $100 a month for one year.",
      ],
    },
  },
  "how-much-to-save": {
    sections: {
      example: {
        kicker: "Worked example",
        example: {
          title: "$12,000 goal with $3,000 already saved",
          setup: ["$9,000 still needed", "No growth"],
          metrics: [
            { label: "12 months", value: "$750.00 / month" },
            { label: "24 months", value: "$375.00 / month" },
            { label: "36 months", value: "$250.00 / month" },
          ],
        },
      },
      "include-growth": {
        example: {
          title: "Then allow growth",
          setup: ["$50,000 goal", "$5,000 saved", "4% a year", "48 months"],
          metrics: [
            { label: "Monthly deposit needed", value: m("savings.deposit") },
            { label: "New money you add", value: m("savings.new") },
            { label: "Growth", value: m("savings.growth") },
          ],
        },
      },
      "three-states": {
        comparison: {
          columns: [
            { title: "Already there", points: ["You already have the full amount or more"] },
            { title: "Growth gets you there", points: ["You’re short today, but growth alone reaches the goal in time"] },
            { title: "Deposits needed", points: ["Even with growth, you’ll still be short by the deadline"] },
          ],
        },
        callouts: [
          {
            tone: "example",
            body: `Say $9,000 grows 12% a year, compounded monthly. That high rate is just for show. After a year you have ${m("savings.growthFunded")}. You need no deposits, but you haven’t reached the goal yet.`,
          },
        ],
      },
    },
    exercise: {
      steps: [
        "Enter a $12,000 goal, $3,000 saved, 0% return and one year. Then change only the time to two and three years.",
        "Next, try $50,000, $5,000 saved, 4% return and four years.",
        "Compare the deposit it shows with what your budget can really spare.",
      ],
    },
  },
  "nominal-vs-real-return": {
    sections: {
      "two-units": {
        formula: {
          title: "Value in today’s dollars",
          expression: "F ÷ (1 + i)^t",
          symbols: [
            { symbol: "F", meaning: "the future dollar amount" },
            { symbol: "i", meaning: "the yearly inflation rate you assume" },
            { symbol: "t", meaning: "years" },
          ],
        },
      },
      "exact-rate": {
        formula: {
          title: "Exact real return",
          expression: "(1 + nominal) ÷ (1 + inflation) − 1",
          symbols: [
            { symbol: "nominal", meaning: "your actual return for the period" },
            { symbol: "inflation", meaning: "how much prices rose in the same period" },
          ],
        },
        callouts: [
          {
            tone: "info",
            body: `Say your money grows 7% while prices rise 3%. Your exact real return is ${pct("real.rate")}. Just doing 7% minus 3% is only a rough guess.`,
          },
        ],
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "One account, two views",
          setup: ["$10,000 to start", "7% growth a year", "3% inflation every year", "10 years"],
          metrics: [
            { label: "Future dollars", value: m("real.nominal") },
            { label: "What it buys in today’s dollars", value: m("real.value") },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "In the Compound Interest calculator, enter $10,000, no monthly deposit, 7%, yearly compounding, ten years and 3% inflation.",
        "Compare the plain dollar result with the inflation-adjusted one.",
        "Then change only inflation. The account total stays the same, but what it can buy changes.",
      ],
    },
  },
  "salary-vs-hourly": {
    sections: {
      "gross-conversion": {
        formula: {
          title: "Hourly pay before taxes",
          expression: "yearly salary ÷ paid weeks ÷ hours per week",
          symbols: [
            { symbol: "paid weeks", meaning: "weeks you actually get paid for" },
            { symbol: "hours", meaning: "hours you work in each paid week" },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "$30 an hour",
          setup: ["$30 per hour", "40 hours per paid week", "52 paid weeks"],
          metrics: [
            { label: "Yearly pay before taxes", value: "$62,400.00" },
            { label: "Monthly average", value: "$5,200.00" },
            { label: "Every two weeks (26)", value: "$2,400.00" },
            { label: "Twice a month (24)", value: "$2,600.00" },
          ],
        },
      },
      "tax-2026": {
        example: {
          title: "2026 federal tax estimate",
          setup: ["$75,000 in wages", "Single filer", "Basic standard deduction", "No pretax deductions"],
          metrics: [
            { label: "Taxable income", value: m("salary.taxableIncome") },
            { label: "Federal income tax", value: m("salary.federalTax") },
            { label: "Social Security", value: m("salary.socialSecurity") },
            { label: "Medicare", value: m("salary.medicare") },
            { label: "Estimated take-home pay", value: m("salary.netAnnual") },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "For the pay example, pick hourly mode, $30, 40 hours and 52 paid weeks.",
        "For the tax example, pick salary mode, $75,000, single and 2026. Set deductions to zero.",
        "Then add a $10,000 traditional 401(k) and $2,000 in qualifying health deductions. Look at each tax line, not just take-home pay.",
      ],
    },
  },
  "gross-vs-net-pay": {
    sections: {
      "pay-layers": {
        comparison: {
          columns: [
            { title: "Gross wages", points: ["Your pay before anything is taken out"] },
            { title: "Federal taxable income", points: ["Your wages minus qualifying pretax amounts and the standard deduction"] },
            { title: "FICA wages", points: ["Wages for Social Security and Medicare can differ from federal wages"] },
            { title: "Estimated take-home pay", points: ["What’s left after federal income tax, your FICA share and the deductions you entered"] },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "Same $75,000 worker with deductions",
          setup: ["$10,000 traditional 401(k)", "$2,000 in qualifying health deductions"],
          metrics: [
            { label: "Taxable income", value: m("deductions.taxableIncome") },
            { label: "Federal tax", value: m("deductions.federalTax") },
            { label: "Social Security", value: m("deductions.socialSecurity") },
            { label: "Medicare", value: m("deductions.medicare") },
            { label: "Estimated take-home pay", value: m("deductions.netAnnual") },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "In the Salary Calculator, enter $75,000, single and 2026. Add a $10,000 traditional 401(k) and a $2,000 qualifying health deduction.",
        "Add up deductions, federal tax, Social Security, Medicare and take-home pay. The total should equal your gross pay.",
        "For a real budget that matches your bill dates, use the amounts on your actual paychecks.",
      ],
    },
  },
  "net-worth": {
    sections: {
      snapshot: {
        formula: {
          title: "Net worth",
          expression: "total assets − total liabilities",
          symbols: [
            { symbol: "assets", meaning: "everything you own on a given day" },
            { symbol: "liabilities", meaning: "everything you owe on that same day" },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "Count the full home value, then the mortgage",
          setup: ["$12,000 cash", "$45,000 investments", "$300,000 home", "$240,000 mortgage"],
          metrics: [
            { label: "Assets", value: "$357,000.00" },
            { label: "Liabilities", value: "$240,000.00" },
            { label: "Net worth", value: "$117,000.00" },
            { label: "Home equity", value: "$60,000.00" },
          ],
        },
        callouts: [
          {
            tone: "caution",
            body: "Don’t enter only your home equity and then subtract the mortgage too. That counts the debt twice.",
          },
        ],
      },
      liquidity: {
        comparison: {
          columns: [
            { title: "Easy to spend", points: ["Cash and money you can use right away"] },
            { title: "Hard to spend", points: ["Home equity and other things that may need time, a sale or a new loan to use"] },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "Enter $357,000 in assets and $240,000 in debts. The result is $117,000.",
        "In the optional projection, set growth, debt interest, monthly savings and debt paydown to zero. Every future year then matches today.",
        "Now change one projection setting at a time. Keep in mind that today’s number is real and the future is a guess.",
      ],
    },
  },
  "monthly-budget": {
    sections: {
      example: {
        kicker: "Worked example",
        example: {
          title: "Assign $500 of the remainder",
          setup: ["$5,000 take-home income", "$1,500 housing", "$2,200 other expenses"],
          metrics: [
            { label: "Left before savings", value: "$1,300.00" },
            { label: "Share left over", value: "26%" },
            { label: "After $500 transfer", value: "$800.00" },
            { label: "Savings rate", value: "10%" },
          ],
        },
        callouts: [
          {
            tone: "info",
            body: "That first $1,300 was just room left in your plan. It doesn’t mean $1,300 actually went into savings.",
          },
        ],
      },
    },
    exercise: {
      steps: [
        "Enter $5,000 income, $1,500 housing and $2,200 other expenses. Check that $1,300 is left.",
        "Add a $500 savings category. Check that $800 is left over each month (16% of income).",
        "Compare that with the 10% savings rate. Then add costs that don’t come every month, spread out as a monthly amount.",
      ],
    },
  },
  "savings-rate-vs-cash-flow": {
    sections: {
      example: {
        kicker: "Worked example",
        comparison: {
          columns: [
            { title: "Unplanned cash", kicker: "26%", points: ["$1,300 left", "No money set aside for savings yet"] },
            { title: "Left after saving", kicker: "16%", points: ["$800 left", "$500 now has a clear job"] },
            { title: "Savings rate", kicker: "10%", points: ["$500 ÷ $5,000", "Counts the money you moved to savings, not leftover cash"] },
          ],
        },
      },
      denominators: {
        example: {
          title: "Two other ways to measure it",
          setup: ["$8,000 monthly pay before taxes", "$400 you put into retirement", "$500 saved from take-home pay", "$200 your employer adds"],
          metrics: [
            { label: "Your saving ÷ gross pay", value: "11.25%" },
            { label: "With employer money ÷ $8,200", value: "13.41%" },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "Use the $5,000 budget example. Add or remove the $500 savings transfer.",
        "Watch the leftover cash change. Then work out the savings rate on its own, using the same take-home pay.",
        "If you count paycheck or employer retirement money, write down what you’re dividing and what you’re dividing by. Then compare percentages.",
      ],
    },
  },
  "debt-snowball-vs-avalanche": {
    sections: {
      priority: {
        comparison: {
          columns: [
            {
              title: "Snowball",
              kicker: "Smallest balance first",
              points: ["Keep paying every minimum", "Send extra money to the smallest starting balance"],
            },
            {
              title: "Avalanche",
              kicker: "Highest rate first",
              points: ["Keep paying every minimum", "Send extra money to the highest interest rate"],
            },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "Three debts and $800 per month",
          setup: ["$4,200 at 19.9%, $120 minimum", "$3,500 at 12%, $110 minimum", "$11,000 at 6.5%, $265 minimum"],
          metrics: [
            { label: "Both methods", value: "26 months" },
            { label: "Snowball interest", value: m("debt.snowballInterest") },
            { label: "Avalanche interest", value: m("debt.avalancheInterest") },
          ],
        },
        callouts: [
          {
            tone: "info",
            body: "Paying off in the same number of months doesn’t mean paying the same interest.",
          },
        ],
      },
    },
    exercise: {
      steps: [
        "Enter the three balances, rates and minimums from the example. Use an $800 monthly budget.",
        "Switch only the method. Compare the first month’s payments, when each debt is paid off and total interest.",
        "Then change only the budget. This shows what paying more does, apart from changing the order.",
      ],
    },
  },
  "loan-prepayments": {
    sections: {
      example: {
        kicker: "Worked example",
        example: {
          title: "$10,000 at 12%, paying $300",
          setup: ["$10,000 balance", "12% a year, so 1% a month", "$300 payment"],
          metrics: [
            { label: "Interest in month 1", value: "$100.00" },
            { label: "Loan paid down in month 1", value: "$200.00" },
            { label: "Payoff", value: "41 months" },
            { label: "Total interest", value: m("loan.300Interest") },
          ],
        },
      },
      "extra-payment": {
        comparison: {
          columns: [
            { title: "$300 / month", points: ["41 months", `Interest ${m("loan.300Interest")}`] },
            { title: "$400 / month", points: ["29 months", `Interest ${m("loan.400Interest")}`] },
          ],
        },
        callouts: [
          {
            tone: "example",
            body: `In this example, the bigger payment clears the loan 12 months sooner. It saves ${m("loan.saved")} in interest.`,
          },
        ],
      },
    },
    exercise: {
      steps: [
        "Enter a $10,000 balance, 12% yearly rate and a $300 monthly payment. Set the one-time extra to zero.",
        "Compare no monthly extra with $100 extra each month. Look at the first two payments and the last one.",
        "Then try a $100 regular payment. It only covers the interest, so the balance never drops.",
      ],
    },
  },
  "four-percent-rule": {
    sections: {
      "first-year": {
        kicker: "The basic math",
        example: {
          title: "4% of $750,000 in year one",
          metrics: [
            { label: "First-year withdrawal", value: "$30,000.00" },
            { label: "Per month", value: "$2,500.00" },
          ],
        },
      },
      origins: {
        kicker: "Where it came from",
        comparison: {
          columns: [
            { title: "Bengen 1994", points: ["Set a first withdrawal, then raise it with inflation", "Looked at past markets over about 30 years"] },
            { title: "Trinity 1998", points: ["Tested several withdrawal rates over 15–30 years", "Left out taxes and trading costs"] },
          ],
        },
      },
      example: {
        kicker: "Policy A",
        example: {
          title: "Set the first percentage, then adjust the dollars",
          setup: ["$750,000 portfolio", "$30,000 taken out in year 1", "3% inflation every year"],
          metrics: [
            { label: "Year 2", value: "$30,900.00" },
            { label: "Year 3", value: "$31,827.00" },
          ],
        },
        callouts: [
          {
            tone: "info",
            body: "This approach doesn’t take 4% of the new balance each year. Spending rises with prices, even if your savings drop.",
          },
        ],
      },
      "current-percentage": {
        kicker: "Policy B",
        comparison: {
          columns: [
            { title: "Policy A", points: ["A percentage of your starting balance", "Later amounts rise with inflation"] },
            { title: "Policy B", points: ["A percentage of your balance each year", "Spending goes up and down with the balance"] },
          ],
        },
      },
      "sequence-risk": {
        callouts: [
          {
            tone: "caution",
            body: "With no withdrawals, both made-up return paths end at $96,000. With withdrawals, they end differently. Early losses leave less money to bounce back later.",
          },
        ],
      },
      "moneybasis-model": {
        example: {
          title: "What the retirement calculator actually does",
          setup: ["Age 30 to 65", "$25,000 saved", "$800 a month", "7% return", "3% inflation", "$4,000 a month needed, in today’s dollars"],
          metrics: [
            { label: "Estimated savings at 65", value: m("retirement.nest") },
            { label: "4% per month", value: m("retirement.monthly") },
            { label: "Spending at retirement", value: m("retirement.need") },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "Enter age 30, retire at 65, plan to age 90, $25,000 saved, $800 a month, 0% contribution increase, 7% return and 3% inflation. Add $4,000 monthly spending in today’s dollars and a 4% withdrawal rate.",
        "Compare the 4% estimate with your spending goal after inflation.",
        "Change only the withdrawal rate. Then change only your spending goal. See which result each one moves.",
      ],
    },
  },
  "rent-vs-buy-costs": {
    sections: {
      "same-resources": {
        kicker: "Same money, two paths",
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "See the math with every rate at zero",
          setup: ["$120,000 home", "20% down", "Ten-year loan with no interest", "$800 rent", "Every other cost and return set to zero"],
          metrics: [
            { label: "Year 1 buyer", value: "$33,600.00" },
            { label: "Year 1 renter", value: "$24,000.00" },
            { label: "Year 11 buyer", value: "$129,600.00" },
            { label: "Year 11 renter", value: "$24,000.00" },
          ],
        },
        callouts: [
          {
            tone: "caution",
            body: "These costs are left incomplete on purpose. This isn’t a real market. Zero rates just make the math easy to follow.",
          },
        ],
      },
    },
    exercise: {
      steps: [
        "Match the zero-rate example: $120,000 price, 20% down, ten-year term and $800 rent. Set every cost and growth box to zero.",
        "Compare staying 1, 10 and 11 years. Then change only rent to $1,000 or $400 for one year. See which side invests the monthly difference.",
        "Swap the zeros for your own estimates to see your real situation.",
      ],
    },
  },
};

Object.assign(guidePresentations, planningPresentations);

export function presentationFor(slug: string): GuidePresentation {
  const presentation = guidePresentations[slug];
  if (!presentation) throw new Error(`Missing guide presentation: ${slug}`);
  return presentation;
}

export function sectionPresentation(slug: string, section: GuideSection): GuideSectionPresentation {
  return presentationFor(slug).sections[section.id] ?? {};
}
