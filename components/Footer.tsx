import Link from "next/link";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";
import { liveTools, SALARY_AMOUNTS, salarySlug } from "@/lib/tools";
import { formatGBP } from "@/lib/calc";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo inverted />
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {SITE.blurb}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-white/40">
            Independent &amp; not affiliated with HMRC or the UK government.
            Figures are estimates for {SITE.region} ({SITE.taxYear}) and are for
            guidance only.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-600 uppercase tracking-wider text-white">
            Calculators
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {liveTools()
              .slice(0, 8)
              .map((t) => (
              <li key={t.slug}>
                <Link
                  href={t.slug}
                  className="text-white/60 transition hover:text-white"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-600 uppercase tracking-wider text-white">
            Popular salaries
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {SALARY_AMOUNTS.slice(0, 8).map((amount) => (
              <li key={amount}>
                <Link
                  href={salarySlug(amount)}
                  className="font-mono text-white/60 transition hover:text-white"
                >
                  {formatGBP(amount)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {SITE.name}. Built for UK taxpayers. Tax year {SITE.taxYear}.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.gov.uk/income-tax-rates"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GOV.UK Income Tax
            </a>
            <a
              href="https://www.gov.uk/national-insurance-rates-letters"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GOV.UK National Insurance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
