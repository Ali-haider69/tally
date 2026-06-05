import { RATES_2025 as R } from "./rates2025";
import { corporationTax, class4Ni } from "./calc";

// Shared income-tax helper (standard 2025/26 bands with PA taper).
export function incomeTaxOn(income: number): number {
  let pa: number = R.personalAllowance;
  if (income > R.paTaperThreshold) {
    pa = Math.max(0, R.personalAllowance - (income - R.paTaperThreshold) / 2);
  }
  const taxable = Math.max(0, income - pa);
  const basicBand = R.basicBand;
  const higherBand = R.additionalRateThreshold - R.higherRateThreshold;
  let tax = 0;
  tax += Math.min(taxable, basicBand) * R.basicRate;
  if (taxable > basicBand)
    tax += Math.min(taxable - basicBand, higherBand) * R.higherRate;
  if (taxable > basicBand + higherBand)
    tax += (taxable - basicBand - higherBand) * R.additionalRate;
  return tax;
}

// Dividend tax stacked on top of a salary (bands measured on total income).
function dividendTax(salary: number, dividends: number): number {
  const allowance = R.dividendAllowance;
  const taxableDiv = Math.max(0, dividends - allowance);
  if (taxableDiv === 0) return 0;
  const basicCeiling = R.higherRateThreshold;
  const higherCeiling = R.additionalRateThreshold;
  const start = salary + allowance;
  let tax = 0;
  let remaining = taxableDiv;
  const inBasic = Math.max(0, Math.min(start + remaining, basicCeiling) - start);
  if (inBasic > 0) {
    tax += inBasic * R.dividendBasicRate;
    remaining -= inBasic;
  }
  if (remaining > 0) {
    const pos = Math.max(start, basicCeiling);
    const inHigher = Math.max(0, Math.min(pos + remaining, higherCeiling) - pos);
    if (inHigher > 0) {
      tax += inHigher * R.dividendHigherRate;
      remaining -= inHigher;
    }
  }
  if (remaining > 0) tax += remaining * R.dividendAdditionalRate;
  return tax;
}

// ===========================================================================
// #4 Tax efficiency — optimal salary / dividend mix for a director
// ===========================================================================

export interface ExtractionScenario {
  salary: number;
  employerNi: number;
  corporationTax: number;
  dividends: number;
  dividendTax: number;
  totalTax: number;
  takeHome: number;
}

export function extractionFor(profit: number, salary: number): ExtractionScenario {
  const s = Math.min(Math.max(salary, 0), Math.max(profit, 0));
  const employerNi =
    Math.max(0, s - R.niSecondaryThreshold) * R.niEmployerRate;
  const preTaxProfit = Math.max(0, profit - s - employerNi);
  const ct = corporationTax(preTaxProfit);
  const dividends = Math.max(0, preTaxProfit - ct);
  const divTax = dividendTax(s, dividends);
  const totalTax = employerNi + ct + divTax;
  return {
    salary: s,
    employerNi,
    corporationTax: ct,
    dividends,
    dividendTax: divTax,
    totalTax,
    takeHome: s + dividends - divTax,
  };
}

export interface TaxEfficiencyResult {
  best: ExtractionScenario;
  scenarios: { label: string; scenario: ExtractionScenario }[];
}

// Candidate director salaries (all at or below the personal allowance, so no
// income tax or employee NI arises on the salary itself).
export function optimiseExtraction(profit: number): TaxEfficiencyResult {
  const candidates: { label: string; salary: number }[] = [
    { label: "No salary", salary: 0 },
    { label: "Secondary threshold (£5,000)", salary: R.niSecondaryThreshold },
    { label: "Personal allowance (£12,570)", salary: R.personalAllowance },
  ];
  const scenarios = candidates.map((c) => ({
    label: c.label,
    scenario: extractionFor(profit, c.salary),
  }));
  const best = scenarios.reduce((a, b) =>
    b.scenario.takeHome > a.scenario.takeHome ? b : a
  ).scenario;
  return { best, scenarios };
}

// ===========================================================================
// #5 Benefit in kind (company car) tax
// ===========================================================================

export type FuelType = "electric" | "petrol" | "diesel";

