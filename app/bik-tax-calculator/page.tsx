import type { Metadata } from "next";
import { BikCalculator } from "@/components/calc/BikCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/bik-tax-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Company Car BIK Tax Calculator ${TAX_YEAR}`,
  description: `Work out the benefit-in-kind tax on a company car for ${TAX_YEAR}. See the taxable cash equivalent, your income tax and employer Class 1A NI by CO2 and list price.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How is company car tax calculated?",
    answerText:
      "Company car tax is the car's P11D list price multiplied by an 'appropriate percentage' set by its CO2 emissions, giving a taxable cash equivalent. You then pay income tax on that amount at your marginal rate (20%, 40% or 45%), and your employer pays Class 1A National Insurance at 15% on it.",
    answer: (
      <p>
        It&apos;s the car&apos;s <strong>P11D list price</strong> × an{" "}
        <strong>appropriate percentage</strong> based on CO2, giving a taxable
        cash equivalent. You pay income tax on that at your marginal rate, and
        your employer pays Class 1A NI at 15%.
      </p>
    ),
  },
  {
    question: "How much is the tax on an electric company car?",
    answerText:
      "Fully electric cars have a BIK rate of just 3% of list price for 2025/26, making them very tax-efficient. On a £40,000 EV the taxable benefit is £1,200, so a 40% taxpayer pays about £480 a year — far less than an equivalent petrol car.",
    answer: (
      <p>
        Electric cars are taxed at only <strong>3%</strong> of list price for{" "}
        {TAX_YEAR}. On a £40,000 EV the benefit is £1,200, so a 40% taxpayer pays
        about <strong>£480</strong> a year — a fraction of a petrol equivalent.
      </p>
    ),
  },
  {
    question: "What is a P11D value?",
    answerText:
      "The P11D value is the car's list price including VAT, delivery and most factory-fitted options, but excluding the first registration fee and road tax. It's the figure HMRC uses for the benefit-in-kind calculation, not what you actually paid.",
    answer: (
      <p>
        The <strong>P11D value</strong> is the list price including VAT, delivery
        and options, but excluding first registration fee and road tax — not
        necessarily the price paid.
      </p>
    ),
  },
];

export default function BikPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Company Car BIK Tax Calculator"
      title={
        <>
          What will a <span className="text-brand">company car</span> cost you in
          tax?
        </>
      }
      intro={
        <>
          Enter a car&apos;s list price and CO2 emissions to see the taxable
          benefit, the income tax you&apos;ll pay and the employer&apos;s Class 1A
          National Insurance for {TAX_YEAR}.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Benefit in kind, explained</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              A <strong>benefit in kind (BIK)</strong> is a non-cash perk from
              your employer, like a company car, that&apos;s treated as taxable
              income. For cars, the tax depends almost entirely on{" "}
              <strong>CO2 emissions</strong> — the cleaner the car, the lower the
              percentage.
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>Electric (0g/km): 3% of list price.</li>
              <li>Low emissions climb steadily up to a cap of 37%.</li>
              <li>Diesel cars not meeting RDE2 add a 4% surcharge.</li>
            </ul>
          </div>
        </>
      }
    >
      <BikCalculator />
    </ToolPageLayout>
  );
}
