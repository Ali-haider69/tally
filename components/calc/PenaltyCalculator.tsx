"use client";

import { useMemo, useState } from "react";
import { calcPenalties } from "@/lib/calculators";
import { formatGBP, formatGBP2 } from "@/lib/calc";
import {
  CalcShell,
  MoneyInput,
  NumberField,
  StatRow,
  Headline,
} from "@/components/ui";

export function PenaltyCalculator() {
  const [tax, setTax] = useState(5000);
  const [months, setMonths] = useState(7);

  const result = useMemo(
    () => calcPenalties(tax || 0, months || 0),
    [tax, months]
  );

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Tax owed (unpaid)"
            value={tax}
            onChange={setTax}
            step={100}
          />
          <NumberField
            label="How late are you?"
            value={months}
            onChange={setMonths}
            step={1}
            suffix="months"
            hint="Months past the 31 January Self Assessment deadline."
          />
        </>
      }
      results={
        <>
          <Headline
            label="Estimated penalties + interest"
            value={formatGBP(result.total)}
            sub="On top of the tax you still owe"
          />
          <dl className="mt-7 space-y-3">
            {result.filingPenalties.length > 0 && (
              <div className="text-xs font-600 uppercase tracking-wider text-ink-soft">
                Late filing
              </div>
            )}
            {result.filingPenalties.map((p) => (
              <StatRow key={p.label} label={p.label} value={formatGBP2(p.amount)} />
            ))}
            {result.paymentPenalties.length > 0 && (
              <div className="pt-2 text-xs font-600 uppercase tracking-wider text-ink-soft">
                Late payment
              </div>
            )}
            {result.paymentPenalties.map((p) => (
              <StatRow key={p.label} label={p.label} value={formatGBP2(p.amount)} />
            ))}
            <div className="pt-2">
              <StatRow label="Interest on tax owed" value={formatGBP2(result.interest)} />
            </div>
            <div className="border-t border-line pt-3">
              <StatRow
                label="Total penalties + interest"
                value={formatGBP(result.total)}
                strong
                accent="text-accent"
              />
            </div>
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            Estimates for Self Assessment. Interest is approximate (HMRC sets its
            rate at base + 4%). Penalties may be reduced if you have a reasonable
            excuse.
          </p>
        </>
      }
    />
  );
}
