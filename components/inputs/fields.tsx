"use client";

import { parseNumberInput } from "@/lib/input-parser";
import { useState } from "react";
import { useFieldError } from "@/components/calculator/field-errors";

function formatDisplay(value: number, step: string, group = true, money = false) {
  if (!Number.isFinite(value)) return "";
  const stepDecimals = step.includes(".") ? step.split(".")[1]?.length ?? 0 : 0;
  // Dollar amounts show whole dollars or cents (36.06, not 36.058); the stored value keeps full precision.
  const cents = money && Math.round(value * 100) % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: money ? 2 : Math.max(3, stepDecimals),
    minimumFractionDigits: cents ? 2 : 0,
    useGrouping: group,
  }).format(value);
}

/**
 * Text input for numbers: thousands separators while idle, the raw text while
 * editing, and `NaN` reported for anything that is not a number. Avoids
 * `type="number"` (scroll-wheel changes, "1e5" input, no grouping).
 */
export function NumberInput({
  id,
  value,
  onChange,
  step = "1",
  className = "",
  invalid = false,
  describedBy,
  money = false,
  ...aria
}: {
  id?: string;
  value: number;
  onChange: (value: number) => void;
  step?: string;
  className?: string;
  invalid?: boolean;
  describedBy?: string;
  money?: boolean;
  "aria-label"?: string;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <input
      id={id}
      name={id}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      value={focused ? draft : formatDisplay(value, step, true, money)}
      onFocus={(event) => {
        setDraft(event.currentTarget.value);
        setFocused(true);
      }}
      onBlur={() => setFocused(false)}
      onChange={(event) => {
        setDraft(event.target.value);
        onChange(parseNumberInput(event.target.value) ?? Number.NaN);
      }}
      className={className}
      {...aria}
    />
  );
}

type NumberFieldProps = {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
  prefix?: string;
  suffix?: string;
  badge?: string;
  step?: string;
  min?: number;
  error?: string;
  warning?: string;
};

export function NumberField({
  id,
  label,
  value,
  onChange,
  hint,
  prefix,
  suffix,
  badge,
  step = "1",
  error,
  warning,
}: NumberFieldProps) {
  const [touched, setTouched] = useState(false);
  const calculationError = useFieldError(label);
  // A blank or half-typed value is only flagged once the user leaves the field.
  const inputError = !Number.isFinite(value) ? (touched ? "Enter a number." : undefined) : (error ?? calculationError);
  const message = inputError ?? warning ?? hint;
  const messageId = message ? `${id}-message` : undefined;
  const tone = inputError ? "negative" : warning ? "warning" : "border";

  return (
    <div onBlur={() => setTouched(true)} onFocus={() => setTouched(false)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <span className="relative block">
        {prefix ? (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted">
            {prefix}
          </span>
        ) : null}
        <NumberInput
          id={id}
          value={value}
          onChange={onChange}
          step={step}
          money={prefix === "$"}
          invalid={!!inputError}
          describedBy={messageId}
          className={`field-control h-12 w-full rounded-xl border bg-card text-base tabular-nums text-foreground transition placeholder:text-muted/70 ${
            tone === "negative" ? "border-negative" : tone === "warning" ? "border-warning" : "border-border focus:border-primary"
          } ${prefix ? "pl-8" : "pl-3.5"} ${suffix || badge ? "pr-16" : "pr-3.5"}`}
        />
        {badge ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm font-medium text-primary">
            {badge}
          </span>
        ) : suffix ? (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted">
            {suffix}
          </span>
        ) : null}
      </span>
      {message ? (
        <span
          id={messageId}
          // Calculation errors are already announced by the results panel's list.
          role={inputError && inputError !== calculationError ? "alert" : undefined}
          className={`mt-1 block text-sm ${inputError ? "text-negative" : warning ? "text-warning" : "text-muted"}`}
        >
          {!inputError && warning ? <span aria-hidden="true">⚠ </span> : null}
          {message}
        </span>
      ) : null}
    </div>
  );
}

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  hint?: string;
};

export function SelectField({ id, label, value, onChange, options, hint }: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        aria-describedby={hint ? `${id}-message` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="field-control h-12 w-full rounded-xl border border-border bg-card px-3.5 text-base text-foreground transition focus:border-primary"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <span id={`${id}-message`} className="mt-1 block text-sm text-muted">{hint}</span> : null}
    </div>
  );
}
