import Link from "next/link";
import { SALARY_AMOUNTS, salarySlug, liveTools, type Tool } from "@/lib/tools";
import { formatGBP } from "@/lib/calc";

// ---- Popular salary amount chips -> dynamic /salary/[amount]-after-tax ----
export function PopularSalaries({ activeAmount }: { activeAmount?: number }) {
  return (
    <section aria-labelledby="popular-salaries" className="mt-14">
      <h2 id="popular-salaries" className="text-2xl font-600">
        Popular salary amounts
      </h2>
      <p className="mt-2 max-w-2xl text-ink-soft">
        See a full take-home pay breakdown for common UK salaries.
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {SALARY_AMOUNTS.map((amount) => {
          const active = amount === activeAmount;
          return (
            <Link
              key={amount}
              href={salarySlug(amount)}
              className={`chip font-mono ${
                active
                  ? "border-brand bg-brand text-white hover:text-white"
                  : ""
              }`}
              aria-current={active ? "page" : undefined}
            >
              {formatGBP(amount)}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// ---- People also ask: <details> accordions (mirror FAQPage JSON-LD) ----
export interface Faq {
  question: string;
  answer: React.ReactNode; // rendered on page
  answerText: string; // plain text for JSON-LD
}

export function PeopleAlsoAsk({ faqs }: { faqs: Faq[] }) {
  return (
    <section aria-labelledby="people-also-ask" className="mt-14">
      <h2 id="people-also-ask" className="text-2xl font-600">
        People also ask
      </h2>
      <div className="mt-5 divide-y divide-line overflow-hidden rounded-lg border-[1.5px] border-line bg-surface">
        {faqs.map((faq, i) => (
          <details key={i} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-sans font-600 text-ink transition hover:bg-brand-soft/40">
              <span>{faq.question}</span>
              <svg
                className="chev h-5 w-5 shrink-0 text-brand transition-transform"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </summary>
            <div className="px-5 pb-5 text-[15px] leading-relaxed text-ink-soft">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

// ---- More UK tax calculators: internal links ----
export function MoreTools({
  exclude,
  limit = 6,
}: {
  exclude?: string;
  limit?: number;
}) {
  const tools = liveTools()
    .filter((t) => t.slug !== exclude)
    .slice(0, limit);
  return (
    <section aria-labelledby="more-tools" id="all-tools" className="mt-14">
      <h2 id="more-tools" className="text-2xl font-600">
        More UK tax calculators
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <ToolLinkCard key={t.slug} tool={t} />
        ))}
      </div>
    </section>
  );
}

function ToolLinkCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={tool.slug}
      className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-soft-lg"
    >
      <span className="text-xs font-600 uppercase tracking-wider text-gold">
        {tool.category}
      </span>
      <span className="mt-2 font-display text-lg font-600 text-ink group-hover:text-brand">
        {tool.name}
      </span>
      <span className="mt-1.5 text-sm leading-relaxed text-ink-soft">
        {tool.description}
      </span>
    </Link>
  );
}
