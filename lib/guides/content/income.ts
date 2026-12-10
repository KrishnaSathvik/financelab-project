import type { GuideContent } from '../types';
import { money as m } from '../numbers';
export const incomeGuides: GuideContent[] = [
{
slug:'salary-vs-hourly',title:'Salary to Hourly: Gross Pay, Paid Weeks and Tax Estimates',seoTitle:'Salary to Hourly: Gross Pay and Tax Estimates',description:'Convert salary and hourly pay using clear hours and paid weeks, then see what a one-worker federal and FICA tax estimate can and can’t tell you.',summary:'Keep the gross-pay math separate from the yearly federal tax estimate.',intro:'Turning a salary into an hourly rate is easy once you know the hours and paid weeks. Estimating take-home pay is a separate job, with its own tax rules and limits.',takeaway:'Annual salary ÷ paid weeks ÷ hours per week gives a gross hourly rate. MoneyBasis’s net estimate subtracts modeled federal income tax, employee FICA and the qualifying deductions you enter. It is an estimate, not a payroll withholding calculation.',category:'Income & Budgeting',relatedCalculator:'salary-hourly',calculatorAssociations:['salary-hourly','budget'],reviewedAt:'2026-12-10',relatedGuides:['gross-vs-net-pay','monthly-budget','savings-rate-vs-cash-flow'],ogHeadline:'What does a salary mean per hour?',ogSubheadline:'Paid weeks, pay periods and a federal tax estimate.',fixtureIds:['salary-hourly','salary-2026','salary-deductions','salary-medicare'],
sections:[
{id:'gross-conversion',heading:'Set the hours and paid weeks first',body:`Gross pay is what you earn before anything is taken out. To turn a yearly salary into an hourly rate, divide it by hours per week times paid weeks per year. To turn an hourly rate into a yearly figure, multiply by the same two numbers.

The word “paid” matters. A regular schedule, unpaid time off and paid leave can each give a different yearly total. The calculator does not decide whether you qualify for overtime. Bonuses, changing schedules, benefits and unpaid work can make two jobs with the same hourly math very different offers.

With a fixed salary, fewer paid weeks raises the hourly rate, because the same pay is spread over fewer hours. With a fixed hourly rate, fewer paid weeks lowers your yearly pay. Switching the mode changes which number stays fixed.`},
{id:'example',heading:'Example: $30 an hour',body:`At $30 an hour, 40 hours a week and 52 paid weeks, yearly gross pay is $62,400. Divide by twelve for a $5,200 monthly average. Divide by twenty-six for $2,400 biweekly. Divide by fifty-two for $1,200 per paid week.

Biweekly means every two weeks, or twenty-six paychecks a year. Semimonthly means twice a month: twenty-four paychecks a year, or $2,600 here. The calculator’s biweekly result is not a semimonthly paycheck. The semimonthly row below is a separate comparison.

A monthly average helps you compare yearly income with yearly costs, but it isn’t the cash you get each month. The weekly figure uses the paid weeks you enter. If that isn’t fifty-two, the weekly and monthly math won’t line up.`,exhibits:['pay-periods']},
{id:'tax-layers',heading:'Wages, taxable income and tax are different',body:`Federal taxable income is your modeled wages, minus any qualifying pretax deductions you enter, minus the year’s standard deduction. It never drops below zero. The standard deduction is not cash taken from your paycheck. It just lowers the amount the tax brackets apply to.

Your marginal tax rate is the rate on your next dollar of income. It does not apply to every dollar you earn. Your effective rate is your income tax divided by an income figure, such as gross wages. A rate that adds FICA is a different, combined rate, so check which taxes a rate counts.

The gross-pay math above works for any tax year. The next example is tied to 2026.`},
{id:'tax-2026',heading:'2026 example: one single worker earning $75,000',tone:'year-specific',body:`Say you earn $75,000 a year in regular wages. You file single and take the base standard deduction. You have no pretax deductions, credits or other income. The 2026 standard deduction is $16,100. That leaves ${m('salary.taxableIncome')} of federal taxable income.

The brackets work in slices: $12,400 taxed at 10%, the next $38,000 at 12%, and the last $8,500 at 22%. Federal income tax totals ${m('salary.federalTax')}. Your marginal rate is 22%. But your federal income tax is only about 10.23% of gross wages, not 22% of all of it.

Employee Social Security tax is 6.2% of wages up to the 2026 wage base of $184,500. Employee Medicare is 1.45%, with no wage cap. Here Social Security is ${m('salary.socialSecurity')} and Medicare is ${m('salary.medicare')}. That leaves a modeled yearly net of ${m('salary.netAnnual')}. State and local taxes and other payroll deductions are left out.`,sources:['irs2026','ssa','cafeteria'],exhibits:['salary']},
{id:'deductions-2026',heading:'2026 examples: deductions and extra Medicare',tone:'year-specific',body:`Now say the same $75,000 worker puts $10,000 into a traditional 401(k) and has $2,000 of qualifying health-benefit deductions. Both amounts lower federal wages, but only the health amount lowers FICA wages. Federal taxable income becomes ${m('deductions.taxableIncome')}. Federal tax is ${m('deductions.federalTax')}, Social Security is ${m('deductions.socialSecurity')}, and Medicare is ${m('deductions.medicare')}. After the $12,000 of deductions, modeled net is ${m('deductions.netAnnual')}.

Traditional 401(k) contributions are generally still subject to Social Security and Medicare taxes. MoneyBasis assumes your health and other pretax amounts are qualifying cafeteria-plan benefits, left out of both federal and FICA wages. Not every deduction gets that treatment, so your actual plan matters. The calculator doesn’t check plan rules or contribution limits.

Additional Medicare tax is 0.9% on wages above a threshold. The threshold is $200,000 for single and head-of-household filers and $250,000 for married filing jointly. A single worker with $300,000 of Medicare wages pays $4,350 of regular Medicare plus $900 extra, or $5,250 in total. Employers start withholding the extra tax once your wages pass $200,000, whatever your filing status. So withholding and the final tax bill can differ.`,sources:['retirementTax','cafeteria','medicare']},
{id:'scope',heading:'What this estimate covers',body:`MoneyBasis models one worker’s yearly federal income tax on regular wages, plus employee FICA. It uses the base standard deduction for a supported tax year. Choosing married filing jointly does not add a spouse’s wages. It also doesn’t apply a second Social Security cap for a second worker.

It is not W-4 withholding software or a full tax return. It leaves out state and local taxes, credits, itemized deductions, and extra deductions for age or blindness. It also leaves out self-employment tax and special deductions for tips or overtime.

Withholding is the tax taken from your paychecks during the year. Your tax bill is the tax you actually owe under the rules. Your refund or balance due depends on the gap between them, and on facts outside this model. For a monthly budget, your real take-home deposits may be a better starting point than this yearly estimate divided by twelve.`},
],exercise:'For the gross-pay example, choose hourly mode with $30, 40 hours and 52 paid weeks. For the tax example, choose salary mode with $75,000, single and 2026, with deductions at zero. Then add $10,000 of traditional 401(k) and $2,000 of qualifying health deductions. Look at each tax layer, not just the net pay at the top.',
},
{
slug:'gross-vs-net-pay',title:'Gross Pay vs Net Pay: Taxes, Benefits and Deductions',seoTitle:'Gross Pay vs Net Pay: Taxes and Deductions',description:'Follow gross wages through taxable income, FICA, pretax benefits and a take-home estimate, with a dated 2026 example.',summary:'See why a tax deduction, a retirement contribution and take-home cash are three different things.',intro:'Gross pay is where your paycheck starts. Several things happen before cash reaches your bank account. Some deductions lower your taxable wages. Some move money into your own retirement account. Taxes are a separate step.',takeaway:'Net pay isn’t just gross pay minus one tax percentage. To understand it, keep federal taxable income, FICA wages, cash deductions and actual withholding apart.',category:'Income & Budgeting',relatedCalculator:'salary-hourly',calculatorAssociations:['salary-hourly','budget','retirement'],reviewedAt:'2026-12-10',relatedGuides:['salary-vs-hourly','monthly-budget','savings-rate-vs-cash-flow'],ogHeadline:'Follow gross pay to take-home cash',ogSubheadline:'Taxes, benefits and retirement deductions explained.',fixtureIds:['salary-deductions','salary-2026'],
sections:[
{id:'pay-layers',heading:'Several pay figures can all be right',body:`Gross wages are your pay before any employee deductions. Your federal income-tax wages can be lower, because some pretax amounts are left out. Your Social Security and Medicare wages can be different again, since they don’t leave out the same things. Federal taxable income is one more step down: federal wages minus the standard deduction.

Net pay is the cash left after taxes, withholding and deductions. MoneyBasis estimates a narrower yearly figure from federal income tax, employee FICA and the deductions you enter. It isn’t what a payroll system will deposit.

The standard deduction isn’t paid to anyone, and it isn’t taken out of your cash. It only changes how income tax is figured. A retirement contribution is different. It really does leave your spendable pay, even though the money is still yours.`},
{id:'pretax',heading:'Pretax for one tax isn’t pretax for all',body:`Traditional 401(k) contributions usually lower your federal income-tax wages. But they are still subject to Social Security and Medicare. Roth contributions are taxed differently, so this model can’t treat them as traditional pretax money.

Some cafeteria-plan benefits can be left out of taxable wages. The rules depend on the benefit and on whether you qualify. MoneyBasis treats the health and other pretax fields as qualifying, so it leaves them out of both federal and FICA wages. This doesn’t mean every health cost or payroll deduction is tax-free.

The calculator doesn’t check your plan, enforce contribution limits or pick between benefit options. Its deduction fields answer one “what if” question: how does the estimate change if these amounts get this tax treatment?`,sources:['retirementTax','cafeteria']},
{id:'example',heading:'2026 example: where $75,000 of gross pay goes',tone:'year-specific',body:`Say you are one worker filing single. You earn $75,000 a year in regular wages. You put $10,000 into a traditional 401(k) and have a $2,000 qualifying health deduction. Your federal wages are $63,000. Subtract the 2026 base standard deduction of $16,100, and federal taxable income is ${m('deductions.taxableIncome')}.

The 2026 tax brackets give ${m('deductions.federalTax')} of federal income tax. FICA wages are $73,000, because the 401(k) money still counts for FICA. Social Security is ${m('deductions.socialSecurity')} and regular Medicare is ${m('deductions.medicare')}. Additional Medicare doesn’t apply at this pay level.

Subtract the $12,000 of deductions and these taxes from $75,000. Estimated yearly net pay is ${m('deductions.netAnnual')}. Every piece in the table below adds back up to $75,000. State and local taxes, other payroll deductions and tax credits are not included.`,sources:['irs2026','ssa','medicare','cafeteria'],exhibits:['gross']},
{id:'deduction-effect',heading:'A contribution isn’t the same as its tax saving',body:`In this example, the 401(k) contribution moves money into your retirement savings. It also lowers your income tax. But that tax cut isn’t an extra contribution, and it doesn’t make the contribution free. The money still leaves your paycheck.

The health deduction pays for a benefit under the assumed plan rules. It doesn’t create spendable income.

Comparing two net estimates can show the effect on your cash today, as long as nothing else changes. It won’t value your whole benefits package, employer contributions, future taxes or investment growth. Those need a bigger comparison.

The same idea applies to a budget. If you use take-home pay as income, payroll deductions are already gone. Subtracting the 401(k) contribution again would count it twice. A broader savings rate can add it back in, as long as you pick a clear income figure to divide by.`},
{id:'withholding',heading:'Your tax bill isn’t your withholding',body:`Employers withhold income tax based on payroll records and the choices on your W-4. Your actual tax bill depends on your full tax return: income, deductions, credits and filing status. The two amounts don’t have to match. MoneyBasis estimates the yearly bill on wages only, not W-4 withholding.

Additional Medicare shows the gap. Your employer starts withholding it once your own wages pass a set amount. That trigger ignores the higher threshold for married couples filing jointly. So you might see the extra tax on a paycheck even if your final household bill is different. Your final bill can also differ because the model leaves out other income. The IRS source explains this.`,sources:['medicare']},
{id:'budget-use',heading:'Use the same income basis in your budget',body:`For spending choices, take-home pay is the cash that actually arrives. Bonuses and changing payroll deductions can make a yearly average differ from a normal month. Lining up deposit dates with bill dates tells you things a yearly estimate can’t.

MoneyBasis’s salary estimate covers one worker’s federal income tax and employee FICA on regular wages, with the base standard deduction. It leaves out state and local taxes, a spouse’s wages, credits, itemized deductions, age-related extras, self-employment tax and special tax rules. Your real take-home pay can differ for any of these reasons.

The budget planner uses whatever monthly income you enter. It can’t tell which payroll deductions have already come out. So label your input clearly: actual take-home pay, estimated yearly net divided by twelve, or another measure. That keeps later comparisons fair.`},
],exercise:'Set the Salary Calculator to $75,000, single, 2026, with a $10,000 traditional 401(k) contribution and a $2,000 qualifying health deduction. Check that deductions plus federal tax plus Social Security plus Medicare plus estimated net add up to gross pay. When you build a cash budget that has to match real bill dates, use your actual take-home deposits.',
},
{
slug:'monthly-budget',title:'How to Build a Monthly Budget',seoTitle:'How to Build a Monthly Budget and Track Cash Flow',description:'Build a monthly cash-flow plan from take-home pay, regular bills, irregular costs and savings transfers, without mistaking leftover cash for savings.',summary:'Give income, spending, savings transfers and leftover cash their own jobs.',intro:'A monthly budget shows where your incoming cash is meant to go. It helps most by making your commitments visible, including the costs that don’t show up every month.',takeaway:'What’s left over each month is your income minus everything you entered as going out. If you entered a savings transfer, that money already has a job. Anything left over is extra cash with no job yet. It isn’t automatically savings.',category:'Income & Budgeting',relatedCalculator:'budget',calculatorAssociations:['budget','savings-goal','debt-snowball'],reviewedAt:'2026-12-10',relatedGuides:['savings-rate-vs-cash-flow','how-much-to-save','gross-vs-net-pay'],ogHeadline:'Where does this month’s money go?',ogSubheadline:'Bills, savings transfers and the cash left unassigned.',fixtureIds:['budget-0','budget-500'],
sections:[
{id:'income-basis',heading:'Start with the income you actually get',body:`Take-home pay works well for a cash budget, because payroll deductions are already gone. If you mix gross salary with bills paid from your bank account, you can seem to have more cash than really arrives. A yearly salary estimate divided by twelve is an average, not what arrives each month.

If your income changes from month to month, one month may not tell the full story. Try three versions: a lower month, a typical month from your real records, and a higher month. None of them is certain. The calculator uses the numbers you enter; it doesn’t predict changing income.

Timing matters too. The CFPB’s cash-flow tool tracks when money comes in and when it goes out. A month can look fine overall and still come up short before a bill is due, if your pay arrives later.`,sources:['budget']},
{id:'outflows',heading:'List every bill, even the irregular ones',body:`Regular expenses include housing, food, transportation, utilities and insurance. Debt payments use up monthly cash too. Savings transfers also give your cash a job, even though moving money between your own accounts isn’t spending.

A $600 yearly bill works out to $50 a month when spread over twelve months. Setting money aside each month for a known future cost is often called a sinking fund. But if the bill is due soon and you haven’t saved anything yet, one month’s set-aside won’t be enough.

Count each thing once. If a credit-card purchase is already in its spending category, don’t count the later card payment as new spending too. Paying down an old balance is a different commitment. Likewise, a savings transfer isn’t also cash that’s still free to use.`},
{id:'example',heading:'Example: give $500 of the leftover a job',body:`Start with $5,000 of monthly take-home pay. Enter $1,500 for housing and $2,200 for other expenses, for $3,700 in total. You have $1,300 left over each month. That’s $1,300 ÷ $5,000 = 26% of income left over.

Now add a $500 savings transfer as an outflow. Your outflows grow to $4,200, and what’s left over drops to $800. The share of income left over becomes 16%. Your planned savings transfer is 10% of take-home pay: $500 ÷ $5,000.

These percentages measure different things. The first $1,300 was room left in your plan. It didn’t mean $1,300 had gone into savings. After the $500 transfer, you can still give the $800 a job, keep it as spending money, or let it cover costs missing from the plan.`,exhibits:['budget']},
{id:'deficits-and-zero',heading:'When you come up short or have no income',body:`If your outflows are more than your income, you come up short. For example, $5,500 going out against $5,000 coming in leaves a $500 gap. The calculator shows this as “Short each month.” It doesn’t say whether the gap is covered by savings, new borrowing, late payments or a typing mistake.

With zero income, the calculator can still work out the dollar amount. With $100 going out, the result is −$100. But you can’t divide by zero income. So MoneyBasis leaves the % of income left over blank instead of showing 0%. A 0% would wrongly suggest a real ratio.

Savings can carry you through a month with little or no income. But drawing down savings is not the same as earning new income.`},
{id:'transfers-and-timing',heading:'Monthly averages vs. the bill calendar',body:`A monthly average helps you compare ongoing costs with average income. A bill calendar shows which dates need cash. Insurance, tuition, repairs and holidays can come in lumps, even when the yearly average is easy to handle. A sinking-fund balance is money you’ve built up for those later costs.

Transfers between your own accounts may show up as a withdrawal on one statement and a deposit on another. Counting both as income and spending makes your activity look bigger without changing where you stand. Treat the transfer as a job for your cash, not a purchase.

Paying down debt principal works the same way. It is cash going out today, and it shrinks what you owe. A cash budget tracks the payment. A net-worth statement shows the smaller balance. Neither view replaces the other.`},
{id:'reviewing',heading:'Use the result to ask good questions',body:`A category breakdown shows where your dollars are planned to go. It can’t decide what spending is right for you. The useful questions are concrete. Is a yearly bill missing? Has a payroll deduction been counted twice? Does the transfer you want fit? Will cash arrive before the next due date?

The calculator doesn’t connect to your bank, check transactions or make transfers happen. Categories are just labels you can edit. Comparing your plan with your real records over time can show missing or mistimed amounts.

A budget is also not a savings goal calculation. The goal tool works out how much to set aside to reach a target by a deadline. The budget tests whether that amount fits your cash flow. The two connect through a planned transfer, not by calling every leftover dollar “saved.”`},
],exercise:'Enter $5,000 income, $1,500 housing and $2,200 other expenses. Check that $1,300 is left over each month. Add a $500 savings category and check that $800 is left over, which is 16% of income. Compare that with the separate 10% savings-transfer rate. Then add your irregular costs as monthly amounts.',
},
{
slug:'savings-rate-vs-cash-flow',title:'Savings Rate vs Remaining Cash Flow',seoTitle:'Savings Rate vs Remaining Cash Flow',description:'See the difference between leftover cash and real savings transfers, then compare savings rates based on take-home pay, gross pay and employer contributions.',summary:'A percentage only means something when you know what’s divided by what.',intro:'Money left over after your bills isn’t proof that you saved it. A useful savings rate starts with a real or planned savings amount. It also says exactly which income it divides by.',takeaway:'The budget calculator’s percentage is the share of income left over: leftover cash divided by the income you entered. A savings-transfer rate uses only money you’ve set aside for savings. The two percentages can move in opposite directions.',category:'Income & Budgeting',relatedCalculator:'budget',calculatorAssociations:['budget','savings-goal','retirement'],reviewedAt:'2026-12-10',relatedGuides:['monthly-budget','gross-vs-net-pay','how-much-to-save'],ogHeadline:'Unassigned cash is not yet savings',ogSubheadline:'Match the dollars before you compare the percentages.',fixtureIds:['budget-0','budget-500'],
sections:[
{id:'define-the-measures',heading:'Name the dollars first',body:`Income is the money coming in over a set period, such as a month. Expenses and other outflows are the amounts you’ve given a job. Leftover cash is the difference. A savings transfer is one specific job: moving money to savings. It may have already happened, or it may still be a plan.

The MoneyBasis budget calculator subtracts every category you enter from income. That includes a category named Savings. It shows the result as “Left over each month.” Then it divides that amount by income to get the % of income left over. It doesn’t assume the leftover money was deposited, invested or still there at the end of the month.

A budget plan also isn’t the same as checking your accounts. A plan shows what you expect to happen. Checking your accounts shows what did happen. Label each transfer as planned or done. Otherwise a budget entry can seem to grow your balance when it hasn’t.`,sources:['budget']},
{id:'example',heading:'Same $5,000, different stories',body:`Say you have $5,000 of take-home pay and $3,700 of expenses, with no savings transfer entered. You have $1,300 left over, or 26% of income. If you didn’t actually save anything that month, your savings-transfer rate is zero. The leftover amount alone doesn’t prove otherwise.

Now add a planned $500 savings transfer. Outflows rise to $4,200, and $800 is left over. That’s 16% of take-home pay. Your planned savings-transfer rate is 10%. The share left over went down, but you aren’t saving less. Some of the cash that had no job now has one.

What if you later move the $800 to savings too, and keep it there? Then total transfers are $1,300. That’s a 26% transfer rate on take-home pay. But it’s a separate step you take or plan. The first budget result didn’t tell you it would happen.`,exhibits:['budget']},
{id:'denominators',heading:'Gross pay vs. take-home pay',body:`Dividing $500 by $5,000 compares savings transfers with take-home cash. It leaves out retirement contributions taken from your paycheck before that cash arrived. A broader measure can include them, but it needs an income figure that matches.

Here’s a separate example. Say you earn $8,000 a month before taxes. You put $400 into a retirement plan through payroll and save $500 from take-home pay. Your employer adds $200. Your own saving is $900, which is 11.25% of gross pay. Now count the employer’s money in both savings and pay. You get $1,100 ÷ $8,200, or about 13.41%.

These are chosen definitions, not a universal rule. Dividing the $1,100 by $8,000 instead would answer a different question. To compare people or months fairly, treat pay, transfers and the income you divide by the same way each time.`,exhibits:['savings-rate'],sources:['retirementTax']},
{id:'transfers-versus-growth',heading:'Leave investment growth out',body:`An account balance can grow from deposits, market gains, interest or transfers from another account. Looking only at the ending balance mixes these together. A savings-transfer measure counts only the money you put in. It doesn’t count a market gain as saving from this month’s income.

Moving money you already had from one account to another isn’t new saving. A sinking-fund transfer for a future yearly bill is good cash planning. But once you spend it on that bill, less stays saved over the longer run. If you count deposits but ignore withdrawals, you can overstate what you’ve really kept.

Paying down debt principal also helps, because you owe less. Some broader measures count it. The transfer rate used here doesn’t quietly include it. Either choice can be useful, as long as the definition stays clear.`},
{id:'zero-and-deficit',heading:'When the percentage is negative or blank',body:`A negative result means more money went out than came in. The calculator labels it “Short each month.” You might still move money to savings that month while drawing down another account or borrowing. A positive transfer rate on its own would hide that bigger gap.

With zero income, you can’t divide by income. MoneyBasis still shows the dollar amount, but it won’t make up a 0% share of income left over. A savings rate with zero income needs to stay blank too.

Employer contributions, payroll contributions, transfers from take-home pay and leftover cash each need their own label. None of these numbers is a universal target or a verdict on your household. Their job is to make your money’s movements clear. That helps you connect a budget, a specific savings goal and a retirement contribution plan.`},
],exercise:'Use the $5,000 budget example and add or remove the $500 savings transfer. Watch the amount left over each month change. Then work out the transfer rate separately, dividing by the same take-home pay. If you add payroll or employer retirement contributions to a broader measure, write down what you’re dividing and what you’re dividing by before you compare percentages.',
},
];