/** Appropriate BIK percentage for a car's CO2 (2025/26, simplified bands). */
export function bikPercentage(co2: number, fuel: FuelType): number {
  let pct: number;
  if (fuel === "electric" || co2 === 0) pct = 3;
  else if (co2 <= 50) pct = 8; // simplified (ignores exact electric range)
  else if (co2 <= 54) pct = 15;
  else pct = Math.min(37, 16 + Math.floor((co2 - 55) / 5));
  if (fuel === "diesel" && co2 > 0) pct = Math.min(37, pct + 4); // non-RDE2 surcharge
  return pct;
}

export interface BikResult {
  bikPercent: number;
  cashEquivalent: number;
  incomeTax: number;
  employerClass1aNi: number;
}

export function calcBik(
  listPrice: number,
  co2: number,
  fuel: FuelType,
  taxRate: number // 0.20 | 0.40 | 0.45
): BikResult {
  const pct = bikPercentage(co2, fuel);
  const cashEquivalent = listPrice * (pct / 100);
  return {
    bikPercent: pct,
    cashEquivalent,
    incomeTax: cashEquivalent * taxRate,
    employerClass1aNi: cashEquivalent * R.class1aRate,
  };
}

// ===========================================================================
// #6 Statutory maternity pay
// ===========================================================================

export interface MaternityResult {
  eligible: boolean;
  higherWeekly: number;
  standardWeekly: number;
  higherWeeks: number;
  standardWeeks: number;
  totalPay: number;
  totalPaidWeeks: number;
}

export function calcMaternity(averageWeeklyEarnings: number): MaternityResult {
  const eligible = averageWeeklyEarnings >= R.smpLowerEarningsLimit;
  const higherWeekly = averageWeeklyEarnings * R.smpHigherRate;
  const standardWeekly = Math.min(
    R.smpStandardWeekly,
    averageWeeklyEarnings * R.smpHigherRate
  );
  const totalPay = eligible
    ? higherWeekly * R.smpHigherWeeks + standardWeekly * R.smpStandardWeeks
    : 0;
  return {
    eligible,
    higherWeekly,
    standardWeekly,
    higherWeeks: R.smpHigherWeeks,
    standardWeeks: R.smpStandardWeeks,
    totalPay,
    totalPaidWeeks: R.smpHigherWeeks + R.smpStandardWeeks,
  };
}

// ===========================================================================
// #7 CIS deductions
// ===========================================================================

export type CisStatus = "registered" | "unregistered" | "gross";

export interface CisResult {
  labour: number;
  materials: number;
  rate: number;
  deduction: number;
  netPayment: number;
}

export function calcCis(
  grossPayment: number,
  materials: number,
  status: CisStatus
): CisResult {
  const rate =
    status === "registered"
      ? R.cisRegisteredRate
      : status === "unregistered"
        ? R.cisUnregisteredRate
        : R.cisGrossRate;
  const labour = Math.max(0, grossPayment - Math.max(0, materials));
  const deduction = labour * rate;
  return {
    labour,
    materials: Math.max(0, materials),
    rate,
    deduction,
    netPayment: grossPayment - deduction,
  };
}

// ===========================================================================
// #8 Self-employed trading loss relief (sideways against other income)
// ===========================================================================

export interface LossReliefResult {
  taxBefore: number;
  taxAfter: number;
  taxSaved: number;
  lossUsed: number;
  lossCarriedForward: number;
  reducedIncome: number;
}

export function calcLossRelief(
  otherIncome: number,
  loss: number,
  existingTax?: number
): LossReliefResult {
  const lossUsed = Math.min(loss, otherIncome);
  const reducedIncome = Math.max(0, otherIncome - loss);
  const taxBefore = existingTax ?? incomeTaxOn(otherIncome);
  const taxAfter = incomeTaxOn(reducedIncome);
  return {
    taxBefore,
    taxAfter,
    taxSaved: taxBefore - taxAfter,
    lossUsed,
    lossCarriedForward: Math.max(0, loss - otherIncome),
    reducedIncome,
  };
}

// ===========================================================================
// #9 Use of home as office
// ===========================================================================

export function useOfHomeFlatRate(hoursPerMonth: number, months = 12): number {
  const band = R.useOfHomeFlatRates.find(
    (b) => hoursPerMonth >= b.minHours && hoursPerMonth <= b.maxHours
  );
  const monthly = band?.monthly ?? 0;
  return monthly * months;
}

