import Link from "next/link";
import { SITE } from "@/lib/site";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5"
      aria-label={`${SITE.name} home`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-brand font-display text-xl font-600 text-white shadow-soft transition group-hover:brightness-110">
        {SITE.logoLetter}
      </span>
      <span
        className={`font-display text-2xl font-600 leading-none ${
          inverted ? "text-white" : "text-ink"
        }`}
      >
        {SITE.name}
      </span>
    </Link>
  );
}
