import type { Metadata } from "next";
import { AmortisationCalculator } from "@/components/calc/AmortisationCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";

const PATH = "/lease-amortisation-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Lease & Loan Amortisation Calculator – Full Schedule`,
  description:
    "Generate an amortisation schedule for a loan or lease. See the periodic payment, total interest and a period-by-period breakdown of principal and balance.",
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "What is an amortisation schedule?",
    answerText:
      "An amortisation schedule shows how each loan or lease payment is split between interest and principal over the life of the agreement, along with the remaining balance after every payment. Early payments are mostly interest; later payments are mostly principal.",
    answer: (
      <p>
        It shows how each payment splits between <strong>interest</strong> and{" "}
        <strong>principal</strong>, plus the remaining balance after each one.
        Early payments are mostly interest; later ones mostly principal.
      </p>
    ),
  },
  {
    question: "How is the periodic payment calculated?",
    answerText:
      "The payment uses the standard amortisation formula: P × i ÷ (1 − (1 + i)^−n), where P is the principal, i is the periodic interest rate (annual rate divided by the number of periods per year) and n is the total number of payments. The calculator does this automatically.",
    answer: (
      <p>
        It uses the standard formula{" "}
        <span className="font-mono">P·i ÷ (1 − (1+i)⁻ⁿ)</span>, where i is the
        periodic rate and n the number of payments — handled for you above.
      </p>
    ),
  },
  {
    question: "Does this work for FRS 102 and IFRS 16 leases?",
    answerText:
      "The schedule produced here is the effective-interest amortisation used to unwind a lease liability under both FRS 102 and IFRS 16. You'd typically use the lease's interest rate implicit in the lease (or incremental borrowing rate) as the annual rate. Always confirm the accounting treatment with your accountant.",
    answer: (
      <p>
        Yes — this is the effective-interest amortisation used to unwind a lease
        liability under <strong>FRS 102</strong> and <strong>IFRS 16</strong>. Use
        the implicit or incremental borrowing rate, and confirm treatment with your
        accountant.
      </p>
    ),
  },
];

export default function AmortisationPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Amortisation Calculator"
      title={
        <>
          Build a full <span className="text-brand">amortisation schedule</span>
        </>
      }
      intro={
        <>
          Enter a loan or lease principal, interest rate, term and payment
          frequency to see the periodic payment, total interest, and a complete
          period-by-period breakdown.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Reading the schedule</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              Each row of the schedule represents one payment. The{" "}
              <strong>interest</strong> column is the period&apos;s interest on the
              outstanding balance; the <strong>principal</strong> column is the
              part that actually reduces what you owe; and the{" "}
              <strong>balance</strong> is what remains afterwards.
            </p>
            <p>
              Because interest is charged on a shrinking balance, the split shifts
              over time — useful for accounting entries, budgeting, and comparing
              finance deals.
            </p>
          </div>
        </>
      }
    >
      <AmortisationCalculator />
    </ToolPageLayout>
  );
}
