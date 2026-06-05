import type { Metadata } from "next";
import { SalaryCalculator } from "@/components/SalaryCalculator";
import { ToolHero } from "@/components/ToolHero";
import { Disclaimer } from "@/components/Disclaimer";
import {
  PopularSalaries,
  PeopleAlsoAsk,
  MoreTools,
} from "@/components/SeoBlocks";
import { salaryFaqs } from "@/components/salaryFaqs";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, financeAppJsonLd, faqJsonLd } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/uk-salary-calculator";

export const metadata: Metadata = pageMetadata({
  title: `UK Salary Calculator ${TAX_YEAR} – Take-Home Pay After Tax`,
  description: `Free UK salary calculator for ${TAX_YEAR}. See your take-home pay after income tax, National Insurance and pension — updated live as you type.`,
  path: PATH,
});

export default function SalaryCalculatorPage() {
  const faqs = salaryFaqs(35000);

  return (
    <div className="container-page pb-10">
      <JsonLd
        data={financeAppJsonLd({
          name: `UK Salary Calculator ${TAX_YEAR}`,
          description:
            "Calculate your UK take-home pay after income tax, National Insurance and pension contributions.",
          path: PATH,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <ToolHero
        eyebrow="UK Salary Calculator"
        title={
          <>
            What&apos;s your <span className="text-brand">take-home pay</span>{" "}
            after tax?
          </>
        }
        intro={
          <>
            Enter your gross salary to see income tax, National Insurance,
            pension and your real monthly take-home — calculated live using{" "}
            {TAX_YEAR} rates for England, Wales &amp; Northern Ireland.
          </>
        }
      />

      <div className="mt-8">
        <SalaryCalculator defaultGross={35000} defaultPension={5} />
      </div>

      <Disclaimer />

      {/* SEO block 1: Popular salary amounts */}
      <PopularSalaries />

      {/* Explainer content for depth + keywords */}
      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-600">How your take-home pay is worked out</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            Your <strong>gross salary</strong> is your pay before any
            deductions. From it, HMRC takes <strong>income tax</strong> and{" "}
            <strong>employee National Insurance</strong>, and your{" "}
            <strong>pension</strong> contribution is usually deducted before tax
            is calculated. What&apos;s left is your{" "}
            <strong>net take-home pay</strong>.
          </p>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong>Personal allowance:</strong> the first £12,570 is usually
              tax-free (tapered away above £100,000).
            </li>
            <li>
              <strong>Basic rate (20%):</strong> on taxable income up to
              £50,270.
            </li>
            <li>
              <strong>Higher rate (40%):</strong> from £50,270 to £125,140.
            </li>
            <li>
              <strong>Additional rate (45%):</strong> above £125,140.
            </li>
            <li>
              <strong>National Insurance:</strong> 8% on earnings between £12,570
              and £50,270, then 2% above.
            </li>
          </ul>
        </div>
      </section>

      {/* SEO block 2: People also ask (mirrors FAQPage JSON-LD) */}
      <PeopleAlsoAsk faqs={faqs} />

      {/* SEO block 3: More UK tax calculators */}
      <MoreTools exclude={PATH} />
    </div>
  );
}
