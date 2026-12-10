import type { GuideContent } from '../types';
import { money as m, whole as w, count as n } from '../numbers';

/** Six practical planning guides added December 2026. Every figure comes from lib/guides/fixtures.json. */
export const planningGuides: GuideContent[] = [
{
slug:'how-much-house-can-i-afford',title:'How Much House Can I Afford?',seoTitle:'How Much House Can I Afford? Monthly Cost Worked Example',description:'Work out an affordable home price from the monthly cost you can carry: principal, interest, property tax, insurance and PMI, with a three-price example.',summary:'Start from a monthly payment you can live with, then work back to a price.',intro:'Most people ask “what price can I afford?” A better first question is “what monthly cost can I carry?” Once you know that number, the price follows from the rate, the down payment and the other costs of owning.',takeaway:'Compare the full monthly cost, not just principal and interest. Tax, insurance and PMI can add hundreds of dollars. Pick a monthly number that leaves room in your budget, then find the price that fits it.',category:'Home & Mortgage',relatedCalculator:'mortgage',calculatorAssociations:['mortgage','budget','rent-vs-buy'],reviewedAt:'2026-12-10',relatedGuides:['15-vs-30-year-mortgage','mortgage-amortization','50-30-20-budget'],ogHeadline:'Start with the monthly cost, not the price',ogSubheadline:'Principal, interest, tax, insurance and PMI at three home prices.',fixtureIds:['afford-300','afford-350','afford-400'],
sections:[
{id:'monthly-first',heading:'Start with the monthly number',body:`A lender may approve you for more than you want to spend. Approval tells you what the lender will allow. It does not tell you what fits your life.

So start with your own budget. Look at your take-home pay and your other bills. Then decide how much you can put toward housing each month and still save, pay debts and handle surprises.

Rules of thumb can help you get a first number. One common rule keeps housing near 28% of gross pay. It is a starting point, not a limit set by law, and it ignores things like child care or student loans. Your budget is the better test.`,sources:['housing']},
{id:'full-cost',heading:'What goes into the monthly cost',body:`Your mortgage payment covers principal and interest. Principal pays down the loan. Interest is the lender’s charge for the loan. Many lenders also collect property tax and homeowners insurance each month and hold them in an escrow account.

If you put down less than 20%, a conventional loan usually adds private mortgage insurance, or PMI. PMI protects the lender, not you. It is a real monthly cost until it is removed.

Other costs do not show up on the loan at all. These include HOA dues, repairs, maintenance and higher utility bills. Set money aside for them too. The calculator lets you add tax, insurance, HOA and PMI so you can see one total.`,sources:['housing','pmi']},
{id:'example',heading:'Worked example: three prices, one budget',body:`Say your household earns $10,000 a month before tax. At 28%, the rule of thumb points to about ${w('afford.cap')} a month for housing. You have 10% to put down. The rate is 6.5% fixed for 30 years.

Assume property tax is 1.2% of the price each year, insurance is $1,800 a year and PMI is 0.5% of the loan each year. Here is the full monthly cost at three prices:

- $300,000 home: ${m('afford.total300')} a month, of which ${m('afford.pi300')} is principal and interest.
- $350,000 home: ${m('afford.total350')} a month, of which ${m('afford.pi350')} is principal and interest.
- $400,000 home: ${m('afford.total400')} a month, of which ${m('afford.pi400')} is principal and interest.

The $350,000 home fits under the ${w('afford.cap')} line. The $400,000 home does not. Notice that the extra costs add more than $500 a month at every price. If you looked only at principal and interest, the $400,000 home would seem to fit.`,exhibits:['afford']},
{id:'levers',heading:'Four things that change the answer',body:`The rate matters most. A higher rate raises the payment on the same loan. Even half a point can move your price range by thousands of dollars.

A bigger down payment shrinks the loan. At 20% down you may also avoid PMI. But do not empty your savings to get there. You still need an emergency fund after you move in.

Property tax depends on where you buy. Two homes with the same price can have very different tax bills. Look up the actual tax on a listing, not an average.

The loan term changes the payment too. A 15-year loan costs more each month but far less in total interest. Our 15-year vs 30-year guide walks through that choice.`},
{id:'budget-check',heading:'Test the number against your budget',body:`Once you have a monthly figure, put it into your budget as the housing line. Then check what is left over for everything else.

Ask a few questions. Can you still save each month? Can you cover a repair without using a credit card? Would the payment still work if one income dropped for a while?

If the answers make you nervous, lower the monthly number and run the math again. A smaller payment gives you room to breathe. That room is worth more than a bigger house when money gets tight.`},
{id:'limits',heading:'What this estimate leaves out',body:`This is a planning estimate, not a loan quote. Real rates depend on your credit, the loan type and the day you lock. PMI pricing varies by lender and by your credit score.

Closing costs are separate from the down payment. They are paid up front and can run several thousand dollars. Moving costs and furniture add more.

Use the estimate to set a range before you shop. Then get written loan estimates from lenders and compare them line by line.`},
],exercise:'Open the mortgage calculator. Enter a $350,000 price, $35,000 down, 6.5% for 30 years, $4,200 property tax, $1,800 insurance and $131.25 PMI. Check that the total is close to the example. Then change the price until the total matches the monthly number from your own budget.',
},
{
slug:'15-vs-30-year-mortgage',title:'15-Year vs 30-Year Mortgage',seoTitle:'15-Year vs 30-Year Mortgage: Payment and Interest Compared',description:'Compare a 15-year and a 30-year mortgage on the same $320,000 loan: monthly payment, total interest, and what happens if you pay a 30-year loan faster.',summary:'Weigh a higher payment against far less interest, and keep a middle option in view.',intro:'A 15-year mortgage has a bigger monthly payment. In return, you pay the loan off in half the time and pay much less interest. A 30-year loan keeps the payment lower and gives you more room each month.',takeaway:'The 15-year loan saves the most interest. The 30-year loan gives the most flexibility. Paying extra on a 30-year loan sits in between: you keep the option to pay less in a tight month.',category:'Home & Mortgage',relatedCalculator:'mortgage',calculatorAssociations:['mortgage','loan-payoff'],reviewedAt:'2026-12-10',relatedGuides:['how-much-house-can-i-afford','mortgage-amortization','loan-prepayments'],ogHeadline:'Half the term, a fraction of the interest',ogSubheadline:'One $320,000 loan repaid three different ways.',fixtureIds:['mortgage','term-15','term-30-extra'],
sections:[
{id:'trade-off',heading:'The basic trade-off',body:`Every payment on a fixed-rate mortgage covers that month’s interest first. The rest pays down the loan. With a shorter term, each payment is larger, so more goes to the balance from the start.

Because the balance falls faster, there is less balance left to charge interest on. That is why the total interest drops so much. Lenders also often offer a lower rate on 15-year loans, which helps even more.

The cost is the higher monthly payment. That money cannot go to savings, investing or other goals while the loan is open.`,sources:['mortgage']},
{id:'example',heading:'Worked example: a $320,000 loan',body:`Take a $400,000 home with $80,000 down, leaving a $320,000 loan. For this example, assume 6.5% on a 30-year loan and 5.75% on a 15-year loan. Real quotes will differ.

The 30-year loan costs ${m('mortgage.payment')} a month in principal and interest. Over 30 years you pay ${w('mortgage.totalInterest')} in interest.

The 15-year loan costs ${m('term.pay15')} a month. That is about $635 more each month. But total interest falls to ${w('term.int15')}. You save roughly $250,000 and own the home 15 years sooner.

Tax, insurance and PMI are left out here. They would be the same for both loans, so they do not change the comparison.`,exhibits:['term']},
{id:'middle-option',heading:'The middle option: pay a 30-year loan faster',body:`You can take the 30-year loan and choose to pay the 15-year amount each month anyway. The extra goes straight to principal.

In this example, paying ${m('term.pay15')} a month on the 30-year loan at 6.5% clears it in ${n('term.months30x')} months, a little over 16 years. Total interest is ${w('term.int30x')}. That is more than the true 15-year loan, because the rate is higher. But it is about $208,000 less than paying the 30-year loan on schedule.

The big benefit is choice. If money gets tight, you can drop back to the required payment. With a 15-year loan, the higher payment is required every month. Check that your lender applies extra payments to principal and does not charge a prepayment penalty.`,sources:['recast']},
{id:'balance-path',heading:'How the balances fall',body:`The chart shows the loan balance at the end of each five-year mark. The 15-year loan drops steadily and hits zero at year 15.

The 30-year balance falls slowly at first. After ten years, it is still about $271,000, because early payments are mostly interest. This is normal amortization, not a sign that anything is wrong.

If you might sell or refinance within a few years, this matters. A shorter term builds equity faster. That can leave you more cash after a sale.`,exhibits:['term-balance']},
{id:'choosing',heading:'Questions to help you choose',body:`Can you afford the 15-year payment and still save for emergencies and retirement? If paying the larger amount means skipping those, the 30-year loan may fit better.

Is your income steady? A required higher payment is harder to keep up if your income moves around.

Do you have higher-interest debt? Paying off a 22% credit card usually saves more than paying down a 6% mortgage early.

There is no single right answer. The best choice is the payment you can keep making in a bad month, not just a good one.`},
],exercise:'In the mortgage calculator, enter a $400,000 home, $80,000 down and 6.5% for 30 years. Note the payment and total interest. Change the term to 15 years and the rate to 5.75%. Then open the loan payoff calculator with a $320,000 balance at 6.5%, the 30-year payment, and enough extra each month to match the 15-year payment.',
},
{
slug:'how-much-do-i-need-to-retire',title:'How Much Do I Need to Retire?',seoTitle:'How Much Do I Need to Retire? A Simple Savings Target',description:'Estimate a retirement savings target from your spending, Social Security and an initial withdrawal rate, then check whether your current saving gets you there.',summary:'Turn the spending gap after Social Security into a savings target.',intro:'You do not need a perfect number to start planning. You need a reasonable target, a sense of whether you are on track, and a plan to check again each year.',takeaway:'Start with what you expect to spend, subtract the income you expect from Social Security or a pension, then divide the yearly gap by a withdrawal rate. Compare the result with a projection of your savings, in today’s dollars.',category:'Retirement',relatedCalculator:'retirement',calculatorAssociations:['retirement','compound-interest','savings-goal'],reviewedAt:'2026-12-10',relatedGuides:['four-percent-rule','compound-interest','nominal-vs-real-return'],ogHeadline:'From monthly spending to a savings target',ogSubheadline:'Social Security first, then the gap your savings must cover.',fixtureIds:['retire-need'],
sections:[
{id:'spending',heading:'Step 1: estimate your spending',body:`Start with what you spend today. Then adjust for retirement. Some costs may fall, like commuting or a mortgage you will have paid off. Others may rise, like health care or travel.

Use today’s dollars for now. It is easier to picture $5,000 a month at today’s prices than a future number with decades of inflation built in. The calculator grows your spending with inflation for you.

Be honest rather than hopeful. A target built on spending you will not really cut is a target you will miss.`,sources:['retirement']},
{id:'income',heading:'Step 2: subtract income you expect',body:`Most workers will get Social Security. Your benefit depends on your earnings history and the age you claim. The Social Security Administration offers a personal estimate online.

A pension, rental income or part-time work also counts. Subtract all of it from your spending. What is left is the gap your savings need to fill.

In our example, you plan to spend $5,000 a month and expect $2,000 from Social Security. Your savings need to cover $3,000 a month, or $36,000 a year.`,sources:['socialSecurityPlanning']},
{id:'target',heading:'Step 3: turn the gap into a target',body:`A withdrawal rate links a yearly amount to a savings balance. Divide the yearly gap by the rate. At 4%, $36,000 a year needs ${w('retireNeed.target4')}.

A lower rate is more cautious and needs more savings. At 3.5%, the target is ${w('retireNeed.target3.5')}. A higher rate needs less but leaves less room for bad markets. At 5%, the target is ${w('retireNeed.target5')}.

The 4% figure comes from studies of past US market returns. It is a planning shortcut, not a promise. Our four percent rule guide explains where it came from and its limits.`,exhibits:['retire-target']},
{id:'example',heading:'Worked example: are you on track?',body:`Say you are 35 with $50,000 saved. You add $1,000 a month and plan to retire at 65. Assume a 7% yearly return and 3% inflation.

At 65, the projection reaches ${w('retireNeed.nest')}. That sounds like plenty. But prices will also rise for 30 years. Your $3,000 a month today becomes ${m('retireNeed.need')} a month by then. At 4%, that needs ${w('retireNeed.target')} in future dollars.

So the plan falls short. In today’s dollars, the projection is worth about ${w('retireNeed.nestToday')}, against a target of ${w('retireNeed.target4')}. A 4% withdrawal would give about ${m('retireNeed.monthly')} a month at 65, less than the ${m('retireNeed.need')} you would need.`,exhibits:['retire-gap']},
{id:'closing-gap',heading:'Ways to close a gap',body:`You have four main levers. You can save more each month. You can work a few years longer, which adds savings and shortens retirement. You can plan to spend less. Or you can delay Social Security, which raises your benefit.

Small changes add up over 30 years. Try raising the monthly amount or the retirement age in the calculator and watch the result move.

Avoid closing the gap on paper by raising the return assumption. A higher assumed return makes the chart look better but does not make markets pay more.`},
{id:'limits',heading:'What this target leaves out',body:`Taxes matter. Money in a traditional 401(k) or IRA is taxed when you withdraw it. A $3,000 withdrawal may leave you less to spend.

Returns will not be smooth. A bad market early in retirement can hurt more than the same drop later. The calculator uses one steady rate, so treat its answer as a rough guide.

Revisit the plan each year. Update your savings, your spending estimate and your Social Security estimate. The target will move, and that is fine.`},
],exercise:'In the retirement calculator, enter age 35, retirement at 65, $50,000 saved, $1,000 a month, a 7% return, a $3,000 monthly need, 3% inflation and a 4% withdrawal rate. Check the projected savings. Then raise the monthly saving or the retirement age until the plan covers your spending.',
},
{
slug:'emergency-fund',title:'How Big Should My Emergency Fund Be?',seoTitle:'How Big Should My Emergency Fund Be? Size It and Build It',description:'Size an emergency fund from your essential monthly bills, choose a target between three and six months, and work out the monthly deposit to get there.',summary:'Size the fund from essential bills, then set a monthly deposit.',intro:'An emergency fund is cash set aside for surprises: a job loss, a car repair, a medical bill. It keeps a bad month from turning into high-interest debt.',takeaway:'Add up only the bills you must keep paying. Multiply by three to six months. Then divide what is still missing by the number of months you want to take to build it.',category:'Financial Basics',relatedCalculator:'savings-goal',calculatorAssociations:['savings-goal','budget'],reviewedAt:'2026-12-10',relatedGuides:['50-30-20-budget','how-much-to-save','how-much-do-i-need-to-retire'],ogHeadline:'Size it from the bills you can’t skip',ogSubheadline:'Essential spending, a target, and a monthly deposit.',fixtureIds:['emergency-9600-1','emergency-9600-2','emergency-19200-3'],
sections:[
{id:'what-for',heading:'What the fund is for',body:`An emergency fund covers costs you did not plan for and cannot avoid. Losing your job is the big one. Car repairs, medical bills and urgent travel are common too.

It is not for planned costs like holidays or a new phone. Save for those in a separate goal. Keeping them apart stops the emergency fund from slowly draining away.

Keep the money somewhere safe and easy to reach, like a savings account. You want it to be there in full on the day you need it, not tied up in investments that might be down.`,sources:['savings']},
{id:'essentials',heading:'Count only the essentials',body:`Size the fund from essential spending, not total spending. In a real emergency, you would cut extras like dining out and streaming services.

Essentials are the bills you would still pay after a job loss: rent or mortgage, food, utilities, transportation, insurance and minimum debt payments.

Use your budget to find these numbers. In the example, essentials come to $3,200 a month. That is the number to multiply.`,sources:['budget'],exhibits:['emergency-essentials']},
{id:'how-many-months',heading:'Three months or six?',body:`A common target is three to six months of essential bills. It is a guideline, not a rule. Pick a point in that range based on your situation.

Lean toward three months if you have a steady job, two incomes in the household, or skills that are easy to hire for. Lean toward six months or more if you are self-employed, have one income, support others, or work in a field with long job searches.

With $3,200 of essentials, three months is $9,600 and six months is $19,200. You do not have to hit the full target at once. A first goal of one month still helps a lot.`},
{id:'example',heading:'Worked example: building to three months',body:`You already have $2,000 saved. Your first target is $9,600, so you still need $7,600.

To get there in 12 months, save ${m('emergency.dep12')} a month. If that is too much, stretch it to 24 months at ${m('emergency.dep24')} a month. Later, to grow the fund to six months ($19,200) over 36 months from the same start, you would need ${m('emergency.dep36')} a month.

These deposits assume no interest. A high-yield savings account would help a little, so treat these numbers as a cautious floor.`,exhibits:['emergency-plan']},
{id:'making-it-happen',heading:'Making the deposits stick',body:`Set up an automatic transfer on payday. Money that moves before you see it is easier to save.

Add the transfer to your budget as its own line. If it does not fit, look at your wants first, like eating out or subscriptions. Even a small amount builds the habit.

Windfalls help. A tax refund, a bonus or a raise can jump-start the fund. Putting part of each toward the goal can shorten the timeline by months.`},
{id:'when-to-use',heading:'Using it and refilling it',body:`Use the fund when a real emergency happens. That is what it is for. Using it is better than putting the cost on a credit card at 20% or more.

After you use it, refill it. Restart the monthly transfer and treat the refill as your next savings goal.

If you carry high-interest debt, you may want a smaller starter fund first. Then put extra money toward the debt, and grow the fund once the debt is gone.`},
],exercise:'List your essential monthly bills in the budget calculator and note the total. In the savings goal calculator, enter three times that total as the goal, what you have saved now, a 0% return and 1 year. Then try 2 years and compare the monthly deposit.',
},
{
slug:'50-30-20-budget',title:'The 50/30/20 Budget Rule',seoTitle:'The 50/30/20 Budget Rule: How It Works, With an Example',description:'Split take-home pay into needs, wants and savings with the 50/30/20 rule, then compare it with a real budget and adjust when needs run over 50%.',summary:'A quick way to check a budget: half to needs, 30% to wants, 20% to saving.',intro:'The 50/30/20 rule is a simple way to check whether a budget is balanced. It splits take-home pay into three buckets. It is a starting point, not a test you pass or fail.',takeaway:'Use 50/30/20 as a quick check, then build a real budget with your actual numbers. If needs take more than half, cut back on wants and keep some saving going, even if it is less than 20%.',category:'Income & Budgeting',relatedCalculator:'budget',calculatorAssociations:['budget','salary-hourly','savings-goal'],reviewedAt:'2026-12-10',relatedGuides:['monthly-budget','emergency-fund','credit-card-minimum-payments'],ogHeadline:'Half for needs, 30% for wants, 20% for saving',ogSubheadline:'A simple split, checked against a real monthly plan.',fixtureIds:['budget-503020'],
sections:[
{id:'the-rule',heading:'How the rule works',body:`Take your monthly take-home pay: what reaches your bank account after taxes and payroll deductions. Then split it three ways.

About 50% goes to needs: housing, groceries, utilities, transportation, insurance and minimum debt payments. About 30% goes to wants: dining out, hobbies, travel and subscriptions. About 20% goes to saving and paying down debt faster than the minimum.

The rule was made popular by Elizabeth Warren and Amelia Warren Tyagi in their 2005 book All Your Worth. It is a rule of thumb, not an official standard.`},
{id:'example',heading:'Worked example: $5,000 take-home',body:`With $5,000 a month, the rule suggests $2,500 for needs, $1,500 for wants and $1,000 for saving.

Now compare a real plan. Rent and other needs come to $2,900. That is $400 over the guide. To balance, this plan spends $1,350 on wants and saves $750.

Every dollar is assigned: $2,900 + $1,350 + $750 = $5,000. The budget calculator shows $0 left over each month, which is the goal of a planned budget. Savings is a line in the plan, not whatever happens to be left.`,sources:['budget'],exhibits:['rule-503020','rule-plan']},
{id:'needs-vs-wants',heading:'Sorting needs from wants',body:`The hard part is deciding what counts as a need. A basic phone plan is a need. The newest phone on a payment plan is partly a want.

A simple test helps. Ask whether you would still pay for it after losing your job. If yes, it is a need. If you would cut it, it is a want.

Some costs are both. Groceries are a need, but premium brands add a want. You do not have to split every receipt. A rough sort is enough to see where the money goes.`},
{id:'when-it-breaks',heading:'When needs take more than half',body:`In high-cost areas, rent alone can take 40% of take-home pay. That makes the 50% target hard to hit.

That does not mean the budget is broken. It means the other buckets need to flex. Trim wants first. Keep some saving going, even if it is 10% instead of 20%.

Over time, look for ways to bring needs down: a roommate, a cheaper car, or refinancing debt. Or raise income. As pay grows, try to send most of each raise to savings rather than letting needs grow to match.`},
{id:'savings-bucket',heading:'What counts as the 20%',body:`The savings bucket covers money that improves your future. That includes an emergency fund, retirement contributions you make from take-home pay, and extra payments on debt.

Retirement money taken out of your paycheck before it hits your account is already gone from take-home pay. So it is not in the 20%. You can count it separately to see your full saving picture.

Minimum debt payments stay in needs. Only the amount above the minimum goes in the savings bucket, because that is the part that speeds up payoff.`},
{id:'next-step',heading:'From a rule to a real budget',body:`Use 50/30/20 as a quick check. Then build a budget with real categories and real amounts. The budget calculator lets you list each one.

Check your plan each month. If you went over, find out where. If you came in under, move the extra to a goal.

The point is not to hit exact percentages. The point is to know where your money goes and to make sure saving is in the plan.`},
],exercise:'In the budget calculator, enter your take-home pay. Add three categories: Needs, Wants, and Savings and extra debt payments. Enter your real amounts. Compare each with 50%, 30% and 20% of your pay. Then split the Needs and Wants lines into real categories to see what drives them.',
},
{
slug:'credit-card-minimum-payments',title:'Credit Card Minimum Payments: What They Really Cost',seoTitle:'Credit Card Minimum Payments: What They Really Cost',description:'See how long a $5,000 card balance at 22% APR takes to pay off at $100, $150 and $250 a month, and how much interest each plan costs.',summary:'See how a small payment on a high rate turns into years of interest.',intro:'Paying the minimum keeps your account in good standing. It does not do much to clear the debt. On a high-rate card, most of a small payment goes to interest.',takeaway:'On a $5,000 balance at 22%, paying $100 a month takes over 11 years and costs more in interest than the original balance. Paying $250 clears it in about two years. Every extra dollar shortens the path.',category:'Debt',relatedCalculator:'loan-payoff',calculatorAssociations:['loan-payoff','debt-snowball','budget'],reviewedAt:'2026-12-10',relatedGuides:['debt-snowball-vs-avalanche','loan-prepayments','emergency-fund'],ogHeadline:'Why the minimum keeps you in debt',ogSubheadline:'A $5,000 balance at 22%: $100, $150 or $250 a month.',fixtureIds:['card-100','card-150','card-250'],
sections:[
{id:'how-minimums-work',heading:'How the minimum is set',body:`Card issuers set the minimum to keep the account current. It is often a small percentage of the balance plus that month’s interest, or a flat amount, whichever is higher. Check your card terms for the exact formula.

Because the minimum is tied to the balance, it gets smaller as you pay the card down. That feels like progress, but it slows payoff even more. A shrinking payment means a longer road.

Your statement shows how long payoff would take if you paid only the minimum. It is worth reading.`,sources:['debt']},
{id:'example',heading:'Worked example: $5,000 at 22% APR',body:`Say you owe $5,000 at 22% APR and make no new purchases. Interest in the first month is ${m('card.firstInterest')}.

Pay $100 a month, and only $8.33 of the first payment reduces the balance. Payoff takes ${n('card.months100')} months, over 11 years. You pay ${w('card.interest100')} in interest, more than the original balance.

Raise the payment to $150, and payoff drops to ${n('card.months150')} months with ${w('card.interest150')} in interest. At $250 a month, you are done in ${n('card.months250')} months and pay ${w('card.interest250')} in interest.

Going from $100 to $250 saves more than $7,000. These use a fixed payment. A real minimum that shrinks over time would take even longer than the $100 row.`,exhibits:['card','card-ledger']},
{id:'why-so-slow',heading:'Why small payments barely move the balance',body:`Each month, interest is added first. Your payment covers that interest, and only what is left reduces the balance.

At 22%, the monthly rate is about 1.83%. On $5,000, that is ${m('card.firstInterest')}. A $100 payment leaves just $8.33 for the balance. Next month the interest is almost the same, so progress is very slow.

A bigger payment changes the split. At $250, about $158 goes to the balance in the first month. The balance falls faster, so interest falls faster too. That is why the savings grow so quickly as you pay more.`},
{id:'paying-more',heading:'Ways to pay more than the minimum',body:`Pick a fixed amount and pay it every month, even as the minimum falls. Set it up as an automatic payment so it happens without thinking.

Find the money in your budget. Trimming wants by $100 or $150 a month can cut years off the payoff.

Stop adding to the balance. New purchases restart the clock. Use cash or a debit card while you pay the card down.

If you have more than one debt, list them all. The debt snowball calculator shows how to direct extra money to one debt at a time.`},
{id:'other-options',heading:'Other options to look at',body:`A balance transfer card may offer a low rate for a set time. There is usually a fee, and the rate jumps when the offer ends. It helps only if you can clear most of the balance during the offer.

A personal loan at a lower fixed rate can turn card debt into a set payment with an end date. Compare the total cost, including fees.

If you are behind on payments, call your card issuer. Many have hardship programs. A nonprofit credit counselor can also help you build a plan.`},
{id:'limits',heading:'What this example leaves out',body:`Most cards charge interest daily, not monthly. The real cost can be slightly higher than this model shows.

The example assumes no fees, no new purchases and no rate changes. Late payments can bring penalty rates and fees that make things worse.

Use these numbers to see the pattern, not to predict your exact payoff date. Your statement and your card’s own payoff tools give the exact figures for your account.`},
],exercise:'Open the loan payoff calculator. Enter a $5,000 balance, 22% interest and a $100 monthly payment. Note the payoff time and interest. Then add $50 or $150 as an extra monthly payment and compare. Finally, enter your own card balance, rate and the amount you can really pay.',
},
];
