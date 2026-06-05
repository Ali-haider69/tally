"use client";

import { useMemo, useState } from "react";
import { calcSrt } from "@/lib/calculators";
import {
  CalcShell,
  NumberField,
  SegmentedControl,
  StatRow,
} from "@/components/ui";

const TIES = [
  { key: "family", label: "Family in the UK (spouse/partner or minor children)" },
  { key: "accommodation", label: "Accommodation available and used in the UK" },
  { key: "work", label: "Worked in the UK for 40+ days" },
  { key: "90days", label: "Spent 90+ days in the UK in either of the last 2 years" },
  { key: "country", label: "UK is the country you spent most days in" },
];

export function ResidenceTestCalculator() {
  const [days, setDays] = useState(120);
  const [recent, setRecent] = useState<"yes" | "no">("yes");
  const [ties, setTies] = useState<Record<string, boolean>>({});

  const tieCount = Object.values(ties).filter(Boolean).length;
  const result = useMemo(
    () => calcSrt(days || 0, tieCount, recent === "yes"),
    [days, tieCount, recent]
  );

  const resident = result.status === "resident";

  return (
    <CalcShell
      inputs={
        <>
          <NumberField
            label="Days spent in the UK this tax year"
            value={days}
            onChange={setDays}
            step={1}
            suffix="days"
          />
          <SegmentedControl<"yes" | "no">
            label="Were you UK resident in any of the last 3 tax years?"
            value={recent}
            onChange={setRecent}
            options={[
              { value: "yes", label: "Yes (leaver)" },
              { value: "no", label: "No (arriver)" },
            ]}
          />
          <fieldset>
            <legend className="mb-2 block font-sans text-sm font-600 text-ink">
              UK ties that apply to you
            </legend>
            <div className="space-y-2">
              {TIES.map((t) => (
                <label
                  key={t.key}
                  className="flex cursor-pointer items-start gap-3 rounded-md border-[1.5px] border-line px-3 py-2.5 text-sm transition hover:border-brand"
                >
                  <input
                    type="checkbox"
                    checked={!!ties[t.key]}
                    onChange={(e) =>
                      setTies((prev) => ({ ...prev, [t.key]: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 accent-brand"
                  />
                  <span className="text-ink-soft">{t.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      }
      results={
        <>
          <div
            className={`rounded-lg border-[1.5px] p-5 ${
              resident
                ? "border-accent/40 bg-accent/5"
                : "border-brand/40 bg-brand-soft/50"
            }`}
          >
            <span className="font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
              Likely status
            </span>
            <div
              className={`mt-1 font-display text-3xl font-600 ${
                resident ? "text-accent" : "text-brand"
              }`}
            >
              {result.conclusion}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {result.reason}
            </p>
          </div>
          <dl className="mt-7 space-y-3">
            <StatRow label="Days in the UK" value={`${days || 0}`} />
            <StatRow label="UK ties you have" value={`${tieCount}`} />
            {result.tiesNeeded !== undefined && (
              <StatRow
                label="Ties needed to be resident"
                value={`${result.tiesNeeded}`}
              />
            )}
          </dl>
          <p className="mt-6 rounded-md bg-brand-soft/40 px-4 py-3 text-sm text-ink-soft">
            The Statutory Residence Test is complex and fact-specific. This is a
            simplified guide to the automatic tests and the sufficient-ties test —
            check the full rules on GOV.UK or with an adviser.
          </p>
        </>
      }
    />
  );
}
