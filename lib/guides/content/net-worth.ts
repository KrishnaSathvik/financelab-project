import type { GuideContent } from '../types';
export const netWorthGuide: GuideContent = {
slug:'net-worth',title:'How to Calculate Your Net Worth',seoTitle:'How to Calculate Your Net Worth',description:'Build a dated snapshot of assets minus debts, keep your home’s full value separate from the mortgage and see why net worth isn’t spendable cash.',summary:'List what you own and what you owe without counting home equity twice.',intro:'Net worth is a snapshot: what you own minus what you owe on the same date. It’s more useful when you can still see the values, whose assets they are and how easily they turn into cash.',takeaway:'Count your home at its full value as an asset. List the mortgage separately as a debt. If you enter only your equity and then subtract the mortgage too, you count the debt twice.',category:'Financial Basics',relatedCalculator:'net-worth',calculatorAssociations:['net-worth','budget','rent-vs-buy'],reviewedAt:'2026-12-10',relatedGuides:['monthly-budget','rent-vs-buy-costs','compound-interest'],ogHeadline:'What you own, minus what you owe',ogSubheadline:'A dated snapshot with assets and debts kept separate.',fixtureIds:['net-worth'],
sections:[
{id:'snapshot',heading:'Pick a date and stick to one scope',body:`Net worth = total assets − total liabilities. Investor.gov’s balance-sheet method starts with that list. Both sides need to cover the same person or household on the same date. Comparing today’s mortgage balance with a home value from years ago muddies the result.

For a household, count shared assets and debts once, at their full amounts. For one person, use the same ownership share throughout, and note how shared debts are split. Owning part of an asset doesn’t settle who is legally responsible for a joint debt.

The result is a summary, not a credit score or a judgment. A negative number just means the debts you entered are larger than your assets on that date. What it means for you depends on things one number can’t show, like your asset mix, income and payments.`,sources:['netWorth']},
{id:'inventory',heading:'List assets and debts separately',body:`Assets can include cash, bank accounts, investments, retirement accounts, property, vehicles and other things with a value you can reasonably support. Pick a way to value them that fits your purpose. A car’s purchase price, insurance replacement value and resale value are three different numbers.

Liabilities include mortgages, credit cards, student loans, car loans, personal loans and other debts. Enter what you owe, not your monthly payment. Using the payment instead badly understates the debt.

You can often read cash and investment values straight off your statements. Property and other assets need estimates. Note where each number came from and when. Then, when you update, you can tell a real change from a new estimate.`},
{id:'example',heading:'Example: full home value, separate mortgage',body:`On one date, you list $12,000 in cash, $45,000 in investments and a home worth $300,000. Total assets are $357,000. With a $240,000 mortgage as a separate debt and no other debts, net worth is $117,000.

The home adds $60,000 of equity to that total: $300,000 minus $240,000. The other $57,000 comes from cash and investments. The chart shows assets and debts on the same scale, with the difference shown as net worth.

Now say you entered only the $60,000 of equity as the home’s value and still listed the $240,000 mortgage. The home would wrongly count as −$180,000. Using the full value avoids that double subtraction. An equity-only method would have to leave out the matching mortgage. The mistake is mixing the two.`,exhibits:['net-worth']},
{id:'liquidity',heading:'Net worth is not cash',body:`Cash is ready to spend. Home equity and other assets can take time, a sale or a new loan to reach. Retirement money may have access limits and tax costs. So two households with the same net worth can have very different amounts on hand for a bill due today.

The snapshot uses the values you enter, before any selling costs or taxes. It may not match the cash you’d have if you sold everything. Values for a home or private asset can also be far less certain than a checking balance.

A monthly budget shows whether money coming in covers money going out. Net worth shows what’s left after debts at one moment. Doing well on one doesn’t fix a gap in the other.`},
{id:'projection',heading:'Keep the projection separate from today’s math',body:`Today’s snapshot is simple subtraction. MoneyBasis’s optional future view is a projection based on assumptions you pick. It applies one return rate to all assets combined and one interest rate to all debts combined. Monthly savings and debt payments come from outside the snapshot.

That setup is simple on purpose. A house, a cash account and a retirement fund may not earn the same return. A mortgage and a credit card may not charge the same rate. One rate per side works for a rough scenario. It isn’t a forecast for each investment or a schedule for each loan.

Monthly savings are added after growth. Debt payments are capped at the balance plus interest. Once debts are paid off, leftover debt-payment money goes into assets. With all rates and contributions at zero, the example stays at $117,000. That check shows the projection isn’t extra wealth you already have.`},
{id:'update',heading:'Explain changes before you judge them',body:`A later snapshot can change because of new savings, investment gains or losses, debt paydown, spending from assets, new borrowing or a new value estimate. A higher number doesn’t prove you’re saving more. Moving money between your own accounts can shift category totals without changing net worth at all.

Use the same scope and valuation method each time so snapshots are easier to compare. If you change the method, note it next to the number. The calculator can’t check ownership, values or whether your list is complete. It accurately sums what you enter, within its stated model.

So read three things together: the net amount, the assets and debts behind it, and how much is truly cash or close to it. Together, they tell you more than the headline alone.`},
],exercise:'Enter $357,000 in assets and $240,000 in debts to get the $117,000 snapshot. In the optional projection, set growth, debt interest, monthly savings and debt paydown to zero. Every future snapshot then stays at today’s value. Then change one projection setting at a time. Keep today’s snapshot separate from the future scenario.',
};
