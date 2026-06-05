import type { Metadata } from "next";
import { CompanyFilingCalculator } from "@/components/calc/CompanyFilingCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";

const PATH = "/company-filing-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Company Filing Deadline Calculator – Companies House & HMRC`,
  description:
    "Work out your limited company's filing deadlines from your incorporation date — first accounts, confirmation statement, Corporation Tax return and payment.",
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "When are my first company accounts due?",
    answerText:
      "A private limited company's first annual accounts are due at Companies House 21 months after the date of incorporation. After the first year, accounts are due 9 months after the company's accounting reference date (ARD).",
    answer: (
      <p>
        First accounts are due <strong>21 months after incorporation</strong>.
        After year one, accounts are due <strong>9 months after the ARD</strong>{" "}
        (accounting reference date).
      </p>
    ),
  },
  {
    question: "When is Corporation Tax due?",
    answerText:
      "Corporation Tax must be paid 9 months and 1 day after the end of your accounting period. The Corporation Tax return (CT600) itself is due 12 months after the end of the accounting period — so the payment is due before the return.",
    answer: (
      <p>
        Payment is due <strong>9 months and 1 day</strong> after the accounting
        period ends; the CT600 return is due <strong>12 months</strong> after —
        so you pay before you file.
      </p>
    ),
  },
  {
    question: "What is an accounting reference date (ARD)?",
    answerText:
      "The ARD is the date your financial year ends. By default it's the last day of the month in which your company was incorporated, set on the first anniversary. You can change it, but the default determines your first deadlines.",
    answer: (
      <p>
        The <strong>ARD</strong> is your financial year-end. By default it&apos;s
        the last day of the month of your first incorporation anniversary, and it
        drives your filing deadlines.
      </p>
    ),
  },
];

export default function CompanyFilingPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Company Filing Deadlines"
      title={
        <>
          Never miss a <span className="text-brand">filing deadline</span>
        </>
      }
      intro={
        <>
          Enter your incorporation date to map out your limited company&apos;s key
          Companies House and HMRC deadlines — first accounts, confirmation
          statement, Corporation Tax return and payment.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Your company&apos;s key dates</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              A new limited company has several recurring obligations. Missing them
              triggers automatic penalties, so it&apos;s worth setting reminders
              from day one:
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Annual accounts</strong> to Companies House.
              </li>
              <li>
                <strong>Confirmation statement</strong> confirming company details
                each year.
              </li>
              <li>
                <strong>Corporation Tax return and payment</strong> to HMRC.
              </li>
            </ul>
            <p>
              Dates here assume the default accounting reference date — if
              you&apos;ve changed yours, adjust accordingly.
            </p>
          </div>
        </>
      }
    >
      <CompanyFilingCalculator />
    </ToolPageLayout>
  );
}
