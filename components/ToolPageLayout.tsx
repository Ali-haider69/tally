import type { ReactNode } from "react";
import { ToolHero } from "./ToolHero";
import { Disclaimer } from "./Disclaimer";
import { PeopleAlsoAsk, MoreTools, type Faq } from "./SeoBlocks";
import { JsonLd } from "./JsonLd";
import { financeAppJsonLd, faqJsonLd } from "@/lib/seo";
import { toolBySlug } from "@/lib/tools";

// Standard scaffold for a tool page: JSON-LD + hero + calculator + disclaimer
// + explainer + People-also-ask + More tools. Metadata is exported separately
// from each page file (Next.js requires that).
export function ToolPageLayout({
  slug,
  eyebrow,
  title,
  intro,
  children,
  explainer,
  faqs,
}: {
  slug: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children: ReactNode; // the calculator
  explainer?: ReactNode;
  faqs: Faq[];
}) {
  const tool = toolBySlug(slug);
  return (
    <div className="container-page pb-10">
      {tool && (
        <JsonLd
          data={financeAppJsonLd({
            name: tool.name,
            description: tool.description,
            path: slug,
          })}
        />
      )}
      <JsonLd data={faqJsonLd(faqs)} />

      <ToolHero eyebrow={eyebrow} title={title} intro={intro} />

      <div className="mt-8">{children}</div>

      <Disclaimer />

      {explainer && <section className="mt-14 max-w-3xl">{explainer}</section>}

      <PeopleAlsoAsk faqs={faqs} />
      <MoreTools exclude={slug} />
    </div>
  );
}
