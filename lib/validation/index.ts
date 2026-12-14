/** `message` is plain language for people; `label` names the on-screen field it belongs to. */
export type FieldError = { field: string; message: string; label?: string };
export type Warning = FieldError;
export type ValidationResult = { valid: true; warnings: Warning[] } | { valid: false; errors: FieldError[] };
export type Model = 'mortgage' | 'investment' | 'salary' | 'loan-payoff' | 'net-worth' | 'budget' | 'retirement' | 'savings-goal' | 'debt' | 'rent-buy';
type Rule = { min?: number; max?: number; optional?: boolean; months?: boolean; integer?: boolean; choices?: readonly unknown[]; text?: boolean };
const money: Rule = { min: 0, max: 1e12 };
const optionalMoney: Rule = { ...money, optional: true };
const rate: Rule = { min: 0, max: 100 };
const growth: Rule = { min: -99.99, max: 100 };
const optionalGrowth: Rule = { ...growth, optional: true };
const term: Rule = { min: 1 / 12, max: 100, months: true };
const horizon: Rule = { ...term, min: 0 };
/** On-screen labels for engine fields, so errors can point at the field a person sees. */
const fieldLabels: Record<Model, Record<string, string>> = {
  mortgage: { homePrice: 'Home price', downPayment: 'Down payment', annualRatePercent: 'Interest rate', termYears: 'Loan term', annualPropertyTax: 'Property tax (annual)', annualInsurance: 'Home insurance (annual)', monthlyHoa: 'HOA (monthly)', monthlyPmi: 'PMI (monthly)' },
  investment: { startingAmount: 'Initial investment', monthlyContribution: 'Monthly contribution', annualReturnPercent: 'Annual return', years: 'Time period', compoundingFrequency: 'Compounding frequency', contributionIncreasePercent: 'Annual contribution increase', inflationPercent: 'Inflation' },
  salary: { annualSalary: 'Annual salary', hourlyRate: 'Hourly rate', hoursPerWeek: 'Hours per week', weeksPerYear: 'Weeks per year', filingStatus: 'Filing status', taxYear: 'Tax year', traditional401k: '401(k)', healthInsurance: 'Health insurance', otherPretax: 'Other pre-tax deductions', deductions: 'Pre-tax deductions' },
  'loan-payoff': { balance: 'Current loan balance', annualRatePercent: 'Interest rate', monthlyPayment: 'Current monthly payment', extraPayment: 'Extra monthly payment', oneTimeExtra: 'One-time extra payment', startMonth: 'Start month' },
  'net-worth': { assets: 'Assets', debts: 'Debts', liabilities: 'Debts', monthlySavings: 'Monthly savings', monthlyDebtPaydown: 'Monthly debt payments', assetReturnPercent: 'Expected asset growth', debtInterestPercent: 'Average debt rate', years: 'Projection' },
  budget: { monthlyIncome: 'Take-home income', categories: 'Categories', amount: 'A category amount' },
  retirement: { currentAge: 'Current age', retirementAge: 'Retirement age', currentSavings: 'Current retirement savings', monthlyContribution: 'Monthly contribution', annualReturnPercent: 'Expected annual return', monthlyNeed: 'Monthly retirement spending (today’s dollars)', inflationPercent: 'Inflation', contributionIncreasePercent: 'Annual contribution increase', withdrawalRatePercent: 'Withdrawal rate', lifeExpectancy: 'Life expectancy' },
  'savings-goal': { goalAmount: 'Goal amount', alreadySaved: 'Already saved', years: 'Years to target', annualReturnPercent: 'Expected return' },
  debt: { monthlyBudget: 'Total amount available each month', debts: 'Debts', balance: 'A debt balance', rate: 'A debt interest rate', minimumPayment: 'A minimum payment' },
  'rent-buy': { homePrice: 'Home price', downPaymentPercent: 'Down payment', mortgageRatePercent: 'Mortgage rate', monthlyRent: 'Monthly rent', appreciationPercent: 'Home appreciation', investmentReturnPercent: 'Expected investment return', rentIncreasePercent: 'Annual rent increase', loanTermYears: 'Loan term', annualPropertyTax: 'Property tax', annualInsurance: 'Insurance', annualMaintenance: 'Maintenance', closingCostPercent: 'Closing costs', sellingCostPercent: 'Selling costs', monthlyRenterInsurance: 'Renter insurance', yearsToStay: 'Years you plan to stay' },
};
export function fieldLabel(model: Model, field: string) {
  const labels = fieldLabels[model];
  return labels[field] ?? labels[field.split('.').pop() ?? ''] ?? labels[field.split('.')[0]] ?? 'An input';
}
const plain = (value: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
const schemas: Record<Model, Record<string, Rule>> = {
  mortgage: { homePrice: money, downPayment: money, annualRatePercent: rate, termYears: term, annualPropertyTax: optionalMoney, annualInsurance: optionalMoney, monthlyHoa: optionalMoney, monthlyPmi: optionalMoney },
  investment: { startingAmount: money, monthlyContribution: money, annualReturnPercent: growth, years: horizon, compoundingFrequency: { optional: true, choices: ['annually', 'semiannually', 'quarterly', 'monthly', 'daily'] }, contributionIncreasePercent: optionalGrowth, inflationPercent: optionalGrowth },
  salary: { mode: { choices: ['salary', 'hourly'] }, annualSalary: optionalMoney, hourlyRate: optionalMoney, hoursPerWeek: { min: 0.01, max: 168 }, weeksPerYear: { min: 0.01, max: 52 }, filingStatus: { choices: ['single', 'mfj', 'hoh'] }, taxYear: { optional: true, choices: [2025, 2026] }, state: { optional: true, choices: ['NONE'] }, traditional401k: optionalMoney, healthInsurance: optionalMoney, otherPretax: optionalMoney },
  'loan-payoff': { balance: money, annualRatePercent: rate, monthlyPayment: money, extraPayment: money, oneTimeExtra: optionalMoney, startMonth: { min: 1, max: 1200, integer: true, optional: true } },
  'net-worth': { assets: money, debts: money, monthlySavings: money, monthlyDebtPaydown: money, assetReturnPercent: growth, debtInterestPercent: rate, years: { ...horizon, optional: true } },
  budget: { monthlyIncome: money },
  retirement: { currentAge: horizon, retirementAge: horizon, currentSavings: money, monthlyContribution: money, annualReturnPercent: growth, monthlyNeed: money, inflationPercent: optionalGrowth, contributionIncreasePercent: optionalGrowth, withdrawalRatePercent: { ...rate, optional: true }, lifeExpectancy: { min: 0, max: 120, months: true, optional: true } },
  'savings-goal': { goalAmount: money, alreadySaved: money, years: term, annualReturnPercent: growth },
  debt: { monthlyBudget: money, method: { optional: true, choices: ['snowball', 'avalanche'] } },
  'rent-buy': { homePrice: money, downPaymentPercent: rate, mortgageRatePercent: rate, monthlyRent: money, appreciationPercent: growth, investmentReturnPercent: growth, rentIncreasePercent: growth, loanTermYears: { ...term, optional: true }, annualPropertyTax: optionalMoney, annualInsurance: optionalMoney, annualMaintenance: optionalMoney, closingCostPercent: { ...rate, optional: true }, sellingCostPercent: { ...rate, optional: true }, monthlyRenterInsurance: optionalMoney, yearsToStay: { ...horizon, optional: true } },
};
export function validate(model: Model, value: unknown): ValidationResult {
  const errors: FieldError[] = [];
  const warnings: Warning[] = [];
  const fail = (field: string, message: string) => errors.push({ field, message, label: fieldLabel(model, field) });
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { valid: false, errors: [{ field: 'input', message: 'Enter a valid calculator input.' }] };
  const input = value as Record<string, unknown>;
  function check(field: string, value: unknown, rule: Rule) {
    if (value === undefined && rule.optional) return;
    if (rule.choices) { if (!rule.choices.includes(value)) fail(field, 'Choose one of the options.'); return; }
    if (rule.text) { if (typeof value !== 'string' || value.length > 200) fail(field, 'Use 200 characters or fewer.'); return; }
    if (typeof value !== 'number' || !Number.isFinite(value)) { fail(field, 'Enter a number.'); return; }
    if (value < (rule.min ?? -Infinity)) fail(field, rule.min === 0 ? 'Can’t be negative.' : `Must be at least ${plain(rule.min!)}.`);
    else if (value > (rule.max ?? Infinity)) fail(field, `Must be ${plain(rule.max!)} or less.`);
    if (rule.integer && !Number.isInteger(value)) fail(field, 'Enter a whole number.');
    if (rule.months && Math.abs(value * 12 - Math.round(value * 12)) > 1e-7) fail(field, 'Use whole months, for example 1.5 years.');
    if (/Return|appreciation/.test(field) && value > 15) warnings.push({ field, message: 'This is a high growth assumption.' });
  }
  for (const [field, rule] of Object.entries(schemas[model])) check(field, input[field], rule);
  function rows(field: string, fields: Record<string, Rule>, ids = false) {
    const list = input[field];
    if (!Array.isArray(list) || list.length > 100) { fail(field, 'Use 100 rows or fewer.'); return []; }
    const seen = new Set();
    list.forEach((row, i) => {
      if (!row || typeof row !== 'object' || Array.isArray(row)) { fail(field, 'One of the rows is incomplete.'); return; }
      for (const [key, rule] of Object.entries(fields)) check(`${field}.${i}.${key}`, row[key], rule);
      if (ids && (typeof row.id !== 'string' || !row.id || seen.has(row.id))) fail(`${field}.${i}.id`, 'Each row needs a unique nonempty ID.');
      seen.add(row.id);
    });
    return list;
  }
  if (model === 'budget') rows('categories', { name: { text: true }, amount: money });
  if (model === 'debt') {
    const debts = rows('debts', { id: { text: true }, name: { text: true }, balance: money, rate, minimumPayment: money }, true);
    const minimum = debts.reduce((sum, d) => sum + (d && d.balance > 0 ? Math.min(d.minimumPayment, d.balance * (1 + d.rate / 1200)) : 0), 0);
    if (typeof input.monthlyBudget === 'number' && (minimum - input.monthlyBudget > Math.abs(minimum) * Number.EPSILON * 32 || (input.monthlyBudget === 0 && debts.some(d => d?.balance > 0)))) fail('monthlyBudget', 'Must cover all minimum payments.');
  }
  if (model === 'mortgage' && Number(input.downPayment) > Number(input.homePrice)) fail('downPayment', 'Can’t be more than the home price.');
  if (model === 'retirement') {
    if (Number(input.retirementAge) < Number(input.currentAge)) fail('retirementAge', 'Can’t be before your current age.');
    if (Number(input.lifeExpectancy ?? 90) < Number(input.retirementAge)) fail('lifeExpectancy', 'Can’t be before your retirement age.');
  }
  if (model === 'salary') {
    const gross = input.mode === 'hourly' ? Number(input.hourlyRate) * Number(input.hoursPerWeek) * Number(input.weeksPerYear) : Number(input.annualSalary);
    if (!Number.isFinite(gross)) fail(input.mode === 'hourly' ? 'hourlyRate' : 'annualSalary', 'Enter your pay.');
    const deductions = Number(input.traditional401k ?? 0) + Number(input.healthInsurance ?? 0) + Number(input.otherPretax ?? 0);
    if (deductions > gross) fail('deductions', 'Can’t be more than your gross pay.');
  }
  return errors.length ? { valid: false, errors } : { valid: true, warnings };
}
export class InputValidationError extends Error {
  constructor(public errors: FieldError[]) { super(errors.map(e => `${e.label ?? e.field}: ${e.message}`).join(' ')); this.name = 'InputValidationError'; }
}
export function assertValid(model: Model, input: unknown) {
  const result = validate(model, input);
  if (!result.valid) throw new InputValidationError(result.errors);
}

/** Saved net-worth ledgers and URL payloads use the same financial constraints as engines. */
export function validatePayload(model: Model, value: unknown): ValidationResult {
  if (model !== 'net-worth' || !value || typeof value !== 'object' || !Array.isArray((value as Record<string, unknown>).assets)) return validate(model, value);
  const input = value as Record<string, unknown>;
  const errors: FieldError[] = [];
  for (const key of ['assets', 'liabilities']) {
    const list = input[key];
    const ids = new Set();
    if (!Array.isArray(list) || list.length > 100) { errors.push({ field: key, message: 'Use 100 rows or fewer.', label: fieldLabel(model, key) }); continue; }
    for (const item of list) {
      if (!item || typeof item.id !== 'string' || !item.id || ids.has(item.id) || typeof item.name !== 'string' || item.name.length > 200 || typeof item.group !== 'string' || item.group.length > 200 || typeof item.amount !== 'number' || !Number.isFinite(item.amount) || item.amount < 0 || item.amount > 1e12) errors.push({ field: key, message: 'Every amount must be a number of zero or more.', label: fieldLabel(model, key) });
      ids.add(item?.id);
    }
  }
  if (errors.length) return { valid: false, errors };
  const sum = (rows: unknown) => (rows as { amount: number }[]).reduce((s, r) => s + r.amount, 0);
  return validate(model, { ...input, assets: sum(input.assets), debts: sum(input.liabilities) });
}
export const modelForSlug: Record<string, Model> = { mortgage: 'mortgage', 'compound-interest': 'investment', 'salary-hourly': 'salary', 'loan-payoff': 'loan-payoff', 'net-worth': 'net-worth', budget: 'budget', retirement: 'retirement', 'savings-goal': 'savings-goal', 'debt-snowball': 'debt', 'rent-vs-buy': 'rent-buy' };
