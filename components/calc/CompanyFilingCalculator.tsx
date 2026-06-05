"use client";

import { useMemo, useState } from "react";
import { companyDeadlines, formatUKDate } from "@/lib/dates";
import { CalcShell, DateField } from "@/components/ui";

export function CompanyFilingCalculator() {
  // Fixed default (not "today") to keep SSR and client markup in sync.
  const [iso, setIso] = useState("2024-06-01");

  const data = useMemo(() => {
    if (!iso) return null;
    const d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    return companyDeadlines(d);
  }, [iso]);

  return (
    <CalcShell
      inputs={
        <>
          <DateField
            label="Date of incorporation"
            value={iso}
            onChange={setIso}
            hint="The date your company was registered at Companies House."
          />
          <div className="rounded-md bg-brand-soft/50 p-4 text-sm text-ink-soft">
            We assume the default Accounting Reference Date (the last day of the
            month of your first incorporation anniversary).
          </div>
          {data && (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Accounting reference date</dt>
                <dd className="font-mono text-ink">{formatUKDate(data.ard)}</dd>
              </div>
            </dl>
          )}
        </>
      }
      results={
        <>
          <h3 className="font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
            Your key deadlines
          </h3>
          {data ? (
            <ol className="mt-4 space-y-3">
              {data.deadlines.map((dl) => (
                <li
                  key={dl.label}
                  className="rounded-lg border-[1.5px] border-line bg-surface p-4"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-sans font-600 text-ink">
                      {dl.label}
                    </span>
                    <span className="shrink-0 font-mono text-sm font-600 text-brand">
                      {formatUKDate(dl.date)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {dl.note}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 text-sm text-ink-soft">
              Enter a valid incorporation date to see your deadlines.
            </p>
          )}
        </>
      }
    />
  );
}
