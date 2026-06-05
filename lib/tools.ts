// Single source of truth for every calculator on the site. The homepage grid,
// footer links, "more tools" SEO blocks and sitemap all read from here.

export type ToolCategory = "Payroll" | "Planning" | "Compliance" | "Finance";

export interface Tool {
  slug: string; // route path
  title: string; // short card title
  name: string; // full descriptive name
  description: string;
  category: ToolCategory;
  status: "live" | "soon";
  // Short nav label for the header (omitted = not in primary nav).
  nav?: string;
}

// Ordered by the §8 build priority (SEO value).
export const TOOLS: Tool[] = [
  {
    slug: "/uk-salary-calculator",
    title: "Salary Calculator",
    name: "UK Salary Calculator",
    description:
      "Take-home pay after income tax, employee & employer National Insurance and pension for 2025/26.",
    category: "Payroll",
    status: "live",
    nav: "Salary",
  },
  {
    slug: "/vat-calculator",
    title: "VAT Calculator",
    name: "UK VAT Calculator",
    description:
      "Add or remove 20% (or 5%) VAT from any amount and see the net, VAT and gross figures instantly.",
    category: "Compliance",
    status: "live",
    nav: "VAT",
  },
  {
    slug: "/self-employed-vs-limited-company",
    title: "Sole Trader vs Ltd",
    name: "Self-Employed vs Limited Company",
    description:
      "Compare your take-home pay as a sole trader against a limited company at any profit level.",
    category: "Planning",
    status: "live",
    nav: "Business",
  },
  {
    slug: "/tax-efficiency-calculator",
    title: "Tax Efficiency",
    name: "UK Tax Efficiency Calculator 2025/26",
    description:
      "Find the most tax-efficient salary and dividend mix for a director, weighing Corporation Tax, income tax and NI.",
    category: "Planning",
    status: "live",
  },
  {
    slug: "/bik-tax-calculator",
    title: "BIK Tax",
    name: "Company Car BIK Tax Calculator",
    description:
      "Work out the taxable benefit, income tax and employer Class 1A NI on a company car or other benefit in kind.",
    category: "Payroll",
    status: "live",
  },
  {
    slug: "/maternity-pay-calculator",
    title: "Maternity Pay",
    name: "Statutory Maternity Pay Calculator",
    description:
      "Estimate your statutory maternity pay (SMP) and leave week by week, plus eligibility, for 2025/26.",
    category: "Payroll",
    status: "live",
  },
  {
    slug: "/cis-calculator",
    title: "CIS Deductions",
    name: "CIS Calculator 2025/26",
    description:
      "Calculate Construction Industry Scheme deductions on a payment after materials, at 20%, 30% or 0%.",
    category: "Compliance",
    status: "live",
  },
  {
    slug: "/loss-relief-calculator",
    title: "Loss Relief",
    name: "Self-Employed Loss Relief Calculator",
    description:
      "See how a trading loss can be set against your other income to reduce your tax bill.",
    category: "Planning",
    status: "live",
  },
  {
    slug: "/use-of-home-as-office",
    title: "Use of Home",
    name: "Use of Home as Office Calculator",
    description:
      "Work out allowable home-office expenses using HMRC's simplified flat rate or actual costs.",
    category: "Planning",
    status: "live",
  },
  {
    slug: "/car-capital-allowances",
    title: "Car Allowances",
    name: "Car Capital Allowances Calculator",
    description:
      "Estimate the capital allowances on a business car — first-year allowance or writing-down by CO2.",
    category: "Finance",
    status: "live",
  },
  {
    slug: "/lease-amortisation-calculator",
    title: "Amortisation",
    name: "Lease / Loan Amortisation Calculator",
    description:
      "Generate an amortisation schedule for a loan or lease with monthly, quarterly or annual payments.",
    category: "Finance",
    status: "live",
  },
  {
    slug: "/break-even-calculator",
    title: "Break-Even",
    name: "Break-Even Calculator",
    description:
      "Find the units and sales revenue you need to cover your fixed and variable costs.",
    category: "Finance",
    status: "live",
  },
  {
    slug: "/company-filing-calculator",
    title: "Filing Deadlines",
    name: "Company Filing Deadline Calculator",
    description:
      "Work out your Companies House accounts and HMRC Corporation Tax deadlines from your dates.",
    category: "Compliance",
    status: "live",
  },
  {
    slug: "/hmrc-penalty-calculator",
    title: "HMRC Penalties",
    name: "HMRC Penalty Calculator",
    description:
      "Estimate Self Assessment late filing and late payment penalties plus interest on tax owed.",
    category: "Compliance",
    status: "live",
  },
  {
    slug: "/statutory-residence-test",
    title: "Residence Test",
    name: "Statutory Residence Test Calculator",
    description:
      "Check whether you're likely UK tax resident using the automatic tests and sufficient-ties test.",
    category: "Compliance",
    status: "live",
  },
  {
    slug: "/invoice-generator",
    title: "Invoice Generator",
    name: "Free VAT Invoice Generator",
    description:
      "Create and download a clean, VAT-ready PDF invoice in seconds — nothing leaves your browser.",
    category: "Finance",
    status: "live",
  },
];

export const CATEGORIES: ToolCategory[] = [
  "Payroll",
  "Planning",
  "Compliance",
  "Finance",
];

export function liveTools(): Tool[] {
  return TOOLS.filter((t) => t.status === "live");
}

export function navTools(): Tool[] {
  return TOOLS.filter((t) => t.nav);
}

export function toolBySlug(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

// Salary amounts that get their own dynamic /salary/[amount]-after-tax page.
export const SALARY_AMOUNTS = [
  20000, 25000, 30000, 35000, 40000, 45000, 50000, 60000, 70000, 80000, 100000,
  150000,
] as const;

export function salarySlug(amount: number): string {
  return `/salary/${amount}-after-tax`;
}
