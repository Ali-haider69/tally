import { SITE } from "@/lib/site";

export function Disclaimer() {
  return (
    <aside
      className="card mt-10 border-line/80 bg-brand-soft/40 p-5"
      role="note"
      aria-label="Disclaimer"
    >
      <div className="flex gap-3">
        <span
          aria-hidden
          className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-700 text-white"
        >
          i
        </span>
        <p className="text-sm leading-relaxed text-ink-soft">
          <strong className="text-ink">Independent guidance only.</strong>{" "}
          {SITE.name} is not affiliated with HMRC or the UK government. Figures
          use {SITE.taxYear} rates for {SITE.region} and are estimates — they
          ignore student loans, benefits in kind and personal circumstances.
          Always confirm with a qualified accountant. See the official{" "}
          <a
            href="https://www.gov.uk/income-tax-rates"
            target="_blank"
            rel="noopener noreferrer"
            className="font-500 text-brand underline underline-offset-2"
          >
            Income Tax
          </a>{" "}
          and{" "}
          <a
            href="https://www.gov.uk/national-insurance-rates-letters"
            target="_blank"
            rel="noopener noreferrer"
            className="font-500 text-brand underline underline-offset-2"
          >
            National Insurance
          </a>{" "}
          rates on GOV.UK.
        </p>
      </div>
    </aside>
  );
}
