import { calcSalary, formatGBP } from "@/lib/calc";
import { TAX_YEAR } from "@/lib/rates2025";
import type { Faq } from "./SeoBlocks";

// The "People also ask" content for salary pages. Returns both rendered JSX and
// plain-text answers so the FAQPage JSON-LD stays in sync with what's on-page.
export function salaryFaqs(sampleAmount = 35000): Faq[] {
  const s = calcSalary(sampleAmount, 0);
  const tax35Text = `On a salary of ${formatGBP(
    sampleAmount
  )} (${TAX_YEAR}, England/Wales/NI) you pay roughly ${formatGBP(
    s.tax
  )} in income tax and ${formatGBP(
    s.ni
  )} in employee National Insurance, leaving about ${formatGBP(
    s.net
  )} take-home before any pension contributions.`;

  return [
    {
      question: `How much tax do I pay on ${formatGBP(sampleAmount)}?`,
      answerText: tax35Text,
      answer: (
        <p>
          On a salary of <strong>{formatGBP(sampleAmount)}</strong> you pay
          roughly <strong>{formatGBP(s.tax)}</strong> in income tax and{" "}
          <strong>{formatGBP(s.ni)}</strong> in employee National Insurance,
          leaving about <strong>{formatGBP(s.net)}</strong> take-home before any
          pension contributions. The first {formatGBP(s.pa)} is tax-free
          (your personal allowance) and the rest is taxed at 20%.
        </p>
      ),
    },
    {
      question: "What is the 60% tax trap at £100k?",
      answerText:
        "Between £100,000 and £125,140 your £12,570 personal allowance is withdrawn by £1 for every £2 you earn. That withdrawal, on top of 40% higher-rate tax, means each extra £1 in this band is effectively taxed at 60%. Paying into a pension is the most common way to dodge the trap.",
      answer: (
        <p>
          Between <strong>£100,000 and £125,140</strong> your £12,570 personal
          allowance is withdrawn by £1 for every £2 you earn. That withdrawal,
          stacked on top of 40% higher-rate tax, means each extra £1 in this
          band is effectively taxed at <strong>60%</strong>. Many people make
          pension contributions to bring taxable pay back under £100,000 and
          reclaim the allowance.
        </p>
      ),
    },
    {
      question: "How do pension contributions reduce my tax?",
      answerText:
        "Workplace pension contributions are usually taken from your salary before income tax is calculated, so they lower your taxable pay pound-for-pound. A higher-rate taxpayer effectively gets 40% relief, and contributions can also restore the personal allowance lost in the £100k–£125,140 band. Use the pension slider above to see the effect.",
      answer: (
        <p>
          Workplace pension contributions are usually taken from your salary{" "}
          <em>before</em> income tax is calculated, so they reduce your taxable
          pay pound-for-pound. A higher-rate taxpayer effectively gets 40%
          relief, and contributions can restore the personal allowance lost in
          the £100k–£125,140 band. Drag the{" "}
          <strong>pension slider</strong> above to see the impact on your
          take-home pay.
        </p>
      ),
    },
    {
      question: "Does this work for Scotland?",
      answerText:
        "No. This calculator uses the income tax bands for England, Wales and Northern Ireland. Scotland sets its own income tax rates and bands (with starter, basic, intermediate, higher, advanced and top rates), so a Scottish taxpayer's income tax will differ. National Insurance is the same across the whole UK.",
      answer: (
        <p>
          No — this calculator uses the income tax bands for{" "}
          <strong>England, Wales and Northern Ireland</strong>. Scotland sets
          its own income tax rates and bands (starter, basic, intermediate,
          higher, advanced and top rates), so a Scottish taxpayer&apos;s income
          tax will differ. National Insurance is identical across the whole UK.
        </p>
      ),
    },
  ];
}
