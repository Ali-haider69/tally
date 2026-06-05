import { RATES_2025 as R } from "./rates2025";

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

const gbp0 = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const gbp2 = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Currency with no decimals, e.g. £35,000 — the spec default. */
export function formatGBP(value: number): string {
  return gbp0.format(Math.round(value));
}

/** Currency with pennies, e.g. £1,794.40 — used where precision matters. */
export function formatGBP2(value: number): string {
  return gbp2.format(value);
}

export function formatPct(value: number, dp = 1): string {
  return `${(value * 100).toFixed(dp).replace(/\.0$/, "")}%`;
}

// ---------------------------------------------------------------------------
// Salary calculator — exact 2025/26 logic (England/Wales/NI) per spec §4
// ---------------------------------------------------------------------------

export interface SalaryResult {
  gross: number;
  tax: number;
  ni: number; // employee National Insurance
  employerNi: number; // employer (secondary) NI — a cost to the employer
  pension: number;
  net: number;
  pa: number;
}

export function calcSalary(gross: number, pensionPct: number): SalaryResult {
  // Personal Allowance with taper over £100k.
  let pa: number = R.personalAllowance;
  if (gross > R.paTaperThreshold) {
    pa = Math.max(0, R.personalAllowance - (gross - R.paTaperThreshold) / 2);
  }

  // Income Tax (on taxable income above the personal allowance).
  const taxable = Math.max(0, gross - pa);
  const basicBand = R.basicBand; // 20% band width above PA (up to £50,270)
  const higherBand = R.additionalRateThreshold - R.higherRateThreshold; // 40% band
  let tax = 0;
  tax += Math.min(taxable, basicBand) * R.basicRate;
  if (taxable > basicBand) {
    tax += Math.min(taxable - basicBand, higherBand) * R.higherRate;
  }
  if (taxable > basicBand + higherBand) {
    tax += (taxable - basicBand - higherBand) * R.additionalRate;
  }

  // Employee National Insurance 2025/26: 8% £12,570–£50,270, 2% above.
  let ni = 0;
  const pt = R.niPrimaryThreshold;
  const uel = R.niUpperEarningsLimit;
  if (gross > pt) ni += Math.min(gross, uel) - pt;
  ni *= R.niMainRate;
  if (gross > uel) ni += (gross - uel) * R.niUpperRate;

  // Employer (secondary) National Insurance 2025/26: 15% above £5,000.
  // This is a cost to the employer, not deducted from take-home pay.
  const employerNi =
    gross > R.niSecondaryThreshold
      ? (gross - R.niSecondaryThreshold) * R.niEmployerRate
      : 0;

  const pension = gross * (pensionPct / 100);
  const net = gross - tax - ni - pension;

  return { gross, tax, ni, employerNi, pension, net, pa };
}

/** Marginal income-tax rate on the next £1 earned (used for the £100k trap copy). */
export function marginalRate(gross: number): number {
  if (gross > R.paTaperThreshold && gross <= 125140) return 0.6; // PA taper "60% trap"
  if (gross > R.additionalRateThreshold) return 0.45;
  if (gross > R.higherRateThreshold) return 0.4;
  if (gross > R.personalAllowance) return 0.2;
  return 0;
}

// ---------------------------------------------------------------------------
// VAT calculator
// ---------------------------------------------------------------------------

export interface VatResult {
  net: number;
  vat: number;
  gross: number;
  rate: number;
}

/** Add VAT to a net (ex-VAT) amount. */
export function addVat(net: number, rate: number = R.vatStandardRate): VatResult {
  const vat = net * rate;
  return { net, vat, gross: net + vat, rate };
}

/** Remove VAT from a gross (inc-VAT) amount. */
export function removeVat(
  gross: number,
  rate: number = R.vatStandardRate
): VatResult {
  const net = gross / (1 + rate);
  return { net, vat: gross - net, gross, rate };
}

// ---------------------------------------------------------------------------
// Sole trader vs limited company comparison
// ---------------------------------------------------------------------------

