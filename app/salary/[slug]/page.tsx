import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SalaryCalculator } from "@/components/SalaryCalculator";
import { ToolHero } from "@/components/ToolHero";
import { Disclaimer } from "@/components/Disclaimer";
import {
  PopularSalaries,
  PeopleAlsoAsk,
  MoreTools,
} from "@/components/SeoBlocks";
import { salaryFaqs } from "@/components/salaryFaqs";
import { JsonLd } from "@/components/JsonLd";
import {
  pageMetadata,
  financeAppJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";
import { SALARY_AMOUNTS, salarySlug } from "@/lib/tools";
import { calcSalary, formatGBP } from "@/lib/calc";
import { TAX_YEAR } from "@/lib/rates2025";

// Only the listed salaries get a page; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return SALARY_AMOUNTS.map((amount) => ({ slug: `${amount}-after-tax` }));
}

// Parse "<amount>-after-tax" -> amount, validating against the allow-list.
function parseAmount(slug: string): number | null {
  const match = /^(\d+)-after-tax$/.exec(slug);
  if (!match) return null;
  const amount = parseInt(match[1], 10);
  return (SALARY_AMOUNTS as readonly number[]).includes(amount) ? amount : null;
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const amount = parseAmount(params.slug);
  if (amount === null) return {};
  const { net } = calcSalary(amount, 0);
  return pageMetadata({
    title: `${formatGBP(amount)} After Tax – Take-Home Pay ${TAX_YEAR}`,
    description: `${formatGBP(
      amount
    )} salary after tax is about ${formatGBP(
      net
    )} take-home for ${TAX_YEAR}. See the full income tax, National Insurance and pension breakdown.`,
    path: salarySlug(amount),
  });
}

export default function SalaryAmountPage({
  params,
}: {
  params: { slug: string };
}) {
  const amount = parseAmount(params.slug);
  if (amount === null) notFound();

  const path = salarySlug(amount);
  const r = calcSalary(amount, 0);
  const faqs = salaryFaqs(amount);

  return (
    <div className="container-page pb-10">
      <JsonLd
        data={financeAppJsonLd({
          name: `${formatGBP(amount)} After Tax Calculator`,
          description: `Take-home pay breakdown for a ${formatGBP(
            amount
          )} salary in ${TAX_YEAR}.`,
          path,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Salary Calculator", path: "/uk-salary-calculator" },
          { name: `${formatGBP(amount)} after tax`, path },
        ])}
      />

      {/* Breadcrumb */}
      <nav
        className="pt-8 text-sm text-ink-soft"
        aria-label="Breadcrumb"
      >
        <Link href="/uk-salary-calculator" className="hover:text-brand">
          Salary calculator
        </Link>{" "}
        <span aria-hidden>/</span>{" "}
        <span className="text-ink">{formatGBP(amount)} after tax</span>
      </nav>

      <ToolHero
        eyebrow={`${formatGBP(amount)} after tax`}
        title={
          <>
            {formatGBP(amount)} after tax is{" "}
            <span className="text-brand">{formatGBP(r.net)}</span> take-home
          </>
        }
        intro={
          <>
            A {formatGBP(amount)} gross salary leaves about{" "}
            <strong>{formatGBP(r.net / 12)}</strong> a month after income tax and
            National Insurance ({TAX_YEAR}, England/Wales/NI). Adjust your
            pension below to see how it changes.
          </>
        }
      />

      <div className="mt-8">
        <SalaryCalculator defaultGross={amount} defaultPension={0} />
      </div>

      <Disclaimer />

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-600">
          The breakdown for {formatGBP(amount)}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          On a {formatGBP(amount)} salary you keep{" "}
          <strong>{formatGBP(r.net)}</strong> a year — that&apos;s{" "}
          {formatGBP(r.tax)} in income tax and {formatGBP(r.ni)} in employee
          National Insurance. Your tax-free personal allowance is{" "}
          {formatGBP(r.pa)}. Use a different figure? Try a{" "}
          <Link
            href="/uk-salary-calculator"
            className="font-500 text-brand underline underline-offset-2"
          >
            custom amount
          </Link>
          .
        </p>
      </section>

      <PopularSalaries activeAmount={amount} />
      <PeopleAlsoAsk faqs={faqs} />
      <MoreTools exclude="/uk-salary-calculator" />
    </div>
  );
}
