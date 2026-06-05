# Tally — Free UK Tax & Salary Calculators

A production-ready, SEO-optimised site of free UK accounting & tax calculators.
Next.js (App Router) + TypeScript + Tailwind. All maths runs client-side — no
backend, no database, no accounts.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (prerenders all pages)
npm start          # serve the production build
```

Sanity-check the tax maths:

```bash
npx tsx lib/calc.sanity.ts
```

## Where to change things (one place each)

| What | File |
| --- | --- |
| Brand name, domain, tagline, tax year label | `lib/site.ts` |
| **All** tax rates & thresholds (update once per tax year) | `lib/rates2025.ts` |
| Calculation logic (salary, VAT, sole-trader vs ltd) | `lib/calc.ts` |
| Tool registry (cards, nav, categories) + salary amount list | `lib/tools.ts` |
| Colours, fonts, radii | `tailwind.config.ts` + `app/globals.css` |

## Routes

- `/` — hub homepage with filterable tool grid
- `/uk-salary-calculator` — flagship salary calculator (the template)
- `/vat-calculator` — add/remove VAT
- `/self-employed-vs-limited-company` — structure comparison
- `/salary/<amount>-after-tax` — 12 prerendered salary landing pages
- `/sitemap.xml`, `/robots.txt` — generated from the tool + salary registries

## SEO

Every page ships a unique title, meta description, canonical URL, Open Graph
tags, JSON-LD (`WebApplication`/`FinanceApplication` on tools, `FAQPage` where
there's a Q&A block, `BreadcrumbList` on salary pages) and semantic HTML with a
single `<h1>`.

## Disclaimer

Independent tool, not affiliated with HMRC or the UK government. Figures use
2025/26 rates for England, Wales & Northern Ireland and are for guidance only.
