"use client";

import { useMemo, useState } from "react";
import { calcAmortisation, type Frequency } from "@/lib/calculators";
import { formatGBP2 } from "@/lib/calc";
import {
  CalcShell,
  MoneyInput,
  NumberField,
  SegmentedControl,
  StatRow,
  Headline,
} from "@/components/ui";

export function AmortisationCalculator() {
  const [principal, setPrincipal] = useState(20000);
  const [rate, setRate] = useState(7.5);
  const [term, setTerm] = useState(5);
  const [frequency, setFrequency] = useState<Frequency>("monthly");

  const result = useMemo(
    () => calcAmortisation(principal || 0, rate || 0, term || 1, frequency),
    [principal, rate, term, frequency]
  );

  const freqLabel =
    frequency === "monthly"
      ? "month"
      : frequency === "quarterly"
        ? "quarter"
        : "year";

  return (
    <div className="space-y-6">
      <CalcShell
        inputs={
          <>
            <MoneyInput
              label="Loan / lease principal"
              value={principal}
              onChange={setPrincipal}
              step={500}
            />
            <NumberField
              label="Annual interest rate"
              value={rate}
              onChange={setRate}
              step={0.1}
              suffix="%"
            />
            <NumberField
              label="Term"
              value={term}
              onChange={setTerm}
              step={1}
              suffix="yrs"
            />
            <SegmentedControl<Frequency>
              label="Payment frequency"
              value={frequency}
              onChange={setFrequency}
              options={[
                { value: "monthly", label: "Monthly" },
                { value: "quarterly", label: "Quarterly" },
                { value: "annually", label: "Annually" },
              ]}
            />
          </>
        }
        results={
          <>
            <Headline
              label={`Payment per ${freqLabel}`}
              value={formatGBP2(result.payment)}
              sub={`${result.schedule.length} payments in total`}
            />
            <dl className="mt-7 space-y-3">
              <StatRow label="Total repaid" value={formatGBP2(result.totalPaid)} />
              <StatRow
                label="Total interest"
                value={formatGBP2(result.totalInterest)}
                accent="text-accent"
              />
              <div className="border-t border-line pt-3">
                <StatRow
                  label="Original principal"
                  value={formatGBP2(principal || 0)}
                  strong
                />
              </div>
            </dl>
          </>
        }
      />

      <div className="card overflow-hidden">
        <div className="border-b border-line px-6 py-4">
          <h3 className="font-display text-lg font-600">Amortisation schedule</h3>
        </div>
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-bg/95 text-left font-sans text-xs uppercase tracking-wider text-ink-soft backdrop-blur">
              <tr>
                <th className="px-6 py-3 font-600">#</th>
                <th className="px-6 py-3 text-right font-600">Payment</th>
                <th className="px-6 py-3 text-right font-600">Interest</th>
                <th className="px-6 py-3 text-right font-600">Principal</th>
                <th className="px-6 py-3 text-right font-600">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono">
              {result.schedule.map((row) => (
                <tr key={row.period} className="hover:bg-brand-soft/30">
                  <td className="px-6 py-2.5 text-ink-soft">{row.period}</td>
                  <td className="px-6 py-2.5 text-right">
                    {formatGBP2(row.payment)}
                  </td>
                  <td className="px-6 py-2.5 text-right text-accent">
                    {formatGBP2(row.interest)}
                  </td>
                  <td className="px-6 py-2.5 text-right">
                    {formatGBP2(row.principal)}
                  </td>
                  <td className="px-6 py-2.5 text-right text-ink-soft">
                    {formatGBP2(row.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
