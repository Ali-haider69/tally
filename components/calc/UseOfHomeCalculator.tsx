"use client";

import { useMemo, useState } from "react";
import { useOfHomeFlatRate, useOfHomeActual } from "@/lib/calculators";
import { formatGBP } from "@/lib/calc";
import {
  CalcShell,
  MoneyInput,
  NumberField,
  SegmentedControl,
  StatRow,
  Headline,
} from "@/components/ui";

type Method = "simplified" | "actual";

export function UseOfHomeCalculator() {
  const [method, setMethod] = useState<Method>("simplified");

  // Simplified (flat rate)
  const [hours, setHours] = useState(60);

  // Actual costs
  const [costs, setCosts] = useState(6000);
  const [rooms, setRooms] = useState(5);
  const [businessRooms, setBusinessRooms] = useState(1);
  const [usePct, setUsePct] = useState(50);

  const flat = useMemo(() => useOfHomeFlatRate(hours || 0), [hours]);
  const actual = useMemo(
    () =>
      useOfHomeActual(costs || 0, rooms || 0, businessRooms || 0, usePct || 0),
    [costs, rooms, businessRooms, usePct]
  );

  const annual = method === "simplified" ? flat : actual;

  return (
    <CalcShell
      inputs={
        <>
          <SegmentedControl<Method>
            label="Method"
            value={method}
            onChange={setMethod}
            options={[
              { value: "simplified", label: "Simplified (flat rate)" },
              { value: "actual", label: "Actual costs" },
            ]}
          />
          {method === "simplified" ? (
            <NumberField
              label="Hours worked from home per month"
              value={hours}
              onChange={setHours}
              step={5}
              suffix="hrs"
              hint="HMRC flat rate: £10/mo (25–50h), £18/mo (51–100h), £26/mo (101h+)."
            />
          ) : (
            <>
              <MoneyInput
                label="Total annual home running costs"
                value={costs}
                onChange={setCosts}
                step={100}
                hint="Heating, lighting, council tax, rent/mortgage interest, etc."
              />
              <div className="grid grid-cols-2 gap-4">
                <NumberField
                  label="Total rooms"
                  value={rooms}
                  onChange={setRooms}
                />
                <NumberField
                  label="Business rooms"
                  value={businessRooms}
                  onChange={setBusinessRooms}
                />
              </div>
              <NumberField
                label="Business use of that room"
                value={usePct}
                onChange={setUsePct}
                step={5}
                suffix="%"
              />
            </>
          )}
        </>
      }
      results={
        <>
          <Headline
            label="Allowable home-office expense"
            value={formatGBP(annual)}
            sub="Per year"
          />
          <dl className="mt-7 space-y-3">
            {method === "simplified" ? (
              <StatRow label="Flat-rate claim (12 months)" value={formatGBP(flat)} />
            ) : (
              <>
                <StatRow
                  label="Business proportion of rooms"
                  value={
                    rooms > 0
                      ? `${businessRooms}/${rooms} × ${usePct}%`
                      : "—"
                  }
                />
                <StatRow label="Allowable amount" value={formatGBP(actual)} />
              </>
            )}
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            The simplified method is quick and needs no records. The actual-cost
            method can give a larger claim but you must keep evidence of the
            bills and apportionment.
          </p>
        </>
      }
    />
  );
}
