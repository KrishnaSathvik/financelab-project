import type { GuideContent } from '../types';
import { money as m } from '../numbers';
export const retirementGuide: GuideContent = {
slug:'four-percent-rule',title:'The 4% Rule: Origins, Inflation and Retirement Risk',seoTitle:'The 4% Rule: Origins, Inflation and Retirement Risk',description:'Learn how the 4% rule works, where it came from (Bengen and Trinity), how inflation and sequence risk affect it, and what a simple retirement calculator can’t show.',summary:'Tell the first-year math apart from a withdrawal plan and the risk of running out.',intro:'Multiplying your savings by 4% is easy. Knowing what that means over a long retirement is harder. You need a withdrawal rule, a time frame and a sense of what past research can’t tell you.',takeaway:'The classic 4% rule takes 4% of your starting balance in year one, then raises that dollar amount with inflation. That differs from taking 4% of what’s left each year. Neither rule promises your money will last.',category:'Retirement',relatedCalculator:'retirement',calculatorAssociations:['retirement','compound-interest','budget'],reviewedAt:'2026-12-10',relatedGuides:['how-much-do-i-need-to-retire','nominal-vs-real-return','compound-interest'],ogHeadline:'What the 4% rule actually describes',ogSubheadline:'A first withdrawal, inflation and an uncertain path.',fixtureIds:['retirement'],
sections:[
{id:'first-year',heading:'Start with the first-year math',body:`A withdrawal rate is the share of your savings you take out each year. With $750,000 at retirement, 4% is $30,000 in year one, or $2,500 a month.

Under the classic rule, 4% is based on your balance when you retire. The table shows 3%, 4% and 5% as examples, not advice or odds of success. Taxes and fees are not taken out.`,exhibits:['retirement-rates']},
{id:'origins',heading:'Where the 4% rule came from',body:`In October 1994, William P. Bengen studied past U.S. stock and mid-term Treasury returns, plus inflation. He tested a first-year withdrawal that then rose with inflation. His work made 4% the well-known starting point for a retirement of about thirty years.

In 1998, Philip L. Cooley, Carl M. Hubbard and Daniel T. Walz published the Trinity study. It tested stock and bond mixes, several withdrawal rates and periods of fifteen to thirty years. Like Bengen, it raised withdrawals with inflation. It left out taxes and trading costs.

Both studies looked back at history. Past success is not a promise or your personal odds.`,sources:['bengen','bengenText','trinity']},
{id:'example',heading:'Rule A: set the first amount, then add inflation',body:`Start with $750,000 and take $30,000 in year one. With 3% inflation each year, year two is $30,900 and year three is $31,827. Each amount is last year’s times 1.03.

This rule never recalculates 4% of your balance. Spending keeps rising with prices, even if your savings fall. So a later withdrawal can be a much bigger share of what’s left.

The timeline below shows what the rule asks for, not what your savings can pay.`,exhibits:['retirement']},
{id:'current-percentage',heading:'Rule B: take a share of what’s left',body:`Another rule takes 4% of whatever your balance is each year: $24,000 from $600,000, or $36,000 from $900,000.

Now your spending follows your savings up and down. After a market drop, the amount may not cover your bills. You never empty the account, but the income may not be enough. Extras like a spending floor or cap need their own rules.`},
{id:'sequence-risk',heading:'Why the order of returns matters',body:`Here’s a made-up two-year example with no inflation, fees or taxes. You start with $100,000 and take out $10,000 at the end of each year, after that year’s return. One path gains 20% then loses 20%. The other has the same returns in reverse.

Path one: $100,000 grows to $120,000, and the withdrawal leaves $110,000. A 20% loss cuts it to $88,000. The next withdrawal leaves $78,000.

Path two: a 20% loss leaves $80,000, and the withdrawal leaves $70,000. A 20% gain brings it to $84,000. The next withdrawal leaves $74,000.

Without withdrawals, both paths end at $96,000, because 1.2 × 0.8 equals 0.8 × 1.2. With withdrawals, they end $4,000 apart. Early losses leave fewer dollars for the recovery. This is sequence risk. It’s a simple demo, not a test of the 4% rule.`,exhibits:['sequence']},
{id:'allocation-and-horizon',heading:'Your mix and time frame matter',body:`A longer retirement means more withdrawals and more market risk. Your stock and bond mix shapes the ups and downs, which one steady return can’t show.

Inflation adds pressure. A rule tied to prices may ask for more dollars just when your investments are down. A high average return doesn’t prove every year can be funded.`},
{id:'tax-fees-and-flexibility',heading:'Taxes and fees come out too',body:`What you withdraw isn’t always what you can spend. Taxes depend on your accounts and situation. Investment and advice fees take money out too. Examples that skip them aren’t after-tax, after-fee promises.`,sources:['fees']},
{id:'other-income',heading:'Social Security and other income',body:`Social Security and pensions are separate from your savings withdrawals. A budget can show how much spending they cover. Social Security’s own tools give personal estimates. MoneyBasis does not calculate them.

In MoneyBasis, your desired spending drives the withdrawals. If you enter only the gap left after other income, note that. The tool won’t add benefits for you. And cutting spending in a model is easier than cutting real bills.`,sources:['socialSecurityPlanning']},
{id:'moneybasis-model',heading:'What the MoneyBasis calculator does',body:`While you save, your balance grows monthly at your annual return divided by twelve, with contributions at month end. Your withdrawal rate is applied to the projected nest egg, in future dollars, for a first-year estimate.

You enter desired spending in today’s dollars. The tool raises it with inflation before and during retirement. That spending, not the withdrawal rate, drives the drawdown.

Example: age 30 to 65, $25,000 saved, $800 a month, a 7% return, no contribution increases, 3% inflation and $4,000 a month in today’s dollars. The projected nest egg is ${m('retirement.nest')}. The 4% monthly amount is ${m('retirement.monthly')}. Spending at retirement, after inflation, is ${m('retirement.need')}.

After you retire, the model uses your return or 5%, whichever is lower. That cap is a planning choice, not a guarantee. The model leaves out changing returns, sequence risk, taxes, fees, Social Security and pensions.`},
{id:'reading-status',heading:'How to read the result',body:`“Savings last through age 90” means money is left at the ending age you entered, not that it can never run out. “Savings run out around age 84” means the balance hit zero before that age, given your inputs.

Trying other returns or spending shows how sensitive the plan is. The results are not odds of success. They show one scenario, not many past paths.`},
],exercise:'Enter age 30, retirement at 65, ending age 90, $25,000 saved, $800 monthly contributions, 0% contribution increase, 7% annual return, 3% inflation, $4,000 desired monthly spending in today’s dollars and a 4% withdrawal rate. Compare the first-year estimate with inflated spending. Then change only the rate, then only spending, to see what each controls.',
};
