import type { GuideContent } from '../types';
import { money as m } from '../numbers';
export const debtGuides: GuideContent[] = [
{
slug:'debt-snowball-vs-avalanche',title:'Debt Snowball vs Debt Avalanche',seoTitle:'Debt Snowball vs Debt Avalanche: Worked Comparison',description:'Compare two ways to pay down debt using the same monthly budget, minimum payments and same-month rollover, with a verified three-debt example.',summary:'See how the order of extra payments differs from payoff dates and interest costs.',intro:'Snowball and avalanche are two ways to aim extra debt payments. To compare them fairly, keep the debts and the monthly budget the same. Change only the order.',takeaway:'Both methods keep paying every minimum. Snowball targets the smallest starting balance first. Avalanche targets the highest rate first. Your monthly budget, and whether you stick with the plan, also matter.',category:'Debt',relatedCalculator:'debt-snowball',calculatorAssociations:['debt-snowball','loan-payoff','budget'],reviewedAt:'2026-12-10',relatedGuides:['credit-card-minimum-payments','loan-prepayments','apr-vs-apy'],ogHeadline:'Two priorities, one debt budget',ogSubheadline:'Minimums, rollover and the cost of payment order.',fixtureIds:['debt-snowball','debt-avalanche'],
sections:[
{id:'priority',heading:'Two ways to aim extra money',body:`The snowball method sends extra money to the smallest balance first. You keep making the required payments on your other debts. The avalanche method sends extra money to the highest interest rate first. The CFPB’s debt worksheet explains both methods and why people pick each one.

In MoneyBasis, snowball goes by starting balance, smallest first. Avalanche goes by rate, highest first. If two rates tie, the smaller balance goes first. Any ties left keep the order you entered. The order is set once, at the start, not re-sorted every month.

A clear rule means two plans with the same name always send extra money to the same place. Neither order lets you skip the minimums on your other debts.`,sources:['debt']},
{id:'shared-budget',heading:'Minimums come out of one monthly budget',body:`Your monthly debt budget is the total for all your listed debts. It is not extra money on top of each minimum. Each month, MoneyBasis adds interest first. Then it sets aside each debt’s minimum, capped at what that debt owes plus interest. The rest goes out in your chosen order.

If a debt is paid off before its share runs out, the leftover moves to the next debt that same month. Otherwise part of your budget would sit unused, making the plan slower. In the last month, the plan pays only what’s needed. Unused budget isn’t counted as an extra debt payment.

A budget below your total minimums won’t work with either method. Putting one debt first doesn’t excuse missing the others’ required payments. The calculator rejects a budget that’s too small instead of inventing a plan that works.`},
{id:'example',heading:'Example: three debts and $800 a month',body:`Say you have a credit card with $4,200 at 19.9% and a $120 minimum. You also have a personal loan with $3,500 at 12% and a $110 minimum. And you have a car loan with $11,000 at 6.5% and a $265 minimum. The minimums total $495. That leaves $305 of the $800 budget for extra payments at the start.

Snowball sends that first extra money to the personal loan. Avalanche sends it to the credit card. Both keep paying the car loan minimum. Each yearly rate is fixed and divided by 12, and payments come after each month’s interest. Neither plan adds new charges, fees or missed payments.

Both methods pay off these debts in 26 months. Snowball costs ${m('debt.snowballInterest')} in interest. Avalanche costs ${m('debt.avalancheInterest')}. So the same number of months does not mean the same cost. The final partial payments differ.`,exhibits:['debt']},
{id:'payoff-order',heading:'Which debt you target vs. which ends first',body:`Priority says where extra money goes. Payoff order is when each balance actually hits zero. A lower-priority debt can still finish early through its own minimum payments. So the payoff timeline can differ from the priority list.

The tables below show both for the example, plus the first month’s payments. MoneyBasis tracks each debt by its own ID. That way, paying off one doesn’t erase another with the same name.

On a real statement, the minimum may change as the balance changes. This example keeps each minimum fixed, except that the final amount due is capped. Keep that in mind when you compare it with a real account.`,exhibits:['debt-snowball','debt-avalanche']},
{id:'cost-and-behavior',heading:'Cost vs. sticking with it',body:`Paying the highest rate first cuts your exposure to that rate sooner. In this fixed-rate, fixed-budget example, avalanche costs less interest. But the math can’t tell which plan a given person will stick with. Income changes, other bills and motivation all play a part.

Snowball focuses on closing smaller balances, which can show progress sooner with some debt lists. It doesn’t promise the first account always closes faster. And the calculator can’t measure motivation.

Comparing methods with different budgets hides the effect of the order. A bigger monthly payment can matter more than a small change in order. So compare both methods on the same budget first. Then, separately, test a budget change you could keep up.`},
{id:'limits',heading:'Where the plan stops matching your debt',body:`The calculator assumes fixed rates, no new borrowing, no fees and regular monthly payments. It does not model promo rates ending, daily credit-card interest, variable rates, late-payment rules or settlements. It also skips how a lender splits payments across several balances on one account.

If a payment doesn’t cover the interest, the balance can grow. A simulation that stops is not the same as a payoff. MoneyBasis caps this plan at 600 months. It tells you whether the debts are paid off or still owed at that point.

Payoff dates are estimates in calendar months, not payoff quotes from your lender. The tool shows how your budget, order, interest and balances relate under one clear set of assumptions.`},
],exercise:'Enter the three balances, rates and minimums from the example with an $800 total monthly budget. Switch only the method. Compare first-month payments, each debt’s payoff month and total interest. Then change the budget on its own. This shows the effect of paying more apart from the effect of changing the order.',
},
{
slug:'loan-prepayments',title:'Extra Loan Payments: How Principal, Interest and Payoff Change',seoTitle:'Extra Loan Payments: Principal, Interest and Payoff',description:'Compare $300 and $400 monthly payments on a $10,000 loan at 12%, including the first payments, final partial payment and interest saved.',summary:'Follow an extra payment through the balance, later interest and the final payoff.',intro:'An extra principal payment does more than lower today’s balance. It also lowers the amount that later interest is charged on. That can shorten your loan.',takeaway:'In a fixed-rate monthly model, paying down principal sooner means less interest later. The last payment is capped at what’s still owed. A payment at or below the monthly interest works differently.',category:'Debt',relatedCalculator:'loan-payoff',calculatorAssociations:['loan-payoff','debt-snowball','mortgage'],reviewedAt:'2026-12-10',relatedGuides:['debt-snowball-vs-avalanche','mortgage-amortization','apr-vs-apy'],ogHeadline:'What an extra $100 changes',ogSubheadline:'A loan balance, two payment paths and a partial final payment.',fixtureIds:['loan-300','loan-400'],
sections:[
{id:'monthly-ledger',heading:'Each payment has an interest part and a principal part',body:`MoneyBasis uses a simple monthly model. Interest equals the starting balance times the yearly rate divided by 12. Then the payment is applied. The part that pays down principal is the payment minus that month’s interest. The ending balance becomes next month’s starting balance.

The order matters. In the model, an extra payment made at month end doesn’t undo interest already charged that month. It lowers the balance for the months after. This is the same principal-and-interest split used in mortgage amortization. Real loan contracts can have different timing rules.`,sources:['mortgage']},
{id:'example',heading:'Example: $10,000 at 12%, paying $300',body:`A 12% yearly rate divided by 12 is 1% a month. First-month interest is $100. So a $300 payment cuts principal by $200, leaving $9,800. Month-two interest is $98. The next $300 payment cuts principal by $202, leaving $9,598.

The loan is paid off after 41 monthly payments, including a smaller final payment. Total interest is ${m('loan.300Interest')}. The math keeps full precision and rounds only for display. A lender that rounds differently or uses other payment dates may show a slightly different balance.`,exhibits:['loan-ledger-300']},
{id:'extra-payment',heading:'Add $100 a month and see what changes',body:`With a $400 payment, first-month interest is still $100, since both plans start with the same balance. Now $300 goes to principal, and the balance drops to $9,700. Month-two interest is $97. Then $303 goes to principal, and the balance becomes $9,397.

The bigger payment pays off the loan in 29 months, with ${m('loan.400Interest')} of interest. Compared with paying $300, that’s 12 fewer months and ${m('loan.saved')} less interest under these assumptions. You save because the balance shrinks sooner. The interest rate doesn’t change.

Both lines drop to zero after each payoff. A line that reaches zero shows the balance is paid off. A line that just stops at the tool’s time limit does not.`,exhibits:['loan-ledger-400','loan-comparison','loan']},
{id:'partial-and-one-time',heading:'Monthly extras vs. one-time extras',body:`A monthly extra raises your payment starting in the first month. A one-time extra is added only in the month you pick, after that month’s interest. If the debt is already paid off by then, there’s nothing left for it to go to.

The last payment is capped at the principal left plus that month’s interest. You don’t pay the full regular amount when you owe less. That’s why total paid isn’t always the monthly payment times the number of months.

In this fixed-rate model, a one-time payment made earlier usually saves more interest than the same amount paid later. That’s because it lowers more of the monthly starting balances. But the tool doesn’t weigh the value of keeping cash for other needs or uses. The schedule is only one part of that bigger choice.`},
{id:'non-amortizing',heading:'When a payment doesn’t lower the balance',body:`On a $10,000 balance at 1% a month, a $100 payment covers first-month interest exactly. If the rate and payment stay the same, principal never falls. A payment below $100 doesn’t cover all the interest. In this model, unpaid interest is added to the debt, so the balance grows. That’s called negative amortization.

This kind of result isn’t a zero-month payoff. It isn’t a payoff date far in the future, either. It means the payment doesn’t pay down the debt enough under these assumptions. An extra payment can change what happens later. That’s why the full monthly ledger and the loan’s status matter.

MoneyBasis also caps a single-loan plan at 1,200 months. A debt still owed at that point is reported as past the limit, not repaid. This time limit is a different thing from a payment that can’t pay down the loan.`},
{id:'contract-limits',heading:'Check your loan contract',body:`A real lender may use daily interest, different due dates, fees, prepayment rules or its own way of applying extra money. Money you send early might be treated as a future payment unless the servicer applies it the way you meant. The monthly model can’t know those contract rules.

Recasting a mortgage can change its payment after you pay down principal. Refinancing creates a new loan. This comparison keeps the current rate and base monthly payment the same. It doesn’t price those options or their fees.

A payoff month in the model is a planning date. The exact amount to close your account on a given day comes from your lender’s payoff quote. Keeping that in mind lets the two lines show how extra payments work without promising an exact result.`,sources:['housing','recast']},
],exercise:'Enter a $10,000 balance, a 12% yearly rate and a $300 regular monthly payment. Set the one-time extra to zero. Compare no monthly extra with a $100 monthly extra. Look at the first two payments and the last one. Then try a $100 regular payment to see where payments only cover interest.',
},
];
