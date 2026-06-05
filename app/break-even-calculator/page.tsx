import type { Metadata } from "next";
import { BreakEvenCalculator } from "@/components/calc/BreakEvenCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import type { Faq } from "@/components/SeoBlocks";
import { pageMetadata } from "@/lib/seo";

const PATH = "/break-even-calculator";

export const metadata: Metadata = pageMetadata({
  title: `Break-Even Calculator – Units & Sales to Cover Your Costs`,
  description:
    "Find your break-even point: the number of units and the sales revenue you need to cover fixed and variable costs. Free for UK small businesses.",
  path: PATH,
});

const faqs: Faq[] = [
  {
    question: "How do you calculate the break-even point?",
    answerText:
      "Break-even units = fixed costs ÷ contribution per unit, where contribution per unit is the selling price minus the variable cost per unit. Multiply the units by the selling price to get the break-even sales revenue.",
    answer: (
      <p>
        <strong>Break-even units = fixed costs ÷ contribution per unit</strong>,
        where contribution = price − variable cost. Multiply units by price for
        the revenue figure.
      </p>
    ),
  },
  {
    question: "What is contribution per unit?",
    answerText:
      "Contribution per unit is the selling price of one unit minus its variable cost. It's the amount each sale 'contributes' towards covering your fixed costs and, once those are covered, towards profit.",
    answer: (
      <p>
        It&apos;s the selling price of one unit minus its variable cost — the
        amount each sale contributes towards fixed costs, then profit.
      </p>
    ),
  },
  {
    question: "What's the difference between fixed and variable costs?",
    answerText:
      "Fixed costs stay the same regardless of how much you sell — rent, salaries, insurance. Variable costs rise and fall with output — materials, packaging, payment fees. Break-even analysis depends on splitting your costs correctly between the two.",
    answer: (
      <p>
        <strong>Fixed costs</strong> don&apos;t change with sales (rent,
        salaries); <strong>variable costs</strong> rise with each unit (materials,
        fees). Splitting them correctly is key.
      </p>
    ),
  },
];

export default function BreakEvenPage() {
  return (
    <ToolPageLayout
      slug={PATH}
      eyebrow="Break-Even Calculator"
      title={
        <>
          When does your business <span className="text-brand">break even</span>?
        </>
      }
      intro={
        <>
          Enter your fixed costs, variable cost per unit and selling price to find
          exactly how many units — and how much revenue — you need to cover all
          your costs.
        </>
      }
      faqs={faqs}
      explainer={
        <>
          <h2 className="text-2xl font-600">Why break-even matters</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              The <strong>break-even point</strong> is where total revenue exactly
              equals total costs — below it you make a loss, above it you make a
              profit. Knowing it helps you set prices, plan sales targets and
              judge whether a product is viable.
            </p>
            <p>
              The key driver is <strong>contribution per unit</strong>. The higher
              it is, the fewer units you need to sell to cover your fixed costs.
            </p>
          </div>
        </>
      }
    >
      <BreakEvenCalculator />
    </ToolPageLayout>
  );
}
