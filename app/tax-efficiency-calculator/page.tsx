import type { Metadata } from "next";
import { TaxEfficiencyCalculator } from "@/components/calc/TaxEfficiencyCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/tax-efficiency-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Tax Efficiency Calculator ${TAX_YEAR} – Salary vs Dividends`,
  description: `Find the most tax-efficient salary and dividend mix for a company director in ${TAX_YEAR}, weighing Corporation Tax, income tax and National Insurance.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "What's the most tax-efficient salary for a director in 2025/26?",
    answerText:
      "For many single-director companies a salary around the £12,570 personal allowance works well: it's within the personal allowance so no income tax or employee NI is due, and the salary plus employer NI is deductible against Corporation Tax. The remainder is taken as dividends. The exact optimum depends on whether the company can claim the Employment Allowance.",
    answer: (
      <p>
        For many single-director companies a salary around the{" "}
        <strong>£12,570 personal allowance</strong> works well — no income tax or
        employee NI, while the salary and employer NI are deductible against
        Corporation Tax. The rest is taken as dividends. The exact optimum depends
        on whether you can claim the Employment Allowance.
      </p>
    ),
  },
  {
    question: "Why are dividends more tax-efficient than salary?",
    answerText:
      "Dividends don't attract National Insurance and are taxed at lower headline rates (8.75%, 33.75%, 39.35%) than salary. However, dividends are paid from profit after Corporation Tax, so the company has already paid 19–25% tax on that money. The calculator nets both off so you compare true take-home.",
    answer: (
      <p>
        Dividends carry no National Insurance and are taxed at lower headline
        rates (8.75/33.75/39.35%). But they&apos;re paid from profit{" "}
        <em>after</em> Corporation Tax (19–25%), so the calculator nets both off
        to show true take-home.
      </p>
    ),
  },
  {
    question: "Does this account for Corporation Tax marginal relief?",
    answerText:
      "Yes. Corporation Tax is 19% on profits up to £50,000 and 25% above £250,000, with marginal relief tapering between the two. The calculator applies marginal relief automatically when working out the dividends available to extract.",
    answer: (
      <p>
        Yes — Corporation Tax is 19% up to £50,000 and 25% above £250,000, with{" "}
        <strong>marginal relief</strong> between. The calculator applies it
        automatically when working out the dividends available.
      </p>
    ),
  },
];

export default function TaxEfficiencyPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Tax Efficiency Calculator"
      title={
        <>
          The most <span className="text-brand">tax-efficient</span> way to pay
          yourself
        </>
      }
      intro={
        <>
          Compare director salary and dividend strategies for {TAX_YEAR}. We model
          Corporation Tax, dividend tax and National Insurance to find the mix
          that leaves the most in your pocket.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">How tax-efficient extraction works</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              A company director chooses how to extract profit: as{" "}
              <strong>salary</strong>, as <strong>dividends</strong>, or a mix.
              Each is taxed differently, so the order and proportion matter.
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Salary</strong> reduces company profit (and Corporation
                Tax) but attracts income tax and NI above the thresholds.
              </li>
              <li>
                <strong>Dividends</strong> come from post-Corporation-Tax profit
                and are taxed personally after a £500 allowance.
              </li>
              <li>
                <strong>Employer NI</strong> of 15% applies to salary above
                £5,000 and is itself deductible against profit.
              </li>
            </ul>
          </div>
        </>
      }
    >
      <TaxEfficiencyCalculator />
    </ToolPageLayout>
  );
}
