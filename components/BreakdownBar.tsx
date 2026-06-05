// A stacked horizontal bar showing how gross pay splits into components.
export interface Segment {
  label: string;
  value: number;
  color: string; // CSS color
}

export function BreakdownBar({ segments }: { segments: Segment[] }) {
  const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0) || 1;

  return (
    <div>
      <div
        className="flex h-5 w-full overflow-hidden rounded-full border border-line bg-bg"
        role="img"
        aria-label={segments
          .map((s) => `${s.label}: ${Math.round((s.value / total) * 100)}%`)
          .join(", ")}
      >
        {segments.map((s, i) =>
          s.value > 0 ? (
            <div
              key={i}
              style={{
                width: `${(s.value / total) * 100}%`,
                backgroundColor: s.color,
              }}
              className="h-full transition-all duration-300"
            />
          ) : null
        )}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {segments.map((s, i) => (
          <li key={i} className="flex items-center gap-2 text-sm">
            <span
              aria-hidden
              className="h-3 w-3 rounded-[4px]"
              style={{ backgroundColor: s.color }}
            />
            <span className="text-ink-soft">{s.label}</span>
            <span className="font-mono font-500 text-ink">
              {Math.round((s.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
