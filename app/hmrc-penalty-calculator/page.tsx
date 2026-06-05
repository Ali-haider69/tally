import type { Metadata } from "next";
import { PenaltyCalculator } from "@/components/calc/PenaltyCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";

const PATH = "/hmrc-penalty-calculator";

export const metadata: Metadata = pageMetadata({
  title: `HMRC Penalty Calculator – Late Self Assessment Penalties`,
  description:
    "Estimate HMRC Self Assessment penalties for filing or paying late, plus interest on the tax you owe. See how penalties escalate at 3, 6 and 12 months.",
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "What is the penalty for filing Self Assessment late?",
    answerText:
      "You get an immediate £100 penalty the day after the 31 January deadline, even if you owe no tax. After 3 months, daily penalties of £10 apply for up to 90 days (max £900). At 6 months and again at 12 months you're charged a further 5% of the tax due, or £300 if greater.",
    answer: (
      <p>
        An immediate <strong>£100</strong>, then <strong>£10/day</strong> from 3
        months (up to £900), plus <strong>5%</strong> of the tax (min £300) at 6
        and again at 12 months.
      </p>
    ),
  },
  {
    question: "What are the late payment penalties?",
    answerText:
      "Separately from filing penalties, you're charged 5% of the unpaid tax if it's still outstanding 30 days after the deadline, another 5% at 6 months, and a further 5% at 12 months. Interest also accrues daily on the overdue amount.",
    answer: (
      <p>
        On top of filing penalties: <strong>5%</strong> of unpaid tax at 30 days,
        again at 6 months, and again at 12 months — plus daily interest on the
        overdue tax.
      </p>
    ),
  },
  {
    question: "How is HMRC interest calculated?",
    answerText:
      "HMRC charges interest on late-paid tax at the Bank of England base rate plus 4%. It accrues daily from the due date until you pay. This calculator uses an approximate annual rate; check GOV.UK for the current figure.",
    answer: (
      <p>
        Interest is the Bank of England base rate <strong>+ 4%</strong>, accruing
        daily from the due date. This tool uses an approximate rate — check GOV.UK
        for the current one.
      </p>
    ),
  },
];

export default function PenaltyPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="HMRC Penalty Calculator"
      title={
        <>
          What will a <span className="text-brand">late tax return</span> cost
          you?
        </>
      }
      intro={
        <>
          Enter the tax you owe and how late you are to estimate your Self
          Assessment late-filing and late-payment penalties, plus interest on the
          outstanding tax.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">How the penalties stack up</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              HMRC penalties for Self Assessment fall into two separate streams,
              and they escalate the longer you leave it:
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Late filing:</strong> £100 immediately, daily penalties
                from 3 months, then 5% charges at 6 and 12 months.
              </li>
              <li>
                <strong>Late payment:</strong> 5% of the unpaid tax at 30 days, 6
                months and 12 months.
              </li>
              <li>
                <strong>Interest:</strong> charged daily on the tax until paid.
              </li>
            </ul>
            <p>
              If you have a reasonable excuse, you can appeal — but it&apos;s
              always cheaper to file on time, even if you can&apos;t pay yet.
            </p>
          </div>
        </>
      }
    >
      <PenaltyCalculator />
    </ToolPageLayout>
  );
}
