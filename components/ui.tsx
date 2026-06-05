"use client";

import type { ReactNode } from "react";

// Reusable input + result primitives shared across the calculators.

export function MoneyInput({
  label,
  value,
  onChange,
  step = 1,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-sans text-sm font-600 text-ink">
        {label}
      </span>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg text-ink-soft">
          £
        </span>
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="field pl-9"
          aria-label={label}
        />
      </div>
      {hint && <span className="mt-1.5 block text-xs text-ink-soft">{hint}</span>}
    </label>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  step = 1,
  suffix,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  suffix?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-sans text-sm font-600 text-ink">
        {label}
      </span>
      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className={`field ${suffix ? "pr-12" : ""}`}
          aria-label={label}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm text-ink-soft">
            {suffix}
          </span>
        )}
      </div>
      {hint && <span className="mt-1.5 block text-xs text-ink-soft">{hint}</span>}
    </label>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-sans text-sm font-600 text-ink">
        {label}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="field font-sans text-base"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="field font-sans text-base"
        />
      )}
    </label>
  );
}

export function DateField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string; // ISO yyyy-mm-dd
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-sans text-sm font-600 text-ink">
        {label}
      </span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field font-sans text-base"
        aria-label={label}
      />
      {hint && <span className="mt-1.5 block text-xs text-ink-soft">{hint}</span>}
    </label>
  );
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label?: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      {label && (
        <span className="mb-2 block font-sans text-sm font-600 text-ink">
          {label}
        </span>
      )}
      <div className="inline-flex flex-wrap rounded-md border-[1.5px] border-line p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={value === o.value}
            className={`rounded-[9px] px-4 py-1.5 font-sans text-sm font-600 transition ${
              value === o.value
                ? "bg-brand text-white"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StatRow({
  label,
  value,
  strong,
  accent,
}: {
  label: string;
  value: ReactNode;
  strong?: boolean;
  accent?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className={`text-sm ${strong ? "font-600 text-ink" : "text-ink-soft"}`}>
        {label}
      </dt>
      <dd
        className={`font-mono ${strong ? "text-lg font-600 text-ink" : ""} ${
          accent ?? "text-ink"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export function Headline({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: ReactNode;
}) {
  return (
    <div>
      <span className="font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
        {label}
      </span>
      <div className="mt-1 font-display text-4xl font-600 text-brand md:text-5xl">
        {value}
      </div>
      {sub && <div className="mt-1 text-sm text-ink-soft">{sub}</div>}
    </div>
  );
}

/** Two-pane calculator shell: inputs on the left, results on the right. */
export function CalcShell({
  inputs,
  results,
}: {
  inputs: ReactNode;
  results: ReactNode;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="border-b border-line p-6 md:border-b-0 md:border-r md:p-8">
          <div className="space-y-6">{inputs}</div>
        </div>
        <div className="bg-bg/60 p-6 md:p-8">{results}</div>
      </div>
    </div>
  );
}
