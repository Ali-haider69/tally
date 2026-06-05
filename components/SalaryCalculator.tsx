"use client";

import { useMemo, useState } from "react";
import { calcSalary, formatGBP, marginalRate, formatPct } from "@/lib/calc";
import { BreakdownBar } from "./BreakdownBar";

type Period = "annual" | "monthly";

export function SalaryCalculator({
  defaultGross = 35000,
  defaultPension = 5,
}: {
  defaultGross?: number;
  defaultPension?: number;
}) {
  const [gross, setGross] = useState(defaultGross);
  const [pensionPct, setPensionPct] = useState(defaultPension);
  const [period, setPeriod] = useState<Period>("annual");

  const result = useMemo(
    () => calcSalary(gross || 0, pensionPct || 0),
    [gross, pensionPct]
  );

  const div = period === "monthly" ? 12 : 1;
  const v = (n: number) => formatGBP(n / div);

  const segments = [
    { label: "Take-home", value: result.net, color: "var(--brand)" },
    { label: "Income tax", value: result.tax, color: "var(--accent)" },
    { label: "National Insurance", value: result.ni, color: "var(--gold)" },
    { label: "Pension", value: result.pension, color: "#7c9885" },
  ];

  const effectiveRate =
    gross > 0 ? (result.tax + result.ni) / gross : 0;

  return (
    <div className="card overflow-hidden">
      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* ---- Inputs ---- */}
        <div className="border-b border-line p-6 md:border-b-0 md:border-r md:p-8">
          <div className="space-y-6">
            <label className="block">
              <span className="mb-2 flex items-center justify-between font-sans text-sm font-600 text-ink">
                Gross annual salary
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg text-ink-soft">
                  £
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={500}
                  value={Number.isFinite(gross) ? gross : ""}
                  onChange={(e) => setGross(parseFloat(e.target.value))}
                  className="field pl-9"
                  aria-label="Gross annual salary in pounds"
                />
              </div>
              <input
                type="range"
                min={0}
                max={200000}
                step={500}
                value={gross || 0}
                onChange={(e) => setGross(parseFloat(e.target.value))}
                className="mt-3 w-full accent-brand"
                aria-label="Salary slider"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center justify-between font-sans text-sm font-600 text-ink">
                <span>Pension contribution</span>
                <span className="font-mono text-brand">{pensionPct}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={20}
                step={0.5}
                value={pensionPct || 0}
                onChange={(e) => setPensionPct(parseFloat(e.target.value))}
                className="w-full accent-brand"
                aria-label="Pension contribution percentage"
              />
            </label>

            <div>
              <span className="mb-2 block font-sans text-sm font-600 text-ink">
                Show figures as
              </span>
              <div className="inline-flex rounded-md border-[1.5px] border-line p-1">
                {(["annual", "monthly"] as Period[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`rounded-[9px] px-4 py-1.5 font-sans text-sm font-600 capitalize transition ${
                      period === p
                        ? "bg-brand text-white"
                        : "text-ink-soft hover:text-ink"
                    }`}
                    aria-pressed={period === p}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---- Results ---- */}
        <div className="bg-bg/60 p-6 md:p-8">
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
              {period === "monthly" ? "Monthly" : "Annual"} take-home
            </span>
            <span className="font-mono text-xs text-ink-soft">
              {formatPct(effectiveRate)} effective tax
            </span>
          </div>
          <div className="mt-1 font-display text-5xl font-600 text-brand">
            {v(result.net)}
          </div>

          <dl className="mt-7 space-y-3">
            <Row label="Gross salary" value={v(result.gross)} strong />
            <Row label="Income tax" value={`– ${v(result.tax)}`} accent="text-accent" />
            <Row
              label="Employee NI"
              value={`– ${v(result.ni)}`}
              accent="text-gold"
            />
            {result.pension > 0 && (
              <Row label="Pension" value={`– ${v(result.pension)}`} />
            )}
            <div className="border-t border-line pt-3">
              <Row label="Take-home pay" value={v(result.net)} strong />
            </div>
            <div className="border-t border-dashed border-line pt-3">
              <Row
                label="Employer NI (employer's cost)"
                value={v(result.employerNi)}
              />
            </div>
          </dl>

          <div className="mt-7">
            <BreakdownBar segments={segments} />
          </div>

          {gross > 100000 && gross <= 125140 && (
            <p className="mt-5 rounded-md bg-accent/10 px-4 py-3 text-sm text-ink">
              ⚠️ At this salary you&apos;re in the{" "}
              <strong>60% tax trap</strong> — every extra £1 is effectively
              taxed at {formatPct(marginalRate(gross))} as your personal
              allowance tapers away.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  strong,
  accent,
}: {
  label: string;
  value: string;
  strong?: boolean;
  accent?: string;
}) {
  return (
    <div className="flex items-center justify-between">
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
