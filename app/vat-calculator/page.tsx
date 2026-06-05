import type { Metadata } from "next";
import { VatCalculator } from "@/components/VatCalculator";
import { ToolHero } from "@/components/ToolHero";
import { Disclaimer } from "@/components/Disclaimer";
import { PeopleAlsoAsk, MoreTools, type Faq } from "@/components/SeoBlocks";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, financeAppJsonLd, faqJsonLd } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/vat-calculator";

export const metadata: Metadata = pageMetadata({
  title: `UK VAT Calculator – Add or Remove 20% VAT`,
  description: `Free UK VAT calculator. Add or remove 20% (or 5%) VAT from any amount and see net, VAT and gross figures instantly. Updated for ${TAX_YEAR}.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How do I add 20% VAT to a price?",
    answerText:
      "Multiply the net (ex-VAT) amount by 1.20. For example, £100 + 20% VAT = £120. The VAT element is £20. Use the 'Add VAT' mode above and the calculator does it for you.",
    answer: (
      <p>
        Multiply the net (ex-VAT) amount by <strong>1.20</strong>. For example,
        £100 + 20% VAT = <strong>£120</strong>, of which £20 is VAT. Use{" "}
        <em>Add VAT</em> mode above.
      </p>
    ),
  },
  {
    question: "How do I remove VAT from a gross price?",
    answerText:
      "Divide the gross (inc-VAT) amount by 1.20 to get the net price. For example, £120 ÷ 1.20 = £100 net, leaving £20 of VAT. Switch to 'Remove VAT' mode above.",
    answer: (
      <p>
        Divide the gross (inc-VAT) amount by <strong>1.20</strong>. For example,
        £120 ÷ 1.20 = <strong>£100</strong> net, leaving £20 of VAT. Switch to{" "}
        <em>Remove VAT</em> mode above.
      </p>
    ),
  },
  {
    question: "What is the current UK VAT rate?",
    answerText:
      "The standard UK VAT rate is 20%. A reduced rate of 5% applies to things like domestic energy and children's car seats, and some goods (most food, children's clothes, books) are zero-rated at 0%.",
    answer: (
      <p>
        The standard UK VAT rate is <strong>20%</strong>. A{" "}
        <strong>5%</strong> reduced rate applies to items like domestic energy,
        and many essentials (most food, children&apos;s clothes, books) are{" "}
        <strong>zero-rated</strong> at 0%.
      </p>
    ),
  },
  {
    question: "When do I need to register for VAT?",
    answerText:
      "You must register for UK VAT if your VAT-taxable turnover goes over £90,000 in any rolling 12-month period, or if you expect to exceed it in the next 30 days. You can also register voluntarily below the threshold.",
    answer: (
      <p>
        You must register if your VAT-taxable turnover exceeds{" "}
        <strong>£90,000</strong> in any rolling 12-month period (or you expect to
        within 30 days). You can also register voluntarily below that.
      </p>
    ),
  },
];

export default function VatCalculatorPage() {
  return (
    <div className="container-page pb-10">
      <JsonLd
        data={financeAppJsonLd({
          name: "UK VAT Calculator",
          description:
            "Add or remove UK VAT (20% or 5%) from any amount and see the net, VAT and gross figures.",
          path: PATH,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <ToolHero
        eyebrow="UK VAT Calculator"
        title={
          <>
            Add or remove <span className="text-brand">VAT</span> in a click
          </>
        }
        intro={
          <>
            Enter any amount to add or strip out UK VAT at 20%, 5% or 0%. See the
            net, VAT and gross figures update instantly — perfect for invoices
            and quotes.
          </>
        }
      />

      <div className="mt-8">
        <VatCalculator />
      </div>

      <Disclaimer />

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-600">How the VAT calculation works</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            VAT (Value Added Tax) is a tax added to most goods and services in
            the UK. The <strong>net</strong> price is the amount before VAT, the{" "}
            <strong>VAT</strong> is the tax itself, and the{" "}
            <strong>gross</strong> price is what the customer pays.
          </p>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong>To add VAT:</strong> net × (1 + rate). At 20%, multiply by
              1.20.
            </li>
            <li>
              <strong>To remove VAT:</strong> gross ÷ (1 + rate). At 20%, divide
              by 1.20.
            </li>
          </ul>
        </div>
      </section>

      <PeopleAlsoAsk faqs={faqs} />
      <MoreTools exclude={PATH} />
    </div>
  );
}
