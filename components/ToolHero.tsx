import { SITE } from "@/lib/site";

export function ToolHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
}) {
  return (
    <header className="pt-12 md:pt-16">
      <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-line bg-surface px-3 py-1 font-sans text-xs font-600 uppercase tracking-wider text-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {eyebrow} · {SITE.taxYear}
      </span>
      <h1 className="mt-5 max-w-3xl font-display text-4xl font-600 leading-[1.08] tracking-tight md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
        {intro}
      </p>
    </header>
  );
}
