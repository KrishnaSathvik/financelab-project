"use client";

import { useCallback } from "react";

/**
 * Results render immediately from the current inputs and update live.
 * `calculate` is a "See results" shortcut for small screens: it scrolls to
 * the results panel and moves focus there so screen-reader users land on it.
 */
export function useCalculatorFlow() {
  const calculate = useCallback(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    window.requestAnimationFrame(() => {
      const summary = document.querySelector<HTMLElement>(".calculator-summary");
      summary?.scrollIntoView({ behavior, block: "start" });
      summary?.focus({ preventScroll: true });
    });
  }, []);

  return { calculate };
}
