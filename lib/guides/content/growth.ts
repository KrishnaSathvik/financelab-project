import type { GuideContent } from '../types';
import { money as m, percent as pct } from '../numbers';
export const growthGuides: GuideContent[] = [
{
  slug:'compound-interest',title:'Compound Interest: Growth, Contributions and Inflation',seoTitle:'Compound Interest: Growth, Contributions and Inflation',description:'See how much of a balance comes from your deposits and how much from compound growth, how compounding frequency works, and what a future balance buys in today’s dollars.',summary:'See what you put in, what growth adds and what future dollars can buy.',intro:'A growing balance has two sources: money you add, and growth on money already invested. Splitting them apart makes a compounding example far more useful than one big future number.',takeaway:'Contributions are cash you put in. Growth depends on the assumed rate and timing. A smooth growth curve shows one scenario, not the path a real investment will take.',category:'Saving & Investing',relatedCalculator:'compound-interest',calculatorAssociations:['compound-interest','savings-goal','retirement'],reviewedAt:'2026-12-10',relatedGuides:['nominal-vs-real-return','apr-vs-apy','how-much-to-save'],ogHeadline:'What makes an account grow?',ogSubheadline:'Contributions, compound growth and buying power.',fixtureIds:['compound-lump','compound-monthly','compound-zero','compound-loss'],
  sections:[
    {id:'principal-and-growth',heading:'Compounding needs money that stays invested',body:`Principal is the money you start with. If you leave the interest in the account, later interest is earned on both the principal and the earlier interest. Investor.gov calls this compound interest. The same math is often used to model reinvested investment returns. But calling it “interest” doesn’t make market returns fixed.

Regular contributions are different. They raise your balance because you add new cash. To see growth alone, subtract your starting amount and all later contributions from the final value. Counting deposits as gains makes the return look bigger than it was.

Timing matters too, because money can’t grow before it arrives. A deposit at the start of a month gets one more month of growth than one at the end. MoneyBasis adds contributions at month end: first the opening balance grows, then the deposit goes in.`,sources:['compound']},
    {id:'frequency',heading:'How often interest compounds',body:`The MoneyBasis calculator takes a nominal annual rate and a compounding frequency: annually, semiannually, quarterly, monthly or daily. If the annual rate as a decimal is a, and it compounds k times a year, the effective yearly growth factor is (1 + a/k)^k.

Monthly deposits still happen monthly, whatever frequency you pick. The model turns your choice into a matching monthly growth factor, (1 + a/k)^(k/12). That keeps deposit timing steady and keeps the same effective yearly yield. It’s a modeling choice, not a claim about when your bank pays interest.

A quoted effective yearly yield already includes compounding. If you enter it as a nominal rate with monthly compounding, it gets compounded twice. The APR/APY guide shows how to convert it. Changing the frequency doesn’t create extra return. With the same nominal rate, it just changes your yield assumption.`,sources:['apy']},
    {id:'lump-sum',heading:'Example A: one deposit, compounded yearly',body:`Start with $10,000, add nothing more, and assume a 5% nominal annual rate compounded yearly for ten years. The math is $10,000 × 1.05^10, which gives ${m('compound.lump')}. You put in $10,000; the rest is modeled growth.

That math says nothing about how markets will do. It only shows what happens if the rate holds every year. Real investments can lose money, swing from year to year and charge costs. The result is also in future dollars, before any adjustment for inflation.`},
    {id:'example',heading:'Example B: add $500 at the end of each month',body:`Now start with $10,000, add $500 a month for twenty years, and assume a 7% nominal annual return compounded monthly. The monthly rate is 0.07 ÷ 12. Each deposit has a different amount of time to grow. The first one grows for 239 more months. The last one doesn’t grow at all before the end.

You put in ${m('compound.contributed')} in total: the first $10,000 plus 240 deposits of $500. The final modeled value is ${m('compound.total')}. Of that, ${m('compound.growth')} is growth. The chart keeps these three apart so you can see what your deposits did.

With 3% yearly inflation, divide the final balance by 1.03^20. In today’s dollars, it’s worth ${m('compound.real')}. This is another view of the same balance, not extra money to add on top.`,exhibits:['compound'],sources:['inflation']},
    {id:'zero-and-negative',heading:'Example C: try a zero return',body:`Start with $1,000, add $100 at the end of each month, and assume zero return for one year. You end with $2,200, and all of it is your own money. This test shows what your saving does on its own. It’s handy when your goal date is fixed.

Negative returns stay negative in MoneyBasis. A $1,000 lump sum with no deposits and a −12% nominal annual return compounded monthly becomes ${m('compound.loss')} after one year. That’s a loss; the tool doesn’t round it up to zero. The yearly loss isn’t exactly 12% because the monthly losses compound.

Deposits can push your final balance above your starting balance even when growth is negative. Compare the ending value with your total contributions to tell those cases apart.`},
    {id:'fees-and-uncertainty',heading:'Fees change the picture',body:`Fees take out money that would have stayed invested. That shrinks your balance and the base for future growth. MoneyBasis doesn’t subtract fund fees, advice fees, trading fees or taxes. If the return you enter is already after some costs, make a note of it. A return before costs and one after costs are different scenarios.`,sources:['fees']},
    {id:'using-the-curve',heading:'How to read the curve',body:`The curve assumes a steady return, your chosen deposit timing and no withdrawals. Optional contribution increases start after each full year. Raising contributions means more cash from you, not better returns. The inflation view uses one steady rate. It doesn’t predict what your own household will spend.

A smooth curve has no market crashes, recoveries or missed deposits. Trying lower and higher rates shows how sensitive the result is, but it doesn’t give you odds. When money goes in or out along the way, the order of returns can also change the result, even with the same average. The retirement guide shows this with a worked example.

A good reading order is: what you put in, then assumed growth, then buying power. That shows which part you control and which part depends on uncertain inputs.`},
  ],exercise:'Enter $10,000 to start, $500 a month, a 7% nominal annual return, monthly compounding, 20 years, 0% contribution increase and 3% inflation. Compare the final value with your total contributions and the inflation-adjusted result. Then set the return to 0% and leave deposits alone. Separately, try the $1,000 + $100/month one-year test.',
},
{
  slug:'how-much-to-save',title:'How Much to Save Each Month for a Specific Goal',seoTitle:'How Much to Save Monthly for a Specific Goal',description:'Work out a monthly deposit from your goal, current savings and deadline. Learn the difference between achieved today, growth-funded and deposits required.',summary:'Start with the gap, then see how time and an assumed return change the deposit.',intro:'A monthly savings number answers one question: how much do you need to add, and how often, to reach a set amount by a set date?',takeaway:'Your monthly deposit depends on the target, what you’ve already saved, the time left and the assumed growth. A zero deposit can mean growth is expected to close the gap. It doesn’t always mean the goal is funded today.',category:'Saving & Investing',relatedCalculator:'savings-goal',calculatorAssociations:['savings-goal','compound-interest','budget'],reviewedAt:'2026-12-10',relatedGuides:['monthly-budget','compound-interest','nominal-vs-real-return'],ogHeadline:'Turn a goal into monthly deposits',ogSubheadline:'The gap, the deadline and the growth assumption.',fixtureIds:['savings-zero-1','savings-zero-2','savings-zero-3','savings-growth','savings-growth-funded'],
  sections:[
    {id:'define-the-goal',heading:'Name the goal and the money set aside for it',body:`A goal needs an amount and a deadline. Existing savings means money set aside for this goal, not every balance you have. The same cash can’t fully fund two goals at once. A regular savings plan turns the gap that’s left into a steady transfer amount.`,sources:['savings']},
    {id:'example',heading:'Start with a zero-return example',body:`Say your goal is $12,000 and you’ve already set aside $3,000. The gap is $9,000. At zero return, divide the gap by the number of monthly deposits. Twelve months needs $750 a month. Twenty-four needs $375. Thirty-six needs $250.

This isn’t a savings rule for you. It’s math for one goal. If $750 doesn’t fit your budget, the plan isn’t affordable yet. You can change the deadline, the goal or the money set aside. None of those count on markets to fill the gap.

MoneyBasis uses monthly periods with deposits at month end. So a one-year plan means twelve deposits, with none before the start. Your real paydays or transfer dates may not line up, so check the monthly estimate against your calendar.`,exhibits:['savings-zero']},
    {id:'include-growth',heading:'Then let your savings grow',body:`With an assumed return, first find what your current savings will grow to. Next, find how much of the goal is still missing at the deadline. Your monthly deposit fills that gap, taking into account how long each deposit stays invested.

Take a $50,000 goal, $5,000 already saved, four years and a 4% nominal annual return divided by twelve. The exact answer shows as ${m('savings.deposit')} a month. Over forty-eight deposits, you add ${m('savings.new')}, and modeled growth adds ${m('savings.growth')}. With the first $5,000, that reaches the $50,000 goal.

The chart and the engine both use the exact, unrounded deposit. A real transfer rounded to cents may land slightly above or below the goal. Fees, taxes and different transfer timing can change the result more.`,exhibits:['savings']},
    {id:'three-states',heading:'Achieved today, growth-funded or deposits required',body:`“Achieved today” is about your current balance: your savings already meet or beat the goal. It doesn’t mean the balance can’t fall, or that the price of what you’re buying won’t change.

“Growth-funded” is different. You’re below the goal today, but your balance is expected to reach it with no more deposits. For example, $9,000 at a 12% nominal annual return compounded monthly becomes ${m('savings.growthFunded')} after a year. That beats a $10,000 goal. The monthly deposit is zero under that assumption, but the goal isn’t funded today. The 12% return is only a teaching number, not a suggested expectation.

“Deposits required” means your projected balance still leaves a gap. A negative return can widen that gap and make growth negative. It can even call for deposits when the goal is already met today. That’s because “funded now” and “funded at the deadline” are different questions. MoneyBasis keeps these cases apart instead of calling every zero-deposit result “already there.”`},
    {id:'nominal-target',heading:'Your goal is in future dollars',body:`MoneyBasis doesn’t raise your goal for inflation. If you enter $12,000, it aims for $12,000 at the deadline, even with a positive return. Return is how fast your savings grow. Inflation is how fast the cost of what you want grows.

If your goal is in today’s dollars, turn it into a future amount first. For example, $10,000 in today’s buying power becomes ${m('real.target')} after ten years at 3% inflation. Enter that future amount as the goal if those are your assumptions. Don’t adjust it for inflation a second time.

The price of a specific item can change faster or slower than general inflation. The conversion is a scenario, not a price quote. Shorter deadlines also leave less time to recover from a loss, which a steady-rate projection can’t show.`,sources:['inflation']},
    {id:'affordability',heading:'Check the deposit against your budget',body:`The deposit is only half the plan. Your monthly budget shows the money you have to fund it. If the savings transfer is already listed as an outflow in your budget, don’t subtract it again from what’s left over.

The goal calculator assumes deposits stay at the solved amount and the return holds. It doesn’t check account rules, guarantee results, pick a product or set money aside for you. Comparing the zero-return case with the growth case shows how much you’re counting on growth. Checking your real balance and time left later shows whether the plan still fits.`},
  ],exercise:'First enter a $12,000 goal, $3,000 saved, 0% return and one year. Then change only the time to two years, then three. Next try $50,000, $5,000 saved, a 4% nominal return and four years. Compare the deposit with the money your budget actually has free.',
},
{
  slug:'nominal-vs-real-return',title:'Nominal vs Real Return: What Future Dollars Can Buy',seoTitle:'Nominal vs Real Return and Purchasing Power',description:'Turn future balances into today’s dollars. Learn the exact real-return formula, how inflation assumptions work and how to compare them with savings targets.',summary:'A bigger dollar balance doesn’t always buy more.',intro:'Nominal value counts dollars. Real value asks what those dollars can buy once prices change. Keeping the two apart matters whenever your money and your spending happen at different times.',takeaway:'To put a future amount in today’s dollars, divide it by the total inflation factor for the period. For one period, the exact real return is (1 + nominal return) ÷ (1 + inflation) − 1.',category:'Saving & Investing',relatedCalculator:'compound-interest',calculatorAssociations:['compound-interest','retirement','savings-goal'],reviewedAt:'2026-12-10',relatedGuides:['compound-interest','four-percent-rule','how-much-to-save'],ogHeadline:'Future dollars, today’s buying power',ogSubheadline:'Nominal value and real value tell different stories.',fixtureIds:['nominal-real'],
  sections:[
    {id:'two-units',heading:'Treat the date as part of the unit',body:`A future nominal balance is the number of dollars you’ll have on that future date. A today-dollar balance shows what that money can buy at today’s prices. Both can describe the same account, just as miles and kilometers can describe the same distance.

BLS explains how to convert dollars using price-index ratios. MoneyBasis uses a simpler planning shortcut: one inflation rate repeated every year. For a future amount F, yearly inflation i and t years, the today-dollar value is F ÷ (1 + i)^t. This doesn’t predict how real prices will move.

“Real” also doesn’t mean after-tax or ready to spend. Taxes, withdrawal limits and trading costs are separate. Unless other adjustments are named, “real” only means adjusted for inflation.`,sources:['inflation']},
    {id:'exact-rate',heading:'Why subtracting inflation is only close',body:`Say an investment grows an effective 7% in a year while prices rise 3%. Your buying power grows by 1.07 ÷ 1.03. Subtract one and the real return is ${pct('real.rate')}. Subtracting 3% from 7% gives 4%, which is close but not exact.

The exact formula uses growth factors because both your money and prices change. Dividing them shows how much more you can buy afterward. Simple subtraction is a handy shortcut when rates are small, but it isn’t exact.

Both rates must cover the same period. The return here is the effective return for that period. It isn’t always the nominal annual rate you typed into a compounding calculator. Convert a rate compounded monthly to its effective yearly rate before you compare it with yearly inflation.`,sources:['apy']},
    {id:'example',heading:'Worked example: one account, two views',body:`Start with $10,000 and add nothing more. Assume 7% growth compounded yearly for ten years, and 3% inflation each year. The future balance is ${m('real.nominal')}. Divide by 1.03^10, and in today’s buying power it’s ${m('real.value')}.

Both lines start at $10,000, because today’s dollars and future dollars are the same on day one. They drift apart as prices rise. The gap isn’t money taken by a bank. It shows how much less each dollar buys.

Your dollar balance can grow while your buying power shrinks. That happens when your investment grows more slowly than prices. So a dollar gain alone doesn’t prove a future goal got easier to reach.`,exhibits:['real']},
    {id:'future-spending',heading:'Compare your goal and balance in the same dollars',body:`If your goal is in today’s prices, move it forward before comparing it with a future balance. At 3% inflation, $10,000 today becomes ${m('real.target')} in ten years. Or you can bring the future balance back to today’s dollars. Either way works if you stick with it.

The MoneyBasis retirement calculator takes desired monthly spending in today’s dollars. It raises that amount with inflation up to retirement, then raises it each year after. Its future portfolio balance stays in future dollars. Comparing that balance with today’s spending, without converting, would understate what you’ll need when inflation is positive.

The savings-goal calculator takes a future-dollar target and doesn’t adjust it for inflation. The compound-interest calculator can show both the future value and an inflation-adjusted value if you enter inflation. These tools fit together because each one says which kind of dollars it uses.`},
    {id:'limits',heading:'One inflation rate can’t fit every household',body:`An inflation index tracks a basket of goods. Your own spending may lean more on housing, health care, travel or something else. A specific goal can also change in price differently from prices in general. The conversion is only as useful as the rate you pick.

This example uses steady rates with no deposits, taxes or fees. Real returns and inflation change over time. The one-period formula still works for matching periods. But a long-term scenario with one steady rate hides those swings.

Clear labels name both the date and the basis, such as “future nominal balance” or “today-dollar buying power.” Don’t add the two together, and don’t treat the inflation-adjusted number as a second asset.`},
  ],exercise:'In Compound Interest, enter $10,000, no monthly contribution, 7%, annual compounding, ten years and 3% inflation. Compare the nominal and inflation-adjusted figures. Then change only inflation. Notice that the buying-power figure moves while the nominal projection stays the same.',
},
{
  slug:'apr-vs-apy',title:'APR vs APY vs Investment Return',seoTitle:'APR vs APY vs Investment Return: Rate Conventions',description:'Learn how loan APR, mortgage note rates, savings APY and investment return assumptions differ, with checked conversions.',summary:'Match the type of rate to the calculator field before you enter a number.',intro:'The same percentage can mean a borrowing cost, a savings yield or a guess about investment growth. The label, and how the rate compounds, tell you which calculation it belongs in.',takeaway:'A mortgage note rate, an APR, an APY and an assumed investment return are not the same thing. First check what the rate includes. Then match its time period and compounding to the calculator field.',category:'Saving & Investing',relatedCalculator:'compound-interest',calculatorAssociations:['compound-interest','mortgage','loan-payoff'],reviewedAt:'2026-12-10',relatedGuides:['compound-interest','mortgage-amortization','loan-prepayments'],ogHeadline:'One percentage, different meanings',ogSubheadline:'APR, APY, note rates and investment assumptions.',fixtureIds:['apy-annual','apy-monthly-equivalent','loan-300'],
  sections:[
    {id:'borrowing',heading:'Borrowing: note rate vs APR',body:`Your mortgage note rate is what the lender uses to charge interest on the balance you owe. Mortgage APR is a wider yearly cost that also includes certain fees and charges. As the CFPB explains, that’s why the APR can differ from the interest rate on the same loan.

The MoneyBasis mortgage calculator needs the note rate to work out principal and interest. It doesn’t calculate an official APR from loan fees. If you enter an APR that includes fees as the note rate, you can overstate the interest charged on your balance.

The Loan Payoff and Debt Snowball tools use a simple APR-style rule: the annual rate divided by twelve each month. It’s a planning shortcut. It doesn’t rebuild every credit disclosure, daily balance or fee. Real loans may charge interest daily, have promo rates or follow other rules.`,sources:['apr']},
    {id:'deposit-yield',heading:'APY already includes compounding',body:`Annual percentage yield, or APY, shows a savings account’s yearly yield with compounding built in. Regulation DD defines it using the interest rate, how often interest compounds and set calculation rules. For a fixed rate where you leave the interest in, it differs from just multiplying a monthly rate by twelve.

For a nominal annual rate a, compounded k times a year, the effective yearly yield is (1 + a/k)^k − 1. A 12% annual rate compounded monthly is 1% a month. Its effective yearly yield is ${pct('apy.effective12')}.

So a 5% APY is usually not the same as 5% compounded monthly. The second one adds compounding on top of 5%. Your account’s own disclosures also matter if rates change, balances have tiers or fees apply.`,sources:['apy']},
    {id:'example',heading:'Worked examples: convert the rate, keep the question',body:`Loan example: you owe $10,000 at a 12% annual rate, divided by twelve. Interest in the first month is $100. If you pay $300, $200 goes to principal and you owe $9,800. This math is about a debt and a payment, not an investment yield.

Savings example: $10,000 earning a fixed 5% APY for a full year, with no withdrawals, grows to $10,500 before any fees or taxes. In the MoneyBasis compound calculator, 5% with annual compounding gives the same result. To get the same yearly yield with monthly compounding, enter 12 × (1.05^(1/12) − 1) as a percentage. That’s about ${pct('apy.nominal5',6)}.

The table puts matching and non-matching rates side by side. These conversions say nothing about whether an investment will actually earn a given return.`,exhibits:['apy']},
    {id:'investment-return',heading:'An investment return is an assumption',body:`The MoneyBasis compound-interest field takes a nominal annual rate plus a compounding frequency. It works out a monthly growth factor from those two inputs. A historical average return you see elsewhere may already be an effective yearly figure for a certain period. If you paste it into a field that compounds monthly, you change the yearly assumption.

Market returns can include price changes and payouts. They aren’t a bank’s set yield, and they can be negative. Reinvesting, fees and taxes all affect how much is left to grow. The calculator doesn’t subtract those costs or copy the ups and downs of real investments.

A rate can also be before or after inflation. Compounding and inflation are separate questions. An effective yearly return can still be “nominal,” meaning not adjusted for inflation. The word “nominal” has two meanings, so check the context.`,sources:['fees']},
    {id:'field-check',heading:'A quick check before you copy a rate',body:`First, ask what the rate is for: a debt, a savings account or an investment. Next, ask whether it includes fees or compounding. Then check its time period, and whether it’s before or after inflation, taxes and investment costs.

Use the note rate for mortgage interest. For the simple payoff tools, use the annual rate divided by twelve, knowing it won’t match every contract. For Compound Interest, pair the rate with the right frequency, or convert an APY to its matching nominal rate.

The rate table assumes fixed rates, interest left in the account, and no withdrawals or fees. It isn’t an offer, a product comparison or a suggested return. A correct conversion keeps your assumption consistent. It can’t make uncertain growth certain.`},
  ],exercise:'Enter $10,000, no monthly deposits, one year and 5% with annual compounding. You get $10,500. Switch to monthly compounding and leave 5% alone; the result changes. Then enter the monthly-equivalent nominal rate shown above to get about the same yearly result. Rounding the rate can cause a small difference.',
},
];
