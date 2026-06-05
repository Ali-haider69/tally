"use client";

import { useMemo, useState } from "react";
import { calcBreakEven } from "@/lib/calculators";
import { formatGBP, formatGBP2 } from "@/lib/calc";
import { CalcShell, MoneyInput, StatRow, Headline } from "@/components/ui";

export function BreakEvenCalculator() {
  const [fixed, setFixed] = useState(30000);
  const [variable, setVariable] = useState(8);
  const [price, setPrice] = useState(20);

  const result = useMemo(
    () => calcBreakEven(fixed || 0, variable || 0, price || 0),
    [fixed, variable, price]
  );

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Total fixed costs"
            value={fixed}
            onChange={setFixed}
            step={500}
            hint="Costs that don't change with volume: rent, salaries, insurance."
          />
          <MoneyInput
            label="Variable cost per unit"
            value={variable}
            onChange={setVariable}
            step={0.5}
          />
          <MoneyInput
            label="Selling price per unit"
            value={price}
            onChange={setPrice}
            step={0.5}
          />
        </>
      }
      results={
        <>
          {result.viable ? (
            <>
              <Headline
                label="Break-even point"
                value={`${Math.ceil(result.breakEvenUnits).toLocaleString(
                  "en-GB"
                )} units`}
                sub={`= ${formatGBP(result.breakEvenRevenue)} in sales`}
              />
              <dl className="mt-7 space-y-3">
                <StatRow
                  label="Contribution per unit"
                  value={formatGBP2(result.contributionPerUnit)}
                />
                <StatRow
                  label="Units to break even"
                  value={Math.ceil(result.breakEvenUnits).toLocaleString("en-GB")}
                />
                <div className="border-t border-line pt-3">
                  <StatRow
                    label="Revenue to break even"
                    value={formatGBP(result.breakEvenRevenue)}
                    strong
                  />
                </div>
              </dl>
              <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
                Every unit you sell above {Math.ceil(
                  result.breakEvenUnits
                ).toLocaleString("en-GB")}{" "}
                contributes {formatGBP2(result.contributionPerUnit)} straight to
                profit.
              </p>
            </>
          ) : (
            <div className="rounded-lg border-[1.5px] border-accent/40 bg-accent/5 p-5">
              <h3 className="font-display text-xl font-600 text-accent">
                No break-even possible
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Your selling price must be higher than the variable cost per unit
                to ever cover fixed costs. Raise the price or cut the variable
                cost.
              </p>
            </div>
          )}
        </>
      }
    />
  );
}
