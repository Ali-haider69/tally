"use client";

import { useMemo, useState } from "react";
import { calcBik, type FuelType } from "@/lib/calculators";
import { formatGBP, formatGBP2 } from "@/lib/calc";
import {
  CalcShell,
  MoneyInput,
  NumberField,
  SegmentedControl,
  StatRow,
  Headline,
} from "@/components/ui";

export function BikCalculator() {
  const [listPrice, setListPrice] = useState(35000);
  const [co2, setCo2] = useState(120);
  const [fuel, setFuel] = useState<FuelType>("petrol");
  const [taxRate, setTaxRate] = useState(0.4);

  const result = useMemo(
    () => calcBik(listPrice || 0, co2 || 0, fuel, taxRate),
    [listPrice, co2, fuel, taxRate]
  );

  const electric = fuel === "electric";

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Car list price (P11D value)"
            value={listPrice}
            onChange={setListPrice}
            step={500}
          />
          <SegmentedControl<FuelType>
            label="Fuel type"
            value={fuel}
            onChange={setFuel}
            options={[
              { value: "petrol", label: "Petrol" },
              { value: "diesel", label: "Diesel" },
              { value: "electric", label: "Electric" },
            ]}
          />
          {!electric && (
            <NumberField
              label="CO₂ emissions"
              value={co2}
              onChange={setCo2}
              step={5}
              suffix="g/km"
            />
          )}
          <SegmentedControl<string>
            label="Your income tax rate"
            value={String(taxRate)}
            onChange={(v) => setTaxRate(parseFloat(v))}
            options={[
              { value: "0.2", label: "20%" },
              { value: "0.4", label: "40%" },
              { value: "0.45", label: "45%" },
            ]}
          />
        </>
      }
      results={
        <>
          <Headline
            label="Annual tax on this car"
            value={formatGBP(result.incomeTax)}
            sub={`Taxable benefit of ${formatGBP(result.cashEquivalent)} at ${
              result.bikPercent
            }%`}
          />
          <dl className="mt-7 space-y-3">
            <StatRow label="BIK percentage" value={`${result.bikPercent}%`} />
            <StatRow
              label="Cash equivalent (benefit)"
              value={formatGBP2(result.cashEquivalent)}
            />
            <StatRow
              label="Your income tax"
              value={formatGBP2(result.incomeTax)}
              accent="text-accent"
            />
            <div className="border-t border-dashed border-line pt-3">
              <StatRow
                label="Employer Class 1A NI (15%)"
                value={formatGBP2(result.employerClass1aNi)}
              />
            </div>
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            Electric and low-CO₂ cars carry far lower BIK rates — an EV is taxed
            at just 3% of list price for 2025/26.
          </p>
        </>
      }
    />
  );
}
