import type { GuideContent } from '../types';
import { money as m } from '../numbers';
export const homeGuides: GuideContent[] = [
{
  slug: 'mortgage-amortization', title: 'How Mortgage Amortization Works', seoTitle: 'How Mortgage Amortization Works',
  description: 'Follow a fixed-rate mortgage from the first payment to the last, with principal, interest, escrow and yearly balance examples.',
  summary: 'See how the same loan payment slowly shifts from interest to principal.',
  intro: 'Your mortgage payment can stay the same every month, but what it pays for changes. As the balance falls, less of each payment goes to interest. More goes toward owning your home outright.',
  takeaway: 'Your principal-and-interest payment can stay fixed while the split inside it changes. Taxes, insurance and other costs of owning a home are not part of that math.',
  category: 'Home & Mortgage', relatedCalculator: 'mortgage', calculatorAssociations: ['mortgage','loan-payoff','rent-vs-buy'], reviewedAt: '2026-12-10',
  relatedGuides: ['15-vs-30-year-mortgage','loan-prepayments','rent-vs-buy-costs'], ogHeadline: 'Where your mortgage payment goes', ogSubheadline: 'Principal, interest and the balance over time.', fixtureIds: ['mortgage'],
  sections: [
    {id:'balance-and-payment',heading:'What you owe vs. what you pay',body:`Principal is the part of the loan you still owe. Interest is what the lender charges you to borrow it. Amortization is how your scheduled payments shrink the balance until the loan is paid off.

With a fixed-rate loan, three things set your principal-and-interest payment: the loan amount, the note rate and the number of payments. Interest is figured on the balance you still owe. The rest of the payment lowers your principal.

So a big payment doesn’t always mean a big drop in debt. Interest gets paid first. Late in the loan, the same payment wipes out far more principal than it did at the start.`,sources:['mortgage']},
    {id:'rate-and-timing',heading:'Use the note rate, and know the timing',body:`The note rate is the rate in your loan contract, and it sets your interest. APR is a wider measure of borrowing cost that also counts certain fees. Using APR instead can give you the wrong payment, so MoneyBasis asks for the yearly note rate.

The calculator divides that rate by 12. Each month, it charges interest on the starting balance, then subtracts the payment at month end. Real statements can differ because of dates, rounding, escrow changes or loan terms. This is a planning schedule, not a payoff quote.

At a 0% rate, there is no interest. The payment is just the loan amount divided by the number of monthly payments. If your down payment equals the price, there is no loan at all. You still pay property taxes, insurance and upkeep.`,sources:['apr']},
    {id:'example',heading:'Example: a $320,000 loan at 6.5%',body:`Say you buy a $400,000 home with $80,000 down. Your loan is $320,000 at a fixed 6.5% note rate. The term is 30 years, or 360 monthly payments. Your principal-and-interest payment is ${m('mortgage.payment')}, rounded to the cent.

In month one, interest is $320,000 × 0.065 ÷ 12 = ${m('mortgage.firstInterest')}. The rest of the unrounded payment, ${m('mortgage.firstPrincipal')}, goes to principal. The next month starts with a smaller balance, so its interest is smaller too. This shift happens on its own, with no extra payment.

The yearly snapshots below show the payments made in each chosen year. Each balance is what’s left after that year’s last payment. Over the full term, you’d pay ${m('mortgage.totalInterest')} in interest under these assumptions. Cells are rounded to cents, so adding them by hand can be off slightly.`,exhibits:['mortgage']},
    {id:'housing-cost',heading:'Escrow and other costs are separate',body:`An escrow account collects money for bills like property taxes and homeowners insurance. That money does not pay down your loan. If those bills change, the total your servicer collects changes too.

For example, $4,800 a year in property tax and $2,400 a year in insurance add $600 a month. Add $100 a month in HOA dues and $50 in PMI, and the example’s monthly cost is ${m('mortgage.totalCost')}. HOA dues may be paid on their own, not through the servicer. Maintenance is a cost too, but it isn’t in this estimate.

Private mortgage insurance (PMI) protects the lender against certain losses. It doesn’t pay your mortgage for you. Its cost, and when it can be canceled, depend on your loan. MoneyBasis includes the monthly PMI you enter. It doesn’t work out when PMI can end.`,sources:['housing','pmi']},
    {id:'changing-the-loan',heading:'Extra payments, recasting and refinancing',body:`Paying extra toward principal lowers the balance sooner. If your regular payment stays the same, the loan can end earlier and cost less interest. But sending extra money doesn’t mean the lender will lower your required payment. Your loan contract and payment instructions decide how it’s applied.

A recast usually resets your payments over the rest of the term after you pay down principal. Your rate stays the same. Whether you can recast, the minimum paydown and the fees depend on the lender. A refinance replaces your loan with a new one, with its own rate, term and closing costs. Adding an extra payment to this schedule models neither one.

A shorter term changes both the payment and the total interest. To see the term’s effect alone, keep the loan amount and note rate the same while you compare terms. Real offers may have different rates, so this explains the math, not what loan you can get.`,sources:['housing','recast']},
    {id:'reading-the-schedule',heading:'How to read the schedule',body:`The principal column shows how much debt you paid off. The interest column shows what borrowing cost you in that period. A year-end balance is what you still owe. It isn’t another yearly cost, so don’t add it to the payments.

The schedule assumes a fixed rate, on-time monthly payments and no changes to the loan. It leaves out tax breaks, selling costs, what your money could earn elsewhere and future changes in home costs. Those matter for housing choices, but they don’t change the math shown here.`},
  ],
  exercise: 'Enter a $400,000 price, $80,000 down, a 6.5% note rate and a 30-year term. Leave taxes, insurance, HOA and PMI at zero to match the schedule. Compare the first payment with year 20. Then change only the term to 15 years. Last, add your own estimates for the other costs of owning.',
},
{
  slug:'rent-vs-buy-costs',title:'Rent vs Buy: Compare Cash Costs, Equity and Opportunity Cost',seoTitle:'Rent vs Buy: Cash Costs, Equity and Opportunity Cost',
  description:'See how MoneyBasis compares renting and buying with equal resources, including both investment portfolios, mortgage payoff and selling costs.',
  summary:'Follow the same starting money and monthly budget down two housing paths.',
  intro:'Rent and a mortgage payment don’t buy the same thing. A fair comparison tracks cash costs, debt left, home equity and investments on both paths.',
  takeaway:'MoneyBasis gives both paths the same starting money and the same monthly budget. Whichever path spends less on housing invests the difference. That includes the owner once the mortgage is paid off.',
  category:'Home & Mortgage',relatedCalculator:'rent-vs-buy',calculatorAssociations:['rent-vs-buy','mortgage','net-worth'],reviewedAt:'2026-12-10',relatedGuides:['how-much-house-can-i-afford','mortgage-amortization','net-worth'],ogHeadline:'Rent, buy and the money between',ogSubheadline:'Cash costs, equity and two investment portfolios.',fixtureIds:['rent-buy-1','rent-buy-10','rent-buy-11','rent-buy-cheaper-owner','rent-buy-cheaper-renter'],
  sections:[
    {id:'same-resources',heading:'Give both paths the same money',body:`The buying path spends cash on a down payment and closing costs. The renting path starts with that same amount invested. Otherwise, one side would have more money before either paid a housing bill.

A down payment turns cash into home equity. It isn’t used up the way a closing fee is. In this model, closing costs lower the buyer’s starting position. The renter’s money earns the return you choose, which can be positive, zero or negative.

Each month, both paths get a shared budget equal to the larger of the two housing costs. The side that spends less invests the difference, after that month’s growth. It’s for comparison only. It doesn’t mean a household can afford either amount.`},
    {id:'two-paths',heading:'Follow the two paths',body:`BUY: starting cash → down payment plus closing costs → home equity. Monthly budget → mortgage payment plus property tax, homeowners insurance and maintenance → anything left goes into the owner’s investments.

RENT + INVEST: the same starting cash → the renter’s investments. The same monthly budget → rent plus renters insurance → anything left goes into those investments.

At the end date, the buyer’s net position is home value minus the mortgage left, plus the owner’s investments. The renter’s net position is the renter’s investments. These are estimates, not scores for your life. Location, flexibility, moving plans, repairs and the value of living in a certain home are outside the math.`,exhibits:['rent-buy']},
    {id:'example',heading:'Example: zero rates show the bookkeeping',body:`Take a $120,000 home with 20% down ($24,000). The $96,000 mortgage is repaid over ten years at zero interest. Rent is $800 a month. For this teaching example only, set everything else to zero: closing costs, property taxes, both insurance inputs, maintenance, appreciation, rent growth and investment returns. This is not a real market scenario.

Both paths start with $24,000: equity for the buyer, investments for the renter. For ten years, both spend $800 a month, and every mortgage dollar pays down principal. After one year, buyer equity is $33,600 and the renter still has $24,000. After ten years, the loan is paid off and buyer equity is $120,000.

In year eleven, the owner has no mortgage payment. The renter still pays $800 a month, so the owner invests that same $800. The owner’s investments reach $9,600, and the buyer’s net position reaches $129,600. The renter still has $24,000.

It works both ways before payoff. If rent is $1,000, the owner invests $200 a month and ends year one at $36,000. If rent is $400, the renter invests $400 a month and ends year one at $28,800, while buyer equity is $33,600. These are separate test cases. All other inputs stay at zero.`},
    {id:'costs-and-equity',heading:'Principal is spending that builds equity',body:`Mortgage principal uses up monthly cash, but it also lowers your debt. Property tax, insurance and maintenance are other costs of owning, and they don’t build matching equity. A repair can keep a home livable without raising its sale price dollar for dollar.

The calculator counts the ownership costs and renters insurance you enter. It also subtracts your selling-cost percentage from the buyer’s position. It leaves out HOA dues, PMI, income taxes and moving costs. The mortgage calculator has some different cost fields, and this comparison doesn’t automatically include them.

Equity is home value minus mortgage debt. Getting at it may mean selling or borrowing, which takes time, approval and money. So wealth tied up in a home isn’t cash for groceries or a surprise bill.`,sources:['housing']},
    {id:'growth-assumptions',heading:'Growth rates apply to different things',body:`Home value grows at an effective yearly rate. Rent goes up once a year. In this simple model, property tax, homeowners insurance and maintenance also rise yearly at the home-appreciation rate. They have no inflation settings of their own.

Investments use the yearly nominal rate divided by 12, compounded monthly in both portfolios. Home value uses a different method, so the same percentage in both fields won’t grow the same way.

Real costs don’t have to follow home prices, and returns don’t arrive smoothly. Steady rates are scenario settings, not market averages. Trying a few labeled scenarios can show which inputs drive the result. It can’t tell you how likely each one is.`},
    {id:'horizon-and-crossover',heading:'Time matters, and the lead can flip',body:`Closing costs come near the start. Mortgage paydown, investment growth and ongoing costs build up over time. So how long you stay changes the result. You can’t multiply a one-year result by ten to get a ten-year one.

MoneyBasis shows the first point it checks where the buyer’s position meets or beats the renter’s. A tie counts. That crossover may not last. Later cash flows, the end of mortgage payments, shifting costs and different growth rates can flip it back.

Because the buyer’s position subtracts your selling-cost percentage, it’s close to sale proceeds plus investments. Moving costs are still left out, and so are tax deductions and capital-gains tax. Keep those limits in view.`},
  ],exercise:'Rebuild the zero-rate example: a $120,000 price, 20% down, a ten-year term and $800 rent. Set every cost and growth input to zero, including selling costs. Compare stays of 1, 10 and 11 years. Then change only rent to $1,000 or $400 for a one-year comparison, and see which portfolio gets the monthly difference. Last, swap in your own estimates.',
},
];
