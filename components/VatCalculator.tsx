"use client";

import { useMemo, useState } from "react";
import { addVat, removeVat, formatGBP2 } from "@/lib/calc";
import { RATES_2025 } from "@/lib/rates2025";

type Mode = "add" | "remove";

export function VatCalculator() {
  const [amount, setAmount] = useState(100);
  const [mode, setMode] = useState<Mode>("add");
  const [rate, setRate] = useState<number>(RATES_2025.vatStandardRate);

  const result = useMemo(() => {
    const a = amount || 0;
    return mode === "add" ? addVat(a, rate) : removeVat(a, rate);
  }, [amount, mode, rate]);

  const RATE_OPTIONS = [
    { label: "Standard 20%", value: RATES_2025.vatStandardRate },
    { label: "Reduced 5%", value: RATES_2025.vatReducedRate },
    { label: "Zero 0%", value: 0 },
  ];

  return (
    <div className="card overflow-hidden">
      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Inputs */}
        <div className="border-b border-line p-6 md:border-b-0 md:border-r md:p-8">
          {/* Mode toggle */}
          <div className="inline-flex w-full rounded-md border-[1.5px] border-line p-1">
            {(
              [
                ["add", "Add VAT"],
                ["remove", "Remove VAT"],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`flex-1 rounded-[9px] px-4 py-2 font-sans text-sm font-600 transition ${
                  mode === m ? "bg-brand text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="mt-6 block">
            <span className="mb-2 block font-sans text-sm font-600 text-ink">
              {mode === "add" ? "Net amount (excluding VAT)" : "Gross amount (including VAT)"}
            </span>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg text-ink-soft">
                £
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={1}
                value={Number.isFinite(amount) ? amount : ""}
                onChange={(e) => setAmount(parseFloat(e.target.value))}
                className="field pl-9"
                aria-label="Amount in pounds"
              />
            </div>
          </label>

          <div className="mt-6">
            <span className="mb-2 block font-sans text-sm font-600 text-ink">
              VAT rate
            </span>
            <div className="flex flex-wrap gap-2">
              {RATE_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setRate(opt.value)}
                  aria-pressed={rate === opt.value}
                  className={`rounded-full border-[1.5px] px-3.5 py-1.5 font-sans text-sm font-500 transition ${
                    rate === opt.value
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-surface text-ink-soft hover:border-brand hover:text-brand"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-bg/60 p-6 md:p-8">
          <span className="font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
            {mode === "add" ? "Gross (inc. VAT)" : "Net (ex. VAT)"}
          </span>
          <div className="mt-1 font-display text-5xl font-600 text-brand">
            {formatGBP2(mode === "add" ? result.gross : result.net)}
          </div>

          <dl className="mt-7 space-y-3 font-mono text-[15px]">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Net (excluding VAT)</dt>
              <dd className="text-ink">{formatGBP2(result.net)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">
                VAT at {(result.rate * 100).toFixed(0)}%
              </dt>
              <dd className="text-accent">{formatGBP2(result.vat)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-600">
              <dt className="text-ink">Gross (including VAT)</dt>
              <dd className="text-ink">{formatGBP2(result.gross)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
