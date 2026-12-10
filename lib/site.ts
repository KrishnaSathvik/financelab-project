export const SITE_NAME = "MoneyBasis";
export const SITE_TAGLINE = "Clear tools for everyday money decisions.";
export const SITE_TITLE =
  "MoneyBasis — Free Financial Calculators for Everyday Money Decisions";
export const SITE_DESCRIPTION =
  "Free calculators for mortgages, investing, retirement, budgeting, debt, savings and more. Clear results, transparent formulas and no account required.";
export const SITE_SHORT_DESCRIPTION =
  "MoneyBasis provides free financial calculators for everyday money decisions.";
export const SITE_STANDARD_DESCRIPTION =
  "MoneyBasis is a free, privacy-first collection of financial calculators for mortgages, investing, retirement, budgeting, debt, savings and everyday money planning. Calculations are designed to be clear, transparent and easy to understand.";
export const SITE_LONG_DESCRIPTION =
  "MoneyBasis helps people understand the numbers behind everyday financial decisions through free interactive calculators, visual breakdowns and transparent calculations. Explore mortgage payments, investment growth, retirement savings, debt payoff, budgeting, net worth, savings goals and rent-versus-buy scenarios without creating an account.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://moneybasis.app";
const PRODUCTION_GA_ID = "G-5S6MBPSWG6";
/**
 * GA4 measurement ID. An explicit NEXT_PUBLIC_GA_ID always wins (set it to an
 * empty string to disable). Otherwise only Vercel production builds report, so
 * local runs, previews and forks never send data to the production property.
 */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? (process.env.VERCEL_ENV === "production" ? PRODUCTION_GA_ID : "");
export const GITHUB_URL =
  "https://github.com/KrishnaSathvik/financelab-project";
export const AUTHOR_NAME = "Krishna Sathvik";
export const TAX_YEAR = 2026;
/** Date calculator and site pages last changed in substance; bump it with content updates (used by the sitemap). */
export const SITE_CONTENT_UPDATED = "2026-12-10";
export const DISCLAIMER_LINE =
  "Educational estimates only. MoneyBasis does not provide financial, investment, tax or legal advice.";
export const THEME_COLOR = "#ffffff";
export const THEME_COLOR_DARK = "#0a0a0a";

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}
