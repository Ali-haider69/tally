"use client";

import { useMemo, useState } from "react";
import { optimiseExtraction } from "@/lib/calculators";
import { formatGBP } from "@/lib/calc";
import { CalcShell, MoneyInput, StatRow, Headline } from "@/components/ui";

export function TaxEfficiencyCalculator() {
  const [profit, setProfit] = useState(80000);
  const { best, scenarios } = useMemo(
    () => optimiseExtraction(profit || 0),
    [profit]
  );

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Company profit before director's pay"
            value={profit}
            onChange={setProfit}
            step={1000}
            hint="Profit available to extract as salary and/or dividends."
          />
          <input
            type="range"
            min={0}
            max={250000}
            step={1000}
            value={profit || 0}
            onChange={(e) => setProfit(parseFloat(e.target.value))}
            className="w-full accent-brand"
            aria-label="Profit slider"
          />
          <div className="rounded-md bg-brand-soft/50 p-4 text-sm text-ink-soft">
            We compare three director-salary strategies and pick the one that
            leaves the most after Corporation Tax, dividend tax and NI.
          </div>
        </>
      }
      results={
        <>
          <Headline
            label="Best take-home"
            value={formatGBP(best.takeHome)}
            sub={`Salary of ${formatGBP(best.salary)} + ${formatGBP(
              best.dividends
            )} dividends`}
          />
          <dl className="mt-7 space-y-3">
            <StatRow label="Director's salary" value={formatGBP(best.salary)} />
            <StatRow
              label="Employer NI"
              value={`– ${formatGBP(best.employerNi)}`}
              accent="text-accent"
            />
            <StatRow
              label="Corporation Tax"
              value={`– ${formatGBP(best.corporationTax)}`}
              accent="text-accent"
            />
            <StatRow label="Dividends drawn" value={formatGBP(best.dividends)} />
            <StatRow
              label="Dividend tax"
              value={`– ${formatGBP(best.dividendTax)}`}
              accent="text-accent"
            />
            <div className="border-t border-line pt-3">
              <StatRow
                label="Net take-home"
                value={formatGBP(best.takeHome)}
                strong
              />
            </div>
          </dl>

          <div className="mt-7">
            <h3 className="text-sm font-600 text-ink">Strategy comparison</h3>
            <div className="mt-3 space-y-2">
              {scenarios.map((s) => {
                const isBest = s.scenario.takeHome === best.takeHome;
                return (
                  <div
                    key={s.label}
                    className={`flex items-center justify-between rounded-md border px-3 py-2 text-sm ${
                      isBest
                        ? "border-brand bg-brand-soft/50"
                        : "border-line bg-surface"
                    }`}
                  >
                    <span className="text-ink-soft">{s.label}</span>
                    <span className="font-mono font-500 text-ink">
                      {formatGBP(s.scenario.takeHome)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      }
    />
  );
}
