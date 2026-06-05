// Date logic for the Company Filing Deadline calculator (#13).
// Rules per GOV.UK / Companies House for a private limited company.

export interface FilingDeadline {
  label: string;
  date: Date;
  note: string;
}

function addMonths(d: Date, months: number): Date {
  const r = new Date(d);
  r.setMonth(r.getMonth() + months);
  return r;
}

function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}

function lastDayOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export function formatUKDate(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Work out the key first-year deadlines from an incorporation date.
 * The default Accounting Reference Date (ARD) is the last day of the month of
 * the first incorporation anniversary.
 */
export function companyDeadlines(incorporation: Date): {
  ard: Date;
  periodEnd: Date;
  deadlines: FilingDeadline[];
} {
  // Default ARD: last day of the month, one year after incorporation.
  const firstAnniversary = addMonths(incorporation, 12);
  const ard = lastDayOfMonth(firstAnniversary);

  // First accounting period runs from incorporation to the ARD.
  const periodEnd = ard;

  const deadlines: FilingDeadline[] = [
    {
      label: "First annual accounts (Companies House)",
      date: addMonths(incorporation, 21),
      note: "Due 21 months after the date of incorporation for the first accounts.",
    },
    {
      label: "Confirmation statement",
      date: addDays(addMonths(incorporation, 12), 14),
      note: "Review period ends 12 months after incorporation; file within 14 days.",
    },
    {
      label: "Corporation Tax return (CT600) to HMRC",
      date: addMonths(periodEnd, 12),
      note: "Due 12 months after the end of the accounting period.",
    },
    {
      label: "Corporation Tax payment",
      date: addDays(addMonths(periodEnd, 9), 1),
      note: "Due 9 months and 1 day after the end of the accounting period.",
    },
    {
      label: "Subsequent annual accounts (each year)",
      date: addMonths(ard, 9),
      note: "After year one, accounts are due 9 months after the ARD.",
    },
  ];

  // Sort soonest first.
  deadlines.sort((a, b) => a.date.getTime() - b.date.getTime());

  return { ard, periodEnd, deadlines };
}
