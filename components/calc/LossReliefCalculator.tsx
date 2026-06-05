"use client";

import { useMemo, useState } from "react";
import { calcLossRelief } from "@/lib/calculators";
import { formatGBP } from "@/lib/calc";
import { CalcShell, MoneyInput, StatRow, Headline } from "@/components/ui";

export function LossReliefCalculator() {
  const [income, setIncome] = useState(40000);
  const [loss, setLoss] = useState(15000);

  const result = useMemo(
    () => calcLossRelief(income || 0, loss || 0),
    [income, loss]
  );

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Other income this year"
            value={income}
            onChange={setIncome}
            step={1000}
            hint="Employment or other income you can set the loss against (sideways relief)."
          />
          <MoneyInput
            label="Trading loss"
            value={loss}
            onChange={setLoss}
            step={1000}
          />
        </>
      }
      results={
        <>
          <Headline
            label="Estimated tax saved"
            value={formatGBP(result.taxSaved)}
            sub={`Loss of ${formatGBP(result.lossUsed)} set against income`}
          />
          <dl className="mt-7 space-y-3">
            <StatRow label="Tax before relief" value={formatGBP(result.taxBefore)} />
            <StatRow
              label="Tax after relief"
              value={formatGBP(result.taxAfter)}
            />
            <StatRow
              label="Tax saved"
              value={formatGBP(result.taxSaved)}
              accent="text-brand"
            />
            <StatRow label="Loss used this year" value={formatGBP(result.lossUsed)} />
            <div className="border-t border-line pt-3">
              <StatRow
                label="Loss carried forward"
                value={formatGBP(result.lossCarriedForward)}
                strong
              />
            </div>
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            Sideways loss relief offsets a trading loss against your other income
            in the same (or previous) year. Any loss left over can be carried
            forward against future profits of the same trade.
          </p>
        </>
      }
    />
  );
}
