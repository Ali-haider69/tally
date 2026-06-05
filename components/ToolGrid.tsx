"use client";

import { useState } from "react";
import Link from "next/link";
import { TOOLS, CATEGORIES, type ToolCategory, type Tool } from "@/lib/tools";

const FILTERS: ("All" | ToolCategory)[] = ["All", ...CATEGORIES];

export function ToolGrid() {
  const [filter, setFilter] = useState<"All" | ToolCategory>("All");
  const tools =
    filter === "All" ? TOOLS : TOOLS.filter((t) => t.category === filter);

  return (
    <div id="all-tools">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter calculators by category"
      >
        {FILTERS.map((f) => {
          const active = f === filter;
          const count =
            f === "All"
              ? TOOLS.length
              : TOOLS.filter((t) => t.category === f).length;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`rounded-full border-[1.5px] px-4 py-2 font-sans text-sm font-600 transition ${
                active
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-surface text-ink-soft hover:border-brand hover:text-brand"
              }`}
            >
              {f}
              <span
                className={`ml-1.5 ${active ? "text-white/70" : "text-ink-soft/60"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const live = tool.status === "live";
  const inner = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-xs font-600 uppercase tracking-wider text-gold">
          {tool.category}
        </span>
        {live ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-600 text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Free
          </span>
        ) : (
          <span className="rounded-full bg-line/60 px-2 py-0.5 text-xs font-600 text-ink-soft">
            Soon
          </span>
        )}
      </div>
      <h3 className="mt-3 font-display text-xl font-600 text-ink group-hover:text-brand">
        {tool.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
        {tool.description}
      </p>
      <span
        className={`mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-600 ${
          live ? "text-brand" : "text-ink-soft/60"
        }`}
      >
        {live ? "Open calculator" : "In development"}
        {live && (
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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
        )}
      </span>
    </>
  );

  const cls =
    "card group flex flex-col p-6 transition " +
    (live
      ? "hover:-translate-y-1 hover:border-brand hover:shadow-soft-lg"
      : "opacity-70");

  return live ? (
    <Link href={tool.slug} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls} aria-disabled>
      {inner}
    </div>
  );
}
