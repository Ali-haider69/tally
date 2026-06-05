"use client";

import { useMemo, useState } from "react";
import { compareStructures, formatGBP } from "@/lib/calc";

export function ComparisonCalculator({
  defaultProfit = 60000,
}: {
  defaultProfit?: number;
}) {
  const [profit, setProfit] = useState(defaultProfit);
  const { soleTrader, limited, limitedAdvantage } = useMemo(
    () => compareStructures(profit || 0),
    [profit]
  );

  const winner = limitedAdvantage >= 0 ? "limited" : "sole";

  return (
    <div className="card overflow-hidden">
      {/* Input */}
      <div className="border-b border-line p-6 md:p-8">
        <label className="block">
          <span className="mb-2 flex items-center justify-between font-sans text-sm font-600 text-ink">
            <span>Annual profit (before tax)</span>
            <span className="font-mono text-brand">{formatGBP(profit || 0)}</span>
          </span>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg text-ink-soft">
              £
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              step={1000}
              value={Number.isFinite(profit) ? profit : ""}
              onChange={(e) => setProfit(parseFloat(e.target.value))}
              className="field pl-9"
              aria-label="Annual profit in pounds"
            />
          </div>
          <input
            type="range"
            min={0}
            max={200000}
            step={1000}
            value={profit || 0}
            onChange={(e) => setProfit(parseFloat(e.target.value))}
            className="mt-3 w-full accent-brand"
            aria-label="Profit slider"
          />
        </label>
      </div>

      {/* Verdict */}
      <div className="border-b border-line bg-brand-soft/40 px-6 py-5 md:px-8">
        <p className="text-center text-[15px] text-ink">
          {profit > 0 ? (
            <>
              A <strong>{winner === "limited" ? "limited company" : "sole trader"}</strong>{" "}
              keeps about{" "}
              <strong className="text-brand">
                {formatGBP(Math.abs(limitedAdvantage))}
              </strong>{" "}
              more per year at this profit.
            </>
          ) : (
            <>Enter a profit figure to compare structures.</>
          )}
        </p>
      </div>

      {/* Two columns */}
      <div className="grid md:grid-cols-2">
        <StructureColumn
          title="Sole trader"
          highlight={winner === "sole"}
          takeHome={soleTrader.takeHome}
          rows={[
            ["Profit", soleTrader.profit],
            ["Income tax", -soleTrader.incomeTax],
            ["Class 4 NI", -soleTrader.nationalInsurance],
          ]}
        />
        <div className="border-t border-line md:border-l md:border-t-0">
          <StructureColumn
            title="Limited company"
            highlight={winner === "limited"}
            takeHome={limited.takeHome}
            rows={[
              ["Profit", limited.profit],
              ["Director's salary", 0, formatGBP(limited.salary)],
              ["Employer NI", -limited.employerNi],
              ["Corporation tax", -limited.corporationTax],
              ["Dividends drawn", 0, formatGBP(limited.dividends)],
              ["Dividend tax", -limited.dividendTax],
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function StructureColumn({
  title,
  takeHome,
  rows,
  highlight,
}: {
  title: string;
  takeHome: number;
  rows: [string, number, string?][];
  highlight: boolean;
}) {
  return (
    <div className={`p-6 md:p-8 ${highlight ? "bg-brand-soft/30" : ""}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-600">{title}</h3>
        {highlight && (
          <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-600 text-white">
            Better here
          </span>
        )}
      </div>
      <div className="mt-3 font-display text-4xl font-600 text-brand">
        {formatGBP(takeHome)}
        <span className="text-base font-sans font-500 text-ink-soft"> take-home</span>
      </div>
      <dl className="mt-6 space-y-2.5 font-mono text-sm">
        {rows.map(([label, value, override]) => (
          <div key={label} className="flex justify-between">
            <dt className="text-ink-soft">{label}</dt>
            <dd className={value < 0 ? "text-accent" : "text-ink"}>
              {override ?? (value < 0 ? `– ${formatGBP(-value)}` : formatGBP(value))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
