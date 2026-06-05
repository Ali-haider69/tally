import Link from "next/link";
import type { Metadata } from "next";
import { ToolGrid } from "@/components/ToolGrid";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";
import { liveTools } from "@/lib/tools";
import { TAX_YEAR } from "@/lib/rates2025";

export const metadata: Metadata = pageMetadata({
  title: `${SITE.name} – Free UK Tax & Salary Calculators ${TAX_YEAR}`,
  description: `Free, independent UK tax calculators: take-home salary, VAT, sole trader vs limited company and more. No sign-up, no tracking — updated for ${TAX_YEAR}.`,
  path: "/",
});

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.blurb,
  publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
};

export default function HomePage() {
  return (
    <div className="container-page">
      <JsonLd data={websiteJsonLd} />

      {/* ---- Hero ---- */}
      <section className="grid gap-10 pt-14 md:grid-cols-[1.25fr_1fr] md:items-center md:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-line bg-surface px-3 py-1 font-sans text-xs font-600 uppercase tracking-wider text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {TAX_YEAR} rates · England, Wales &amp; NI
          </span>
          <h1 className="mt-5 font-display text-4xl font-600 leading-[1.05] tracking-tight md:text-6xl">
            UK tax, worked out{" "}
            <span className="text-brand">in plain numbers</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            A free suite of UK accounting &amp; tax calculators — take-home pay,
            VAT, and business structure. No sign-up, no tracking, just clear
            figures you can trust.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/uk-salary-calculator" className="btn-primary">
              Salary calculator
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link
              href="#all-tools"
              className="inline-flex items-center justify-center rounded-md border-[1.5px] border-line bg-surface px-5 py-3 font-sans font-600 text-ink transition hover:border-brand hover:text-brand"
            >
              Browse all tools
            </Link>
          </div>
        </div>

        {/* Decorative ledger card */}
        <div className="card relative overflow-hidden p-7">
          <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[80px] bg-brand-soft" />
          <span className="relative font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
            Example · £35,000 salary
          </span>
          <div className="relative mt-3 font-display text-4xl font-600 text-brand">
            £28,720<span className="text-xl text-ink-soft"> /yr take-home</span>
          </div>
          <dl className="relative mt-6 space-y-3 font-mono text-sm">
            {[
              ["Gross", "£35,000"],
              ["Income tax", "– £4,486"],
              ["National Insurance", "– £1,794"],
              ["Take-home", "£28,720"],
            ].map(([k, val], i) => (
              <div
                key={k}
                className={`flex justify-between ${
                  i === 3 ? "border-t border-line pt-3 font-600 text-ink" : "text-ink-soft"
                }`}
              >
                <dt>{k}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- Mission ---- */}
      <section className="mt-20 rounded-xl border-[1.5px] border-line bg-surface p-8 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-center">
          <h2 className="font-display text-2xl font-600 leading-snug md:text-3xl">
            Tax tools that are{" "}
            <span className="text-brand">free, fast and honest</span>.
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            Most &ldquo;free&rdquo; calculators bury you in adverts or harvest
            your email. {SITE.name} does neither. Every calculation runs in your
            browser, nothing is stored, and we keep the {TAX_YEAR} rates in one
            place so the numbers are always current. We&apos;re independent — not
            affiliated with HMRC — so our only job is getting your figures right.
          </p>
        </div>
      </section>

      {/* ---- Tool grid ---- */}
      <section className="mt-20 scroll-mt-20" id="all-tools">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-3xl font-600">All calculators</h2>
          <p className="max-w-2xl text-ink-soft">
            Filter by category. {liveTools().length} live now, more on the way.
          </p>
        </div>
        <div className="mt-8">
          <ToolGrid />
        </div>
      </section>

      {/* ---- Independence note ---- */}
      <section className="mt-20 mb-4 rounded-xl bg-brand-soft/50 p-8 text-center">
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-soft">
          <strong className="text-ink">A note on independence.</strong>{" "}
          {SITE.name} is a free, independent project and is not affiliated with,
          nor endorsed by, HMRC or the UK government. All figures are estimates
          for guidance only — for advice on your situation, speak to a qualified
          accountant. Official rates:{" "}
          <a
            href={absoluteUrl("/uk-salary-calculator")}
            className="font-600 text-brand underline underline-offset-2"
          >
            see our salary calculator
          </a>
          .
        </p>
      </section>
    </div>
  );
}
