"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { navTools } from "@/lib/tools";

const NAV = [
  ...navTools().map((t) => ({ href: t.slug, label: t.nav! })),
  { href: "/#guides", label: "Guides" },
  { href: "/#all-tools", label: "All tools" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 font-sans text-[15px] font-500 text-ink-soft transition hover:bg-brand-soft hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/uk-salary-calculator" className="btn-primary ml-2 py-2">
            Calculate
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-md border-[1.5px] border-line text-ink md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-surface md:hidden"
          aria-label="Mobile"
        >
          <div className="container-page flex flex-col py-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 font-sans font-500 text-ink hover:bg-brand-soft hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
