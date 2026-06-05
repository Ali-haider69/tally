import type { Metadata } from "next";
import { LossReliefCalculator } from "@/components/calc/LossReliefCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/loss-relief-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Self-Employed Loss Relief Calculator ${TAX_YEAR}`,
  description: `See how a self-employed trading loss can be set against your other income to cut your ${TAX_YEAR} tax bill, and how much loss carries forward.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How does trading loss relief work?",
    answerText:
      "If your self-employment makes a loss, you can usually set it against your other income in the same tax year or the previous year (sideways relief), reducing the tax you owe. Any loss you can't use that way can be carried forward against future profits of the same trade.",
    answer: (
      <p>
        A trading loss can usually be set against your <strong>other income</strong>{" "}
        in the same or previous year (sideways relief), cutting your tax. Anything
        left over is <strong>carried forward</strong> against future profits of the
        same trade.
      </p>
    ),
  },
  {
    question: "Can I carry a loss forward?",
    answerText:
      "Yes. If a loss isn't fully relieved against other income, the unused part is carried forward automatically and set against the first available profits from the same trade in later years. It can only be used against that same trade, not other income.",
    answer: (
      <p>
        Yes — unused losses are carried forward and set against the next available
        profits of the <strong>same trade</strong>. They can&apos;t be used against
        unrelated income in future years.
      </p>
    ),
  },
  {
    question: "Is there a limit on sideways loss relief?",
    answerText:
      "There's a general cap on certain income tax reliefs of the greater of £50,000 or 25% of your adjusted total income. Most small traders fall well within this, but larger losses set against other income can be restricted. This calculator gives an indicative figure only.",
    answer: (
      <p>
        A general cap applies — the greater of <strong>£50,000</strong> or 25% of
        adjusted total income. Most small traders are well within it, but large
        claims can be restricted. This tool is indicative only.
      </p>
    ),
  },
];

export default function LossReliefPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Loss Relief Calculator"
      title={
        <>
          Turn a <span className="text-brand">trading loss</span> into a tax saving
        </>
      }
      intro={
        <>
          Enter your other income and your trading loss to see how much tax you
          could save by setting the loss sideways, and how much loss carries
          forward — for {TAX_YEAR}.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">How loss relief reduces your tax</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              When self-employment makes a loss, you don&apos;t simply lose that
              money for tax purposes. <strong>Sideways relief</strong> lets you
              deduct it from your other taxable income — say a salary or rental
              income — lowering the tax due on that income.
            </p>
            <p>
              The saving depends on your <strong>marginal rate</strong>: a loss
              that takes income out of the 40% band saves more than one in the 20%
              band. Whatever you can&apos;t use is carried forward.
            </p>
          </div>
        </>
      }
    >
      <LossReliefCalculator />
    </ToolPageLayout>
  );
}
