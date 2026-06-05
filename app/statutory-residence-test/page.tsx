import type { Metadata } from "next";
import { ResidenceTestCalculator } from "@/components/calc/ResidenceTestCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";

const PATH = "/statutory-residence-test";

export const metadata: Metadata = pageMetadata({
  title: `Statutory Residence Test Calculator – Am I UK Tax Resident?`,
  description:
    "Check whether you're likely UK tax resident using the Statutory Residence Test — the automatic overseas, automatic UK and sufficient-ties tests.",
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How do I know if I'm UK tax resident?",
    answerText:
      "The Statutory Residence Test works through three stages. The automatic overseas test can make you non-resident (e.g. fewer than 16 days in the UK). The automatic UK test can make you resident (e.g. 183+ days). If neither applies, the sufficient-ties test compares your days in the UK against how many UK 'ties' you have.",
    answer: (
      <p>
        The test runs in stages: the <strong>automatic overseas test</strong>,
        the <strong>automatic UK test</strong> (183+ days = resident), and finally
        the <strong>sufficient-ties test</strong> comparing days against UK ties.
      </p>
    ),
  },
  {
    question: "What are the UK ties?",
    answerText:
      "There are five ties: a family tie (UK spouse/partner or minor children), an accommodation tie, a work tie (40+ days working in the UK), a 90-day tie (90+ days in the UK in either of the previous two years), and — for leavers only — a country tie (UK is where you spent most days).",
    answer: (
      <p>
        Five ties: <strong>family</strong>, <strong>accommodation</strong>,{" "}
        <strong>work</strong> (40+ days), <strong>90-day</strong>, and (leavers
        only) <strong>country</strong>.
      </p>
    ),
  },
  {
    question: "How many days can I spend in the UK without being resident?",
    answerText:
      "It depends on your ties and whether you were recently resident. A leaver with 4 ties can become resident with as few as 16–45 days, while an arriver with no ties may spend up to 182 days. The calculator works out the threshold for your situation.",
    answer: (
      <p>
        It depends on your ties and recent residence. A leaver with 4 ties can be
        caught at <strong>16–45 days</strong>; an arriver with no ties may have up
        to <strong>182 days</strong>. The calculator finds your threshold.
      </p>
    ),
  },
];

export default function ResidencePage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Statutory Residence Test"
      title={
        <>
          Are you <span className="text-brand">UK tax resident</span>?
        </>
      }
      intro={
        <>
          Answer a few questions about your days in the UK and your ties to get an
          indication of your residency status under HMRC&apos;s Statutory
          Residence Test.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">How the test works</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              Your UK tax residence determines whether you&apos;re taxed on your
              worldwide income or just your UK income. The{" "}
              <strong>Statutory Residence Test (SRT)</strong> decides it through a
              fixed order of tests:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <strong>Automatic overseas test</strong> — very few UK days makes
                you non-resident.
              </li>
              <li>
                <strong>Automatic UK test</strong> — 183+ days makes you resident.
              </li>
              <li>
                <strong>Sufficient-ties test</strong> — weighs your UK days against
                your ties.
              </li>
            </ol>
            <p>
              The SRT has many nuances (split years, deeming rules, day-counting
              definitions). Treat this as a guide and check the detail on GOV.UK.
            </p>
          </div>
        </>
      }
    >
      <ResidenceTestCalculator />
    </ToolPageLayout>
  );
}
