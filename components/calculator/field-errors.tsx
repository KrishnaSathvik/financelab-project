"use client";

import { createContext, useContext } from "react";
import type { FieldError } from "@/lib/validation/index";

/** Validation errors for the calculator on screen; fields find theirs by label. */
export const FieldErrorsContext = createContext<FieldError[]>([]);

export function useFieldErrors() {
  return useContext(FieldErrorsContext);
}

export function useFieldError(label: string) {
  return useContext(FieldErrorsContext).find((error) => error.label === label)?.message;
}