/** Class 4 National Insurance for the self-employed, 2025/26. */
export function class4Ni(profit: number): number {
  let ni = 0;
  if (profit > R.class4LowerLimit) {
    ni +=
      (Math.min(profit, R.class4UpperLimit) - R.class4LowerLimit) *
      R.class4MainRate;
  }
  if (profit > R.class4UpperLimit) {
    ni += (profit - R.class4UpperLimit) * R.class4UpperRate;
  }
  return ni;
}

/** Income tax on a given amount using the standard 2025/26 bands (with PA taper). */
function incomeTaxOn(income: number): number {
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

/** Corporation Tax with marginal relief, 2025/26. */
export function corporationTax(profit: number): number {
  if (profit <= 0) return 0;
  if (profit <= R.ctSmallProfitsLimit) return profit * R.ctSmallRate;
  if (profit >= R.ctMainLimit) return profit * R.ctMainRate;
  // Marginal relief band.
  return (
    profit * R.ctMainRate -
    (R.ctMainLimit - profit) * R.ctMarginalReliefFraction
  );
}

export interface SoleTraderResult {
  profit: number;
  incomeTax: number;
  nationalInsurance: number;
  totalTax: number;
  takeHome: number;
}

export interface LimitedResult {
  profit: number;
  salary: number;
  employerNi: number;
  corporationTax: number;
  dividends: number;
  dividendTax: number;
  totalTax: number;
  takeHome: number;
}

export interface ComparisonResult {
  soleTrader: SoleTraderResult;
  limited: LimitedResult;
  /** Positive => limited company keeps more after tax. */
  limitedAdvantage: number;
}

export function calcSoleTrader(profit: number): SoleTraderResult {
  const incomeTax = incomeTaxOn(profit);
  const nationalInsurance = class4Ni(profit);
  const totalTax = incomeTax + nationalInsurance;
  return {
    profit,
    incomeTax,
    nationalInsurance,
    totalTax,
    takeHome: profit - totalTax,
  };
}

// Dividend tax stacked on top of a salary that already uses the personal
// allowance. Bands are measured against total income.
function dividendTax(salary: number, dividends: number): number {
  const allowance = R.dividendAllowance;
  // Taxable dividends after the £500 allowance.
  const taxableDiv = Math.max(0, dividends - allowance);
  if (taxableDiv === 0) return 0;

  // Where the dividends sit in the bands depends on total income. Salary uses
  // the personal allowance; dividends fill the basic/higher/additional bands.
  // Headroom in the basic-rate band (up to £50,270) above salary.
  const basicCeiling = R.higherRateThreshold;
  const higherCeiling = R.additionalRateThreshold;

  // Starting point for dividends within total income, after the tax-free
  // allowance is consumed by the lowest-taxed slice.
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
  if (remaining > 0) {
    tax += remaining * R.dividendAdditionalRate;
  }
  return tax;
}

export function calcLimited(profit: number): LimitedResult {
  // Standard small-company strategy: pay a director's salary up to the
  // personal allowance, extract the rest as dividends.
  const salary = Math.min(Math.max(profit, 0), R.personalAllowance);
  const employerNi =
    Math.max(0, salary - R.niSecondaryThreshold) * R.niEmployerRate;

  // Salary and employer NI are deductible against company profit.
  const taxableProfit = Math.max(0, profit - salary - employerNi);
  const ct = corporationTax(taxableProfit);
  const dividends = Math.max(0, taxableProfit - ct);
  const divTax = dividendTax(salary, dividends);

  const totalTax = employerNi + ct + divTax;
  // Salary is within the personal allowance, so it is taken home tax-free.
  const takeHome = salary + dividends - divTax;

  return {
    profit,
    salary,
    employerNi,
    corporationTax: ct,
    dividends,
    dividendTax: divTax,
    totalTax,
    takeHome,
  };
}

export function compareStructures(profit: number): ComparisonResult {
  const soleTrader = calcSoleTrader(profit);
  const limited = calcLimited(profit);
  return {
    soleTrader,
    limited,
    limitedAdvantage: limited.takeHome - soleTrader.takeHome,
  };
}
