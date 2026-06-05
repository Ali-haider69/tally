"use client";

import { useMemo, useState } from "react";
import { calcCis, type CisStatus } from "@/lib/calculators";
import { formatGBP, formatGBP2, formatPct } from "@/lib/calc";
import {
  CalcShell,
  MoneyInput,
  SegmentedControl,
  StatRow,
  Headline,
} from "@/components/ui";

export function CisCalculator() {
  const [gross, setGross] = useState(2000);
  const [materials, setMaterials] = useState(400);
  const [status, setStatus] = useState<CisStatus>("registered");

  const result = useMemo(
    () => calcCis(gross || 0, materials || 0, status),
    [gross, materials, status]
  );

  return (
    <CalcShell
      inputs={
        <>
          <MoneyInput
            label="Gross payment (labour + materials)"
            value={gross}
            onChange={setGross}
            step={50}
          />
          <MoneyInput
            label="Materials cost"
            value={materials}
            onChange={setMaterials}
            step={50}
            hint="CIS is only deducted from the labour element, never from materials."
          />
          <SegmentedControl<CisStatus>
            label="Subcontractor status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "registered", label: "Registered (20%)" },
              { value: "unregistered", label: "Unregistered (30%)" },
              { value: "gross", label: "Gross (0%)" },
            ]}
          />
        </>
      }
      results={
        <>
          <Headline
            label="Net payment to subcontractor"
            value={formatGBP(result.netPayment)}
            sub={`After ${formatGBP(result.deduction)} CIS deduction`}
          />
          <dl className="mt-7 space-y-3">
            <StatRow label="Labour (taxable)" value={formatGBP2(result.labour)} />
            <StatRow label="Materials (excluded)" value={formatGBP2(result.materials)} />
            <StatRow label="CIS rate" value={formatPct(result.rate, 0)} />
            <StatRow
              label="CIS deduction"
              value={`– ${formatGBP2(result.deduction)}`}
              accent="text-accent"
            />
            <div className="border-t border-line pt-3">
              <StatRow
                label="Net paid"
                value={formatGBP2(result.netPayment)}
                strong
              />
            </div>
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            The contractor pays the deduction to HMRC on the subcontractor&apos;s
            behalf; it counts towards their tax and National Insurance bill.
          </p>
        </>
      }
    />
  );
}
