import { money as m, whole as w, count as n } from "./numbers";
import type { GuidePresentation } from "./presentation";

/** Presentation overlays for the planning guides in content/planning.ts. */
export const planningPresentations: Record<string, GuidePresentation> = {
  "how-much-house-can-i-afford": {
    sections: {
      "full-cost": {
        formula: {
          title: "Full monthly housing cost",
          expression: "Total = principal & interest + tax ÷ 12 + insurance ÷ 12 + PMI + HOA",
          symbols: [
            { symbol: "Principal & interest", meaning: "The loan payment itself" },
            { symbol: "PMI", meaning: "Usually charged when the down payment is under 20%" },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "10% down, 6.5% for 30 years",
          setup: ["Housing limit about $2,800 a month", "Tax 1.2% a year", "Insurance $1,800 a year"],
          metrics: [
            { label: "$300,000 home", value: `${m("afford.total300")} / month` },
            { label: "$350,000 home", value: `${m("afford.total350")} / month` },
            { label: "$400,000 home", value: `${m("afford.total400")} / month` },
          ],
        },
      },
      limits: {
        callouts: [{ tone: "caution", body: "Closing costs, moving costs and repairs come on top of the down payment. Keep an emergency fund after you buy." }],
      },
    },
    exercise: {
      steps: [
        "Enter a $350,000 price, $35,000 down, 6.5% for 30 years, $4,200 tax, $1,800 insurance and $131.25 PMI.",
        "Check the total against the example.",
        "Change the price until the total matches the housing amount your own budget allows.",
      ],
    },
  },
  "15-vs-30-year-mortgage": {
    sections: {
      example: {
        kicker: "Worked example",
        example: {
          title: "$320,000 loan, principal and interest only",
          setup: ["30 years at 6.5%", "15 years at 5.75%"],
          metrics: [
            { label: "30-year payment", value: m("mortgage.payment") },
            { label: "15-year payment", value: m("term.pay15") },
            { label: "15-year total interest", value: w("term.int15") },
          ],
        },
      },
      "middle-option": {
        callouts: [{ tone: "info", body: `Paying ${m("term.pay15")} a month on the 30-year loan clears it in ${n("term.months30x")} months, with the option to drop back to the required payment in a tight month.` }],
      },
    },
    exercise: {
      steps: [
        "Enter a $400,000 home, $80,000 down and 6.5% for 30 years. Note the payment and total interest.",
        "Switch to 15 years at 5.75% and compare.",
        "In the loan payoff calculator, add an extra monthly payment to the 30-year loan to match the 15-year amount.",
      ],
    },
  },
  "how-much-do-i-need-to-retire": {
    sections: {
      target: {
        formula: {
          title: "Savings target",
          expression: "Target = (yearly spending − yearly Social Security and pension) ÷ withdrawal rate",
          symbols: [
            { symbol: "Withdrawal rate", meaning: "The share of savings taken out in the first year, such as 4%" },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "Age 35, $50,000 saved, $1,000 a month",
          setup: ["7% yearly return", "3% inflation", "Retire at 65"],
          metrics: [
            { label: "Projected savings (today’s dollars)", value: w("retireNeed.nestToday") },
            { label: "Target at 4% (today’s dollars)", value: w("retireNeed.target4") },
          ],
        },
      },
      limits: {
        callouts: [{ tone: "caution", body: "This is a planning estimate. Taxes, fees and uneven market returns can change the result. Check it again each year." }],
      },
    },
    exercise: {
      steps: [
        "Enter age 35, retirement at 65, $50,000 saved, $1,000 a month, 7% return, $3,000 monthly need, 3% inflation and a 4% withdrawal rate.",
        "Raise the monthly saving or the retirement age until the plan covers your spending.",
      ],
    },
  },
  "emergency-fund": {
    sections: {
      "how-many-months": {
        comparison: {
          columns: [
            { title: "Closer to 3 months", points: ["Steady job", "Two incomes", "Skills that are easy to hire for"] },
            { title: "Closer to 6 months or more", points: ["Self-employed or one income", "People depend on you", "Long job searches in your field"] },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "$9,600 target with $2,000 saved",
          setup: ["$3,200 of essential bills", "No interest assumed"],
          metrics: [
            { label: "12 months", value: `${m("emergency.dep12")} / month` },
            { label: "24 months", value: `${m("emergency.dep24")} / month` },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "List your essential monthly bills in the budget calculator and note the total.",
        "In the savings goal calculator, enter three times that total, what you have saved, a 0% return and one year.",
        "Try two years and compare the monthly deposit.",
      ],
    },
  },
  "50-30-20-budget": {
    sections: {
      "the-rule": {
        comparison: {
          columns: [
            { title: "50% needs", points: ["Housing and utilities", "Groceries and transportation", "Insurance and minimum debt payments"] },
            { title: "30% wants", points: ["Dining out and hobbies", "Travel", "Subscriptions"] },
            { title: "20% saving", points: ["Emergency fund", "Retirement from take-home pay", "Extra debt payments"] },
          ],
        },
      },
      example: {
        kicker: "Worked example",
        example: {
          title: "$5,000 take-home pay",
          setup: ["Needs run $400 over the guide"],
          metrics: [
            { label: "Needs", value: "$2,900" },
            { label: "Wants", value: "$1,350" },
            { label: "Saving", value: "$750" },
          ],
        },
      },
    },
    exercise: {
      steps: [
        "Enter your take-home pay in the budget calculator.",
        "Add Needs, Wants, and Savings and extra debt payments with your real amounts.",
        "Compare each with 50%, 30% and 20% of your pay, then split the lines into real categories.",
      ],
    },
  },
  "credit-card-minimum-payments": {
    sections: {
      example: {
        kicker: "Worked example",
        example: {
          title: "$5,000 at 22% APR",
          setup: ["Fixed monthly payment", "No new purchases"],
          metrics: [
            { label: "$100 a month", value: `${n("card.months100")} months · ${w("card.interest100")} interest` },
            { label: "$150 a month", value: `${n("card.months150")} months · ${w("card.interest150")} interest` },
            { label: "$250 a month", value: `${n("card.months250")} months · ${w("card.interest250")} interest` },
          ],
        },
      },
      "other-options": {
        callouts: [{ tone: "caution", body: "A balance transfer only helps if you can clear most of the balance before the promotional rate ends. Count the transfer fee." }],
      },
    },
    exercise: {
      steps: [
        "Enter a $5,000 balance, 22% interest and a $100 monthly payment in the loan payoff calculator.",
        "Add $50 or $150 as an extra monthly payment and compare the payoff time and interest.",
        "Enter your own card balance, rate and the payment you can really make.",
      ],
    },
  },
};
