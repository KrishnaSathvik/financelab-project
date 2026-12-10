"use client";

import { useSyncExternalStore } from "react";

let today: Date | null = null;
const subscribe = () => () => {};
const getSnapshot = () => (today ??= new Date());
const getServerSnapshot = () => null;

/**
 * Today's date on the client, `null` during server rendering and hydration.
 * Calculator pages are prerendered at build time, so formatting `new Date()`
 * during render would bake a stale date into the HTML and mismatch on hydrate.
 */
export function useToday(): Date | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function formatMonthYear(date: Date | null, month: "short" | "long" = "short") {
  return date ? date.toLocaleDateString("en-US", { month, year: "numeric" }) : "—";
}
