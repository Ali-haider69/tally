// All UK tax rates & thresholds for the 2025/26 tax year in one place.
// Update these values once per tax year — every calculator reads from here.
// Figures: England, Wales & Northern Ireland (Scotland has separate bands).

export const TAX_YEAR = "2025/26";

export const RATES_2025 = {
  // ---- Income Tax (England/Wales/NI) ----
  personalAllowance: 12570,
  // Personal Allowance taper: lose £1 of PA for every £2 earned over this.
  paTaperThreshold: 100000,

  // Band widths measured ABOVE the personal allowance.
  basicBand: 37700, // 20% band (taxable income up to £37,700) → £50,270 gross
  higherRateThreshold: 50270, // gross income where 40% starts
  additionalRateThreshold: 125140, // gross income where 45% starts

  basicRate: 0.2,
  higherRate: 0.4,
  additionalRate: 0.45,

  // ---- Employee National Insurance (Class 1, 2025/26) ----
  niPrimaryThreshold: 12570, // earnings above this attract NI
  niUpperEarningsLimit: 50270,
  niMainRate: 0.08, // 8% between PT and UEL
  niUpperRate: 0.02, // 2% above UEL

  // ---- VAT ----
  vatStandardRate: 0.2, // 20%
  vatReducedRate: 0.05, // 5%

  // ---- Self-employed (Class 4 NI, 2025/26) ----
  class4LowerLimit: 12570,
  class4UpperLimit: 50270,
  class4MainRate: 0.06, // 6% between limits
  class4UpperRate: 0.02, // 2% above upper limit
  // Class 2 NI is no longer mandatory from 2024/25 for profits above the
  // small profits threshold, so it is treated as £0 here.

  // ---- Employer (secondary) National Insurance, 2025/26 ----
  niSecondaryThreshold: 5000, // employer NI starts above £5,000
  niEmployerRate: 0.15, // 15%

  // ---- Dividend tax, 2025/26 ----
  dividendAllowance: 500,
  dividendBasicRate: 0.0875, // 8.75%
  dividendHigherRate: 0.3375, // 33.75%
  dividendAdditionalRate: 0.3935, // 39.35%

  // ---- Corporation Tax, 2025/26 ----
  ctSmallProfitsLimit: 50000, // 19% at or below this
  ctMainLimit: 250000, // 25% at or above this
  ctSmallRate: 0.19,
  ctMainRate: 0.25,
  ctMarginalReliefFraction: 3 / 200, // marginal relief between the limits

  // ---- Class 1A NI (benefits in kind), 2025/26 ----
  class1aRate: 0.15, // employer pays 15% on the cash equivalent of benefits

  // ---- Statutory Maternity Pay, 2025/26 ----
  smpHigherWeeks: 6, // first 6 weeks at 90% of average weekly earnings
  smpStandardWeeks: 33, // next 33 weeks at the lower of...
  smpHigherRate: 0.9, // 90%
  smpStandardWeekly: 187.18, // ...£187.18 or 90% of AWE
  smpLowerEarningsLimit: 125, // must earn at least £125/week (avg) to qualify

  // ---- CIS (Construction Industry Scheme) deduction rates ----
  cisRegisteredRate: 0.2, // 20% for registered subcontractors
  cisUnregisteredRate: 0.3, // 30% if not registered/verified
  cisGrossRate: 0, // 0% with gross payment status

  // ---- Use of home as office: HMRC simplified flat rates (£/month) ----
  useOfHomeFlatRates: [
    { minHours: 25, maxHours: 50, monthly: 10 },
    { minHours: 51, maxHours: 100, monthly: 18 },
    { minHours: 101, maxHours: Infinity, monthly: 26 },
  ],

  // ---- Capital allowances, 2025/26 ----
  aiaLimit: 1_000_000, // Annual Investment Allowance
  wdaMainRate: 0.18, // main pool writing-down allowance
  wdaSpecialRate: 0.06, // special-rate pool
  carCo2MainPoolLimit: 50, // cars 1–50g/km use the main pool (18%)
  // New & unused zero-emission cars get a 100% first-year allowance.

  // ---- Dividend allowance reused above (dividendAllowance) ----

  // ---- Self Assessment late filing / payment penalties ----
  saLateFilingInitial: 100, // immediate £100
  saDailyPenalty: 10, // £10/day from 3 months late
  saDailyPenaltyMaxDays: 90, // capped at 90 days (£900)
  saSixMonthRate: 0.05, // 5% of tax due (min £300) at 6 months
  saSixMonthMin: 300,
  saTwelveMonthRate: 0.05, // further 5% (min £300) at 12 months
  saTwelveMonthMin: 300,
  // Late PAYMENT penalties: 5% of unpaid tax at 30 days, 6 months, 12 months.
  saLatePaymentRate: 0.05,
  hmrcInterestRate: 0.085, // approx late-payment interest (base + 4%), 2025

  // ---- Statutory Residence Test ----
  srtTies: ["family", "accommodation", "work", "90days", "country"] as const,

  // ---- VAT registration threshold ----
  vatRegistrationThreshold: 90000,
} as const;

export type Rates = typeof RATES_2025;
