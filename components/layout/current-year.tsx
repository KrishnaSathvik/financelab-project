"use client";

import { useToday } from "@/lib/use-today";

/** Copyright year that stays current without a rebuild. */
export function CurrentYear({ fallback }: { fallback: number }) {
  return <>{useToday()?.getFullYear() ?? fallback}</>;
}
