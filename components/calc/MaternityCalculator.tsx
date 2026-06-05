"use client";

import { useMemo, useState } from "react";
import { calcMaternity } from "@/lib/calculators";
import { formatGBP, formatGBP2 } from "@/lib/calc";
import { CalcShell, MoneyInput, StatRow, Headline } from "@/components/ui";

export function MaternityCalculator() {
  const [weekly, setWeekly] = useState(600);

  const result = useMemo(() => calcMaternity(weekly || 0), [weekly]);

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Average weekly earnings (before tax)"
            value={weekly}
            onChange={setWeekly}
            step={10}
            hint="Usually your average gross pay over the 8 weeks up to the 15th week before your due date."
          />
          <div className="rounded-md bg-brand-soft/50 p-4 text-sm text-ink-soft">
            Statutory Maternity Pay runs for up to 39 weeks: 6 weeks at 90% of
            your average weekly earnings, then 33 weeks at the lower of £187.18 or
            90% of earnings.
          </div>
        </>
      }
      results={
        <>
          {result.eligible ? (
            <>
              <Headline
                label="Total statutory maternity pay"
                value={formatGBP(result.totalPay)}
                sub={`Over ${result.totalPaidWeeks} weeks`}
              />
              <dl className="mt-7 space-y-3">
                <StatRow
                  label={`First ${result.higherWeeks} weeks (90%)`}
                  value={`${formatGBP2(result.higherWeekly)} / wk`}
                />
                <StatRow
                  label={`Next ${result.standardWeeks} weeks`}
                  value={`${formatGBP2(result.standardWeekly)} / wk`}
                />
                <div className="border-t border-line pt-3">
                  <StatRow
                    label="Total over 39 weeks"
                    value={formatGBP(result.totalPay)}
                    strong
                  />
                </div>
              </dl>
              <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
                SMP is paid by your employer and is subject to income tax and
                National Insurance like normal pay.
              </p>
            </>
          ) : (
            <div className="rounded-lg border-[1.5px] border-accent/40 bg-accent/5 p-5">
              <h3 className="font-display text-xl font-600 text-accent">
                Likely not eligible for SMP
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Average weekly earnings must be at least{" "}
                <strong>£125/week</strong> to qualify for Statutory Maternity
                Pay. You may instead be able to claim{" "}
                <strong>Maternity Allowance</strong> from the government.
              </p>
            </div>
          )}
        </>
      }
    />
  );
}