export function useOfHomeActual(
  totalAnnualCosts: number,
  rooms: number,
  businessRooms: number,
  businessUsePct: number
): number {
  if (rooms <= 0) return 0;
  return (
    totalAnnualCosts * (businessRooms / rooms) * (businessUsePct / 100)
  );
}

// ===========================================================================
// #10 Car capital allowances
// ===========================================================================

export interface CarAllowanceResult {
  method: string;
  rate: number;
  firstYearAllowance: number;
  writtenDownValue: number;
}

export function calcCarAllowance(
  price: number,
  co2: number,
  isNew: boolean
): CarAllowanceResult {
  // New & unused zero-emission cars: 100% first-year allowance.
  if (isNew && co2 === 0) {
    return {
      method: "100% First-Year Allowance (new zero-emission car)",
      rate: 1,
      firstYearAllowance: price,
      writtenDownValue: 0,
    };
  }
  // Cars don't qualify for AIA — they go in a capital allowance pool.
  const usesMainPool = co2 <= R.carCo2MainPoolLimit;
  const rate = usesMainPool ? R.wdaMainRate : R.wdaSpecialRate;
  const fya = price * rate;
  return {
    method: usesMainPool
      ? "Main pool writing-down allowance (18%)"
      : "Special-rate pool writing-down allowance (6%)",
    rate,
    firstYearAllowance: fya,
    writtenDownValue: price - fya,
  };
}

// ===========================================================================
// #11 Lease / loan amortisation
// ===========================================================================

export type Frequency = "monthly" | "quarterly" | "annually";

export interface AmortRow {
  period: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}

export interface AmortResult {
  payment: number;
  totalPaid: number;
  totalInterest: number;
  schedule: AmortRow[];
}

const PERIODS_PER_YEAR: Record<Frequency, number> = {
  monthly: 12,
  quarterly: 4,
  annually: 1,
};

export function calcAmortisation(
  principal: number,
  annualRatePct: number,
  termYears: number,
  frequency: Frequency
): AmortResult {
  const ppy = PERIODS_PER_YEAR[frequency];
  const n = Math.max(1, Math.round(termYears * ppy));
  const i = annualRatePct / 100 / ppy;
  const payment =
    i === 0 ? principal / n : (principal * i) / (1 - Math.pow(1 + i, -n));

  const schedule: AmortRow[] = [];
  let balance = principal;
  let totalInterest = 0;
  for (let p = 1; p <= n; p++) {
    const interest = balance * i;
    let principalPart = payment - interest;
    if (p === n) principalPart = balance; // clear rounding on final row
    balance = Math.max(0, balance - principalPart);
    totalInterest += interest;
    schedule.push({
      period: p,
      payment: interest + principalPart,
      interest,
      principal: principalPart,
      balance,
    });
  }
  return {
    payment,
    totalPaid: payment * n,
    totalInterest,
    schedule,
  };
}

// ===========================================================================
// #12 Break-even
// ===========================================================================

export interface BreakEvenResult {
  contributionPerUnit: number;
  breakEvenUnits: number;
  breakEvenRevenue: number;
  viable: boolean;
}

export function calcBreakEven(
  fixedCosts: number,
  variableCostPerUnit: number,
  pricePerUnit: number
): BreakEvenResult {
  const contribution = pricePerUnit - variableCostPerUnit;
  const viable = contribution > 0;
  const units = viable ? fixedCosts / contribution : Infinity;
  return {
    contributionPerUnit: contribution,
    breakEvenUnits: units,
    breakEvenRevenue: viable ? units * pricePerUnit : Infinity,
    viable,
  };
}

// ===========================================================================
// #14 HMRC Self Assessment penalties + interest
// ===========================================================================

export interface PenaltyLine {
  label: string;
  amount: number;
}
export interface PenaltyResult {
  filingPenalties: PenaltyLine[];
  paymentPenalties: PenaltyLine[];
  interest: number;
  total: number;
}

