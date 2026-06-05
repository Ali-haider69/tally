import type { Metadata } from "next";
import { CarAllowancesCalculator } from "@/components/calc/CarAllowancesCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/car-capital-allowances";

export const metadata: Metadata = pageMetadata({
  title: `Car Capital Allowances Calculator ${TAX_YEAR}`,
  description: `Estimate the capital allowances on a business car for ${TAX_YEAR} — 100% first-year allowance for new EVs, or 18%/6% writing-down allowance by CO2.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "Can I claim capital allowances on a car?",
    answerText:
      "Yes, but cars don't qualify for the Annual Investment Allowance. Instead, a new and unused zero-emission car gets a 100% first-year allowance, while other cars are written down each year at 18% (for emissions up to 50g/km) or 6% (above 50g/km) on a reducing-balance basis.",
    answer: (
      <p>
        Yes, but cars don&apos;t qualify for the AIA. A <strong>new
        zero-emission car</strong> gets a 100% first-year allowance; others are
        written down at <strong>18%</strong> (≤50g/km) or <strong>6%</strong>{" "}
        (above) on a reducing balance.
      </p>
    ),
  },
  {
    question: "What is a writing-down allowance?",
    answerText:
      "A writing-down allowance lets you deduct a percentage of an asset's value from your profits each year. For cars, the unrelieved balance carries into a pool and is written down again the next year, so relief is spread over several years rather than given all at once.",
    answer: (
      <p>
        It lets you deduct a percentage of the value each year. The unrelieved
        balance carries into a <strong>pool</strong> and is written down again the
        following year — relief is spread over time.
      </p>
    ),
  },
  {
    question: "Do electric cars get better allowances?",
    answerText:
      "Yes. A new and unused fully electric car qualifies for a 100% first-year allowance, so the whole cost can be deducted in the year of purchase. Used EVs and low-emission cars go in the main pool at 18%, which is still better than the 6% special-rate pool for higher-emission cars.",
    answer: (
      <p>
        Yes — a <strong>new electric car</strong> can be fully deducted in year
        one (100% FYA). Used EVs and low-emission cars use the 18% main pool;
        higher-emission cars sit in the 6% special-rate pool.
      </p>
    ),
  },
];

export default function CarAllowancesPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Car Capital Allowances"
      title={
        <>
          Capital allowances on a <span className="text-brand">business car</span>
        </>
      }
      intro={
        <>
          Enter the price, CO2 emissions and condition of a car to see whether it
          gets a 100% first-year allowance or a writing-down allowance, and how
          much you can claim for {TAX_YEAR}.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">How car allowances are decided</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              Unlike most equipment, cars can&apos;t use the Annual Investment
              Allowance. How much you can claim depends on the car&apos;s{" "}
              <strong>CO2 emissions</strong> and whether it&apos;s new:
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>New &amp; zero-emission:</strong> 100% first-year
                allowance — full cost in year one.
              </li>
              <li>
                <strong>Up to 50g/km:</strong> main pool, 18% writing-down
                allowance.
              </li>
              <li>
                <strong>Over 50g/km:</strong> special-rate pool, 6% writing-down
                allowance.
              </li>
            </ul>
          </div>
        </>
      }
    >
      <CarAllowancesCalculator />
    </ToolPageLayout>
  );
}
