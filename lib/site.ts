// Central brand / site config. Change the name, domain, or tax year here once
// and it propagates everywhere (titles, metadata, footer, JSON-LD, sitemap).

export const SITE = {
  name: "Tally",
  tagline: "Free UK tax & accounting calculators",
  // Production domain (no trailing slash). Used for canonical URLs, OG, sitemap.
  url: "https://tally.tax",
  // Letter shown in the rounded logo square.
  logoLetter: "T",
  taxYear: "2025/26",
  region: "England, Wales & Northern Ireland",
  blurb:
    "Tally is an independent suite of free UK tax calculators. No sign-up, no tracking, no nonsense — just clear take-home pay, VAT and business figures you can trust.",
  twitter: "@tallytax",
} as const;

// Absolute URL helper for canonicals / OG / sitemap.
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${clean === "/" ? "" : clean}`;
}
