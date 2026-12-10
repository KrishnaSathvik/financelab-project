import type { Metadata } from "next";
import { CalculatorDirectory } from "@/components/calculators/directory";

export const metadata: Metadata = {
  title: { absolute: "Financial Calculators — Mortgage, Investing, Debt & More | MoneyBasis" },
  description:
    "Explore free MoneyBasis calculators for mortgages, investing, retirement, budgeting, debt, savings, salary, net worth and rent vs buy decisions.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return <CalculatorDirectory />;
}
