"use client";

import { useMemo, useState } from "react";
import { calcCarAllowance } from "@/lib/calculators";
import { formatGBP, formatPct } from "@/lib/calc";
import {
  CalcShell,
  MoneyInput,
  NumberField,
  SegmentedControl,
  StatRow,
  Headline,
} from "@/components/ui";

export function CarAllowancesCalculator() {
  const [price, setPrice] = useState(30000);
  const [co2, setCo2] = useState(120);
  const [condition, setCondition] = useState<"new" | "used">("new");

  const isNew = condition === "new";
  const result = useMemo(
    () => calcCarAllowance(price || 0, co2 || 0, isNew),
    [price, co2, isNew]
  );

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Car purchase price"
            value={price}
            onChange={setPrice}
            step={500}
          />
          <NumberField
            label="CO₂ emissions"
            value={co2}
            onChange={setCo2}
            step={5}
            suffix="g/km"
            hint="Enter 0 for a fully electric (zero-emission) car."
          />
          <SegmentedControl<"new" | "used">
            label="Condition"
            value={condition}
            onChange={setCondition}
            options={[
              { value: "new", label: "New & unused" },
              { value: "used", label: "Used" },
            ]}
          />
        </>
      }
      results={
        <>
          <Headline
            label="First-year allowance"
            value={formatGBP(result.firstYearAllowance)}
            sub={result.method}
          />
          <dl className="mt-7 space-y-3">
            <StatRow label="Allowance rate" value={formatPct(result.rate, 0)} />
            <StatRow
              label="Claimed in year one"
              value={formatGBP(result.firstYearAllowance)}
              accent="text-brand"
            />
            <div className="border-t border-line pt-3">
              <StatRow
                label="Value carried to next year"
                value={formatGBP(result.writtenDownValue)}
                strong
              />
            </div>
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            Cars don&apos;t qualify for the Annual Investment Allowance. Only new
            zero-emission cars get a 100% first-year allowance; others are written
            down at 18% (≤50g/km) or 6% (above) each year on a reducing balance.
          </p>
        </>
      }
    />
  );
}
