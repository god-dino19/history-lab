import { ArrowDown, ArrowRight } from 'lucide-react';

export default function VisualFlowchart({ steps = [] }) {
  if (!Array.isArray(steps) || steps.length === 0) return null;

  return (
    <div className="grid gap-3 lg:grid-cols-4 lg:gap-4">
      {steps.map((item, idx) => {
        const isPivot = item.step === '03' || idx === 2;
        const isOutput = item.step === '04' || idx === 3;
        const isLast = idx === steps.length - 1;

        return (
          <div key={item.step || idx} className="relative flex flex-col lg:flex-row lg:items-stretch">
            <div
              className={`flex flex-1 flex-col justify-between rounded-lg border p-4 transition ${
                isPivot
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]/55 archival-accent-top'
                  : isOutput
                    ? 'border-[var(--brass-border)] bg-[var(--brass-soft)]/45 archival-brass-top'
                    : 'border-[var(--border)] bg-[var(--bg-surface)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold ${
                      isPivot
                        ? 'bg-[var(--accent)] text-[var(--accent-on)]'
                        : isOutput
                          ? 'brass-pill'
                          : 'accent-pill'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="font-mono-archival text-[11px] font-semibold text-[var(--text-muted)]">
                    {item.phase}
                  </span>
                </div>

                <h4 className="font-serif-editorial mt-2.5 text-sm font-bold leading-snug text-[var(--text-primary)]">
                  {item.headline}
                </h4>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>

            {!isLast && (
              <>
                {/* Mobile / Tablet vertical connector */}
                <div className="my-1 flex items-center justify-center text-[var(--text-muted)] lg:hidden">
                  <ArrowDown className="h-4 w-4 text-[var(--accent-text)]" />
                </div>

                {/* Desktop horizontal arrow */}
                <div className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-page)] p-1 lg:flex">
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
