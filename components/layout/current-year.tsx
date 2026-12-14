"use client";

import { useToday } from "@/lib/use-today";

/** Footer line with a year that stays current without a rebuild. One text node, so screen readers keep its spaces. */
export function CopyrightLine({ fallback, name }: { fallback: number; name: string }) {
  const year = useToday()?.getFullYear() ?? fallback;
  return <>{`© ${year} ${name}. Educational estimates, not financial advice.`}</>;
}
