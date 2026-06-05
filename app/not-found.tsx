import Link from "next/link";
import { liveTools } from "@/lib/tools";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <span className="font-mono text-sm font-500 uppercase tracking-widest text-gold">
        404
      </span>
      <h1 className="mt-4 max-w-lg font-display text-4xl font-600">
        That page doesn&apos;t add up
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        The page you&apos;re after has moved or never existed. Try one of our
        calculators instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {liveTools().map((t) => (
          <Link key={t.slug} href={t.slug} className="chip">
            {t.title}
          </Link>
        ))}
      </div>
      <Link href="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
