import type { Metadata } from "next";
import { InvoiceGenerator } from "@/components/calc/InvoiceGenerator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";

const PATH = "/invoice-generator";

export const metadata: Metadata = pageMetadata({
  title: `Free VAT Invoice Generator – Download a PDF Invoice`,
  description:
    "Create and download a clean, VAT-ready PDF invoice in seconds. Add your line items and VAT rate — everything stays in your browser, nothing is uploaded.",
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "Is this invoice generator free?",
    answerText:
      "Yes, completely free with no sign-up. You can create and download as many PDF invoices as you like. Everything runs in your browser, so your business and client details are never uploaded to a server.",
    answer: (
      <p>
        Yes — completely free, no sign-up, unlimited invoices. Everything runs in
        your browser, so your details are <strong>never uploaded</strong>.
      </p>
    ),
  },
  {
    question: "What needs to be on a VAT invoice?",
    answerText:
      "A valid VAT invoice should show your business name and address, your VAT registration number, a unique invoice number, the date, the customer's details, a description of the goods or services, the net amount, the VAT rate and amount, and the total. This generator includes all of these fields.",
    answer: (
      <p>
        It should include your name, address and <strong>VAT number</strong>, a
        unique invoice number, the date, the customer&apos;s details, line
        descriptions, the net, the VAT rate and amount, and the total.
      </p>
    ),
  },
  {
    question: "Do I have to charge VAT on my invoices?",
    answerText:
      "Only if you're VAT-registered. Registration is compulsory once your taxable turnover exceeds £90,000 in a rolling 12-month period, but you can register voluntarily below that. If you're not registered, set the VAT rate to 0% / None.",
    answer: (
      <p>
        Only if you&apos;re VAT-registered (compulsory above{" "}
        <strong>£90,000</strong> turnover). If you&apos;re not registered, set the
        VAT rate to <strong>0% / None</strong>.
      </p>
    ),
  },
];

export default function InvoicePage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="VAT Invoice Generator"
      title={
        <>
          Create a <span className="text-brand">VAT invoice</span> in seconds
        </>
      }
      intro={
        <>
          Fill in your business and client details, add your line items, choose a
          VAT rate, and download a clean PDF invoice. Nothing leaves your browser.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Private, professional invoices</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              Unlike many online invoice tools, this generator does all its work{" "}
              <strong>on your device</strong>. Your business and client
              information, line items and totals are never sent anywhere — the PDF
              is built locally and downloaded straight to your computer.
            </p>
            <p>
              It includes everything a valid UK VAT invoice needs, with VAT
              calculated automatically at 20%, 5% or 0%. Add as many line items as
              you need and the subtotal, VAT and total update live.
            </p>
          </div>
        </>
      }
    >
      <InvoiceGenerator />
    </ToolPageLayout>
  );
}
