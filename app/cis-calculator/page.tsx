import type { Metadata } from "next";
import { CisCalculator } from "@/components/calc/CisCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/cis-calculator";

export const metadata: Metadata = pageMetadata({
  title: `CIS Calculator ${TAX_YEAR} – Construction Industry Scheme Deductions`,
  description: `Calculate CIS deductions for ${TAX_YEAR}. Work out the deduction on a subcontractor payment at 20%, 30% or 0% after materials, and the net amount paid.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How are CIS deductions calculated?",
    answerText:
      "Under the Construction Industry Scheme, a contractor deducts tax from the labour portion of a subcontractor's payment — never from materials. The rate is 20% for registered subcontractors, 30% if unregistered or unverified, and 0% for those with gross payment status.",
    answer: (
      <p>
        A contractor deducts tax from the <strong>labour element only</strong> —
        never materials. The rate is <strong>20%</strong> if registered,{" "}
        <strong>30%</strong> if unregistered, and <strong>0%</strong> with gross
        payment status.
      </p>
    ),
  },
  {
    question: "Are materials included in CIS deductions?",
    answerText:
      "No. The cost of materials the subcontractor paid for is excluded before the deduction is worked out. Only the labour element is subject to CIS, so it's important to itemise materials separately on the invoice.",
    answer: (
      <p>
        No — materials are <strong>excluded</strong> before the deduction. Only
        labour is subject to CIS, so always itemise materials separately on the
        invoice.
      </p>
    ),
  },
  {
    question: "What happens to the CIS deduction?",
    answerText:
      "The contractor pays the deduction to HMRC on the subcontractor's behalf. It counts as an advance payment towards the subcontractor's income tax and National Insurance, and is reconciled through their Self Assessment or, for companies, their payroll/CIS returns.",
    answer: (
      <p>
        The contractor pays it to HMRC as an advance towards the
        subcontractor&apos;s tax and NI, reconciled through Self Assessment (or a
        company&apos;s CIS returns).
      </p>
    ),
  },
];

export default function CisPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="CIS Calculator"
      title={
        <>
          Work out your <span className="text-brand">CIS deduction</span>
        </>
      }
      intro={
        <>
          Enter a gross payment and materials cost to see the Construction
          Industry Scheme deduction and net pay for {TAX_YEAR}, whether
          you&apos;re registered, unregistered or have gross payment status.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Understanding the CIS</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              The <strong>Construction Industry Scheme</strong> requires
              contractors to deduct money from subcontractors&apos; payments and
              pass it to HMRC. It applies to most construction work in the UK.
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Registered (20%):</strong> the standard rate for verified
                subcontractors.
              </li>
              <li>
                <strong>Unregistered (30%):</strong> the higher rate when HMRC
                can&apos;t verify the subcontractor.
              </li>
              <li>
                <strong>Gross (0%):</strong> for subcontractors approved to be
                paid in full and settle their own tax.
              </li>
            </ul>
          </div>
        </>
      }
    >
      <CisCalculator />
    </ToolPageLayout>
  );
}
