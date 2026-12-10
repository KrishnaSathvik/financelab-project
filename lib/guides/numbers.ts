import data from './fixtures.json';
const values: Record<string, number> = data.values;
export const money = (key: string) => {
  if (!(key in values)) throw new Error(`Missing editorial value: ${key}`);
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(values[key]);
};
export const percent = (key: string, digits = 4) => {
  if (!(key in values)) throw new Error(`Missing editorial value: ${key}`);
  return `${values[key].toFixed(digits)}%`;
};
/** Whole-dollar display for large planning figures, e.g. $900,000. */
export const whole = (key: string) => {
  if (!(key in values)) throw new Error(`Missing editorial value: ${key}`);
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(values[key]);
};
export const count = (key: string) => {
  if (!(key in values)) throw new Error(`Missing editorial value: ${key}`);
  return String(Math.round(values[key]));
};