export function calcPenalties(
  taxOwed: number,
  monthsLate: number
): PenaltyResult {
  const filing: PenaltyLine[] = [];
  const payment: PenaltyLine[] = [];

  if (monthsLate > 0) {
    filing.push({ label: "Initial late filing penalty", amount: R.saLateFilingInitial });
  }
  if (monthsLate >= 3) {
    const days = Math.min(R.saDailyPenaltyMaxDays, Math.round((monthsLate - 3) * 30));
    if (days > 0)
      filing.push({
        label: `Daily penalty (£10 × ${days} days)`,
        amount: R.saDailyPenalty * days,
      });
  }
  if (monthsLate >= 6) {
    filing.push({
      label: "6-month penalty (5% of tax, min £300)",
      amount: Math.max(R.saSixMonthMin, taxOwed * R.saSixMonthRate),
    });
  }
  if (monthsLate >= 12) {
    filing.push({
      label: "12-month penalty (5% of tax, min £300)",
      amount: Math.max(R.saTwelveMonthMin, taxOwed * R.saTwelveMonthRate),
    });
  }

  // Late payment penalties (5% at 30 days, 6 months, 12 months).
  if (monthsLate >= 1)
    payment.push({ label: "Late payment 5% (after 30 days)", amount: taxOwed * R.saLatePaymentRate });
  if (monthsLate >= 6)
    payment.push({ label: "Late payment 5% (after 6 months)", amount: taxOwed * R.saLatePaymentRate });
  if (monthsLate >= 12)
    payment.push({ label: "Late payment 5% (after 12 months)", amount: taxOwed * R.saLatePaymentRate });

  const interest = taxOwed * R.hmrcInterestRate * (monthsLate / 12);

  const total =
    filing.reduce((s, l) => s + l.amount, 0) +
    payment.reduce((s, l) => s + l.amount, 0) +
    interest;

  return { filingPenalties: filing, paymentPenalties: payment, interest, total };
}

// ===========================================================================
// #15 Statutory Residence Test
// ===========================================================================

export type SrtStatus = "resident" | "non-resident" | "ties-test";

export interface SrtResult {
  status: SrtStatus;
  conclusion: string;
  reason: string;
  tiesNeeded?: number;
  tiesHave: number;
}

export function calcSrt(
  daysInUK: number,
  ties: number,
  wasRecentlyResident: boolean // resident in any of the previous 3 tax years
): SrtResult {
  // Automatic overseas test.
  if (wasRecentlyResident && daysInUK < 16) {
    return {
      status: "non-resident",
      conclusion: "Automatically non-resident",
      reason: "Fewer than 16 days in the UK and resident in a recent year.",
      tiesHave: ties,
    };
  }
  if (!wasRecentlyResident && daysInUK < 46) {
    return {
      status: "non-resident",
      conclusion: "Automatically non-resident",
      reason: "Fewer than 46 days in the UK and not resident in the last 3 years.",
      tiesHave: ties,
    };
  }
  // Automatic UK test.
  if (daysInUK >= 183) {
    return {
      status: "resident",
      conclusion: "Automatically UK resident",
      reason: "183 or more days spent in the UK in the tax year.",
      tiesHave: ties,
    };
  }

  // Sufficient ties test — thresholds differ for leavers vs arrivers.
  let tiesNeeded: number;
  if (wasRecentlyResident) {
    // Leaver
    if (daysInUK <= 45) tiesNeeded = 4;
    else if (daysInUK <= 90) tiesNeeded = 3;
    else if (daysInUK <= 120) tiesNeeded = 2;
    else tiesNeeded = 1;
  } else {
    // Arriver
    if (daysInUK <= 90) tiesNeeded = 4;
    else if (daysInUK <= 120) tiesNeeded = 3;
    else tiesNeeded = 2;
  }

  const resident = ties >= tiesNeeded;
  return {
    status: resident ? "resident" : "non-resident",
    conclusion: resident
      ? "UK resident (sufficient ties)"
      : "Non-resident (insufficient ties)",
    reason: `With ${daysInUK} days you need ${tiesNeeded} UK tie${
      tiesNeeded === 1 ? "" : "s"
    } to be resident; you have ${ties}.`,
    tiesNeeded,
    tiesHave: ties,
  };
}

// ===========================================================================
// #16 Invoice totals
// ===========================================================================

export interface InvoiceLine {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceTotals {
  subtotal: number;
  vat: number;
  total: number;
}

export function invoiceTotals(
  lines: InvoiceLine[],
  vatRate: number
): InvoiceTotals {
  const subtotal = lines.reduce(
    (s, l) => s + (l.quantity || 0) * (l.unitPrice || 0),
    0
  );
  const vat = subtotal * vatRate;
  return { subtotal, vat, total: subtotal + vat };
}
