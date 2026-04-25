"use client";

export function JourneyDonut({
  matchPercent,
  label,
}: {
  matchPercent: number;
  label: string;
}) {
  const p = Math.min(100, Math.max(0, matchPercent));
  const angle = (p / 100) * 360;
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative h-36 w-36 rounded-full border border-border bg-surface-muted p-2 shadow-inner"
        role="img"
        aria-label={`${label} ${p} percent`}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: `conic-gradient(var(--accent) ${angle}deg, rgba(148,163,184,0.35) 0)`,
          }}
        />
        <div className="absolute inset-4 flex items-center justify-center rounded-full bg-surface text-center">
          <div>
            <p className="text-2xl font-bold tabular-nums">{p}%</p>
            <p className="text-[10px] font-medium uppercase tracking-wide text-text-muted">
              fit
            </p>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-text-muted">{label}</p>
    </div>
  );
}
