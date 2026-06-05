import type { Metadata } from "next";
import { UseOfHomeCalculator } from "@/components/calc/UseOfHomeCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/use-of-home-as-office";

export const metadata: Metadata = pageMetadata({
  title: `Use of Home as Office Calculator ${TAX_YEAR}`,
  description: `Work out how much you can claim for working from home in ${TAX_YEAR} — HMRC's simplified flat rate or the actual-cost method, side by side.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How much can I claim for using my home as an office?",
    answerText:
      "If you're self-employed you can use HMRC's simplified flat rate — £10/month for 25–50 hours, £18/month for 51–100 hours, and £26/month for 101+ hours of business use. Alternatively you can claim a fair proportion of your actual household running costs based on rooms used and time.",
    answer: (
      <p>
        The simplified flat rate is <strong>£10/mo</strong> (25–50h),{" "}
        <strong>£18/mo</strong> (51–100h) and <strong>£26/mo</strong> (101h+).
        Alternatively, claim a fair proportion of your actual running costs.
      </p>
    ),
  },
  {
    question: "Which method gives a bigger claim?",
    answerText:
      "The actual-cost method often gives a larger claim than the flat rate, especially if you have high household bills and use a dedicated room. But it requires you to keep records and apportion bills fairly. The flat rate is simpler and needs no evidence.",
    answer: (
      <p>
        The <strong>actual-cost</strong> method is often larger if you have high
        bills and a dedicated room, but you must keep records. The{" "}
        <strong>flat rate</strong> is simpler with no evidence needed.
      </p>
    ),
  },
  {
    question: "Can limited companies use the flat rate?",
    answerText:
      "The simplified flat rate is for sole traders and partnerships. A director of a limited company would instead use a formal home-working arrangement or claim the HMRC permitted amount (£6/week) without evidence. This calculator focuses on the self-employed methods.",
    answer: (
      <p>
        The flat rate is for <strong>sole traders and partnerships</strong>.
        Company directors typically claim £6/week or set up a formal home-working
        agreement instead.
      </p>
    ),
  },
];

export default function UseOfHomePage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Use of Home as Office"
      title={
        <>
          Claim for <span className="text-brand">working from home</span>
        </>
      }
      intro={
        <>
          Compare HMRC&apos;s simplified flat rate against your actual household
          costs to see how much you can claim for using your home as an office in{" "}
          {TAX_YEAR}.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Two ways to claim</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              If you run your business from home, part of your household costs is
              an allowable business expense. HMRC gives the self-employed two
              choices:
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Simplified flat rate:</strong> a fixed monthly amount
                based on hours worked — no records or bills required.
              </li>
              <li>
                <strong>Actual costs:</strong> a fair share of heating, lighting,
                council tax, rent and more, apportioned by rooms and business use.
              </li>
            </ul>
          </div>
        </>
      }
    >
      <UseOfHomeCalculator />
    </ToolPageLayout>
  );
}
