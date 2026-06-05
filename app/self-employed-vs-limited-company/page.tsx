import type { Metadata } from "next";
import { ComparisonCalculator } from "@/components/ComparisonCalculator";
import { ToolHero } from "@/components/ToolHero";
import { Disclaimer } from "@/components/Disclaimer";
import { PeopleAlsoAsk, MoreTools, type Faq } from "@/components/SeoBlocks";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, financeAppJsonLd, faqJsonLd } from "@/lib/seo";
import { TAX_YEAR } from "@/lib/rates2025";

const PATH = "/self-employed-vs-limited-company";

export const metadata: Metadata = pageMetadata({
  title: `Sole Trader vs Limited Company Calculator ${TAX_YEAR}`,
  description: `Compare take-home pay as a sole trader vs a limited company for ${TAX_YEAR}. See income tax, National Insurance, Corporation Tax and dividend tax side by side.`,
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "Is a limited company more tax-efficient than being a sole trader?",
    answerText:
      "Often, but not always. A limited company can pay a small salary plus dividends, which usually attracts less National Insurance than self-employment — the advantage tends to grow with profit. Below roughly £30,000 profit the savings are small and may not justify the extra admin, accountancy fees and filing duties.",
    answer: (
      <p>
        Often, but not always. A company can pay a small salary plus dividends,
        which usually attracts less National Insurance than self-employment, and
        the advantage tends to grow with profit. Below roughly{" "}
        <strong>£30,000</strong> profit the savings are small and may not justify
        the extra admin, accountancy fees and filing duties.
      </p>
    ),
  },
  {
    question: "How is a sole trader taxed?",
    answerText:
      "A sole trader pays income tax on their profits using the normal bands (20%, 40%, 45%) after the personal allowance, plus Class 4 National Insurance at 6% between £12,570 and £50,270 and 2% above. There's no separation between you and the business — the profit is your income.",
    answer: (
      <p>
        A sole trader pays income tax on profits at the normal bands (20/40/45%)
        after the personal allowance, plus <strong>Class 4 NI</strong> at 6%
        between £12,570–£50,270 and 2% above. The profit is simply your income.
      </p>
    ),
  },
  {
    question: "How does a limited company owner get paid?",
    answerText:
      "Typically a director takes a small salary (often up to the £12,570 personal allowance) and the rest as dividends. The company pays Corporation Tax (19%–25%) on its profit first, then dividends are taxed personally at 8.75%, 33.75% or 39.35% after a £500 dividend allowance.",
    answer: (
      <p>
        Typically a director takes a small <strong>salary</strong> (often up to
        the £12,570 personal allowance) and the rest as{" "}
        <strong>dividends</strong>. The company pays Corporation Tax (19–25%)
        first, then dividends are taxed at 8.75/33.75/39.35% after a £500
        allowance.
      </p>
    ),
  },
  {
    question: "What assumptions does this calculator make?",
    answerText:
      "It assumes a director's salary set to the personal allowance with the remaining profit taken as dividends, 2025/26 rates for England/Wales/NI, employer NI at 15% above £5,000, Corporation Tax with marginal relief, and no other income, reliefs, pension contributions or expenses. It's a guide — your accountant can optimise further.",
    answer: (
      <p>
        It assumes a director&apos;s salary set to the personal allowance with
        remaining profit taken as dividends, {TAX_YEAR} rates for
        England/Wales/NI, employer NI at 15% above £5,000, Corporation Tax with
        marginal relief, and no other income, reliefs or pension contributions.
        It&apos;s a guide — an accountant can optimise further.
      </p>
    ),
  },
];

export default function ComparisonPage() {
  return (
    <div className="container-page pb-10">
      <JsonLd
        data={financeAppJsonLd({
          name: "Sole Trader vs Limited Company Calculator",
          description:
            "Compare take-home pay as a sole trader versus a limited company at any profit level.",
          path: PATH,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <ToolHero
        eyebrow="Sole Trader vs Limited Company"
        title={
          <>
            Sole trader or{" "}
            <span className="text-brand">limited company</span>?
          </>
        }
        intro={
          <>
            Compare your real take-home pay under both structures at any profit
            level. We model income tax, National Insurance, Corporation Tax and
            dividend tax for {TAX_YEAR} so you can see which keeps more.
          </>
        }
      />

      <div className="mt-8">
        <ComparisonCalculator defaultProfit={60000} />
      </div>

      <Disclaimer />

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-600">Which structure should you choose?</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            Tax is only part of the decision. A{" "}
            <strong>limited company</strong> offers limited liability and can be
            more tax-efficient at higher profits, but brings extra
            responsibilities: annual accounts, a Corporation Tax return,
            confirmation statements and usually higher accountancy fees.
          </p>
          <p>
            A <strong>sole trader</strong> setup is simpler and cheaper to run,
            with a single Self Assessment each year — often the better choice at
            lower profits or when starting out. The calculator above shows the
            pure tax difference; weigh that against admin, privacy and your plans
            to reinvest profit.
          </p>
        </div>
      </section>

      <PeopleAlsoAsk faqs={faqs} />
      <MoreTools exclude={PATH} />
    </div>
  );
}
