import type { Metadata } from "next";
import { MaternityCalculator } from "@/components/calc/MaternityCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/maternity-pay-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Maternity Pay Calculator ${TAX_YEAR} – Statutory Maternity Pay`,
  description: `Estimate your Statutory Maternity Pay (SMP) for ${TAX_YEAR}. See your weekly and total pay over 39 weeks and check whether you're eligible.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How much is Statutory Maternity Pay in 2025/26?",
    answerText:
      "SMP is paid for up to 39 weeks: the first 6 weeks at 90% of your average weekly earnings, then 33 weeks at the lower of £187.18 per week or 90% of your average weekly earnings. The remaining 13 weeks of the year's maternity leave are unpaid.",
    answer: (
      <p>
        SMP runs for up to 39 weeks: the first <strong>6 weeks at 90%</strong> of
        your average weekly earnings, then <strong>33 weeks</strong> at the lower
        of <strong>£187.18</strong> or 90% of earnings. The final 13 weeks of
        leave are unpaid.
      </p>
    ),
  },
  {
    question: "Am I eligible for Statutory Maternity Pay?",
    answerText:
      "To qualify you must have worked for your employer continuously for at least 26 weeks up to the 15th week before your due date, and earn on average at least £125 per week. If you don't qualify for SMP, you may be able to claim Maternity Allowance instead.",
    answer: (
      <p>
        You generally qualify if you&apos;ve worked for your employer for at least
        26 weeks by the 15th week before your due date and earn at least{" "}
        <strong>£125/week</strong> on average. If not, you may claim{" "}
        <strong>Maternity Allowance</strong> instead.
      </p>
    ),
  },
  {
    question: "Is maternity pay taxed?",
    answerText:
      "Yes. Statutory Maternity Pay is treated like normal earnings, so income tax and National Insurance are deducted through PAYE in the usual way. Your take-home SMP will therefore be a little lower than the gross figures shown.",
    answer: (
      <p>
        Yes — SMP is treated like normal pay, so income tax and National Insurance
        are deducted through PAYE. Your net SMP is a little below the gross figures
        here.
      </p>
    ),
  },
];

export default function MaternityPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Maternity Pay Calculator"
      title={
        <>
          How much <span className="text-brand">maternity pay</span> will you get?
        </>
      }
      intro={
        <>
          Enter your average weekly earnings to estimate your Statutory Maternity
          Pay over 39 weeks for {TAX_YEAR}, and check whether you meet the
          earnings threshold.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">How Statutory Maternity Pay works</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              SMP is paid by your employer (who reclaims most of it from HMRC) for
              up to <strong>39 weeks</strong>, split into two phases:
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Weeks 1–6:</strong> 90% of your average weekly earnings,
                with no upper limit.
              </li>
              <li>
                <strong>Weeks 7–39:</strong> the lower of £187.18 or 90% of your
                average weekly earnings.
              </li>
            </ul>
            <p>
              Your <strong>average weekly earnings</strong> are worked out over
              the 8 weeks ending with the 15th week before your due date.
            </p>
          </div>
        </>
      }
    >
      <MaternityCalculator />
    </ToolPageLayout>
  );
}
