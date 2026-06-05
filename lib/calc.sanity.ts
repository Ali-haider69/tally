// Lightweight sanity checks for the calculators. Run with:
//   npx tsx lib/calc.sanity.ts
// (Pure assertions — no test runner needed.)
import { calcSalary, addVat, removeVat, compareStructures } from "./calc";

let failed = 0;
function check(label: string, actual: number, expected: number, tol = 1) {
  const ok = Math.abs(actual - expected) <= tol;
  if (!ok) failed++;
  // eslint-disable-next-line no-console
  console.log(
    `${ok ? "✓" : "✗"} ${label}: got ${actual.toFixed(2)}, expected ~${expected}`
  );
}

// Spec sanity check: £35,000 ≈ £4,486 income tax, NI per formula.
const s35 = calcSalary(35000, 0);
check("£35k income tax", s35.tax, 4486);
check("£35k employee NI", s35.ni, 1794.4); // = (35000-12570)*8%
check("£35k net", s35.net, 35000 - 4486 - 1794.4, 0.01);

// £100k: full personal allowance still intact, 40% taxpayer.
const s100 = calcSalary(100000, 0);
check("£100k PA intact", s100.pa, 12570, 0.01);

// £125,140: personal allowance fully tapered to £0.
const s125 = calcSalary(125140, 0);
check("£125,140 PA tapered to 0", s125.pa, 0, 0.01);

// VAT round-trips.
check("Add 20% VAT to £100", addVat(100).gross, 120);
check("Remove 20% VAT from £120 → net", removeVat(120).net, 100, 0.01);

// Comparison produces sensible ordering at a mid profit.
const cmp = compareStructures(60000);
check(
  "£60k limited beats sole trader",
  cmp.limitedAdvantage > 0 ? 1 : 0,
  1,
  0
);

// eslint-disable-next-line no-console
console.log(failed === 0 ? "\nALL CHECKS PASSED" : `\n${failed} CHECK(S) FAILED`);
if (failed > 0) process.exit(1);
