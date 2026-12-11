import { useState } from 'react';
import { Columns3, Equal, GitCompareArrows, Lightbulb } from 'lucide-react';
import comparisons from '../data/comparisons.json';

export default function ComparisonModule() {
  const [selectedId, setSelectedId] = useState(comparisons[0]?.id || 'comp-1');
  const active = comparisons.find((c) => c.id === selectedId) || comparisons[0];

  return (
    <div className="space-y-8">
      <section className="space-y-5 border-b border-[var(--border-ink)] pb-6">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
            <Columns3 className="h-3.5 w-3.5" />
            Phân hệ 4 • Ma trận So sánh Đa chiều
          </p>
          <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            8 cặp so sánh kinh điển chương trình GDPT 2018
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Nguyên tắc chấm điểm HSG: luôn kẻ <strong>bảng so sánh ngang theo tiêu chí</strong> (không
            viết dọc từng đối tượng), kèm điểm giống nhau và 3 nguyên nhân sâu xa của sự khác biệt.
          </p>
        </div>

        {/* Pair Selector Pills */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {comparisons.map((pair) => {
            const isSelected = pair.id === active.id;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => setSelectedId(pair.id)}
                className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]'
                    : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <div
                  className={`font-mono-archival text-[11px] font-bold uppercase ${
                    isSelected ? 'text-[var(--accent-crimson)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  Cặp {pair.number}
                </div>
                <div className="mt-0.5 line-clamp-2 text-xs font-semibold text-[var(--text-primary)]">
                  {pair.title.replace(/^Cặp \d+:\s*/, '')}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Comparison Matrix */}
      <section className="archival-card p-6 md:p-8">
        <div className="flex items-center gap-2 text-[var(--accent-crimson)]">
          <GitCompareArrows className="h-5 w-5" />
          <span className="font-mono-archival text-xs font-bold uppercase">
            Ma trận #{active.number}
          </span>
        </div>
        <h3 className="font-serif-editorial mt-1 text-xl font-bold md:text-2xl">
          {active.title.replace(/^Cặp \d+:\s*/, '')}
        </h3>

        {/* Similarities */}
        <div className="mt-5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
            <Equal className="h-4 w-4" />
            Điểm giống nhau cốt lõi
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
            {active.similarities}
          </p>
        </div>

        {/* Horizontal Comparison Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse border border-[var(--border-strong)] text-left text-sm">
            <thead>
              <tr className="bg-[var(--bg-subtle)]">
                <th className="w-[22%] border border-[var(--border-strong)] p-3.5 font-serif-editorial font-bold text-[var(--accent-crimson)]">
                  Tiêu chí
                </th>
                <th className="w-[39%] border border-[var(--border-strong)] p-3.5 font-serif-editorial font-bold">
                  {active.headerA}
                </th>
                <th className="w-[39%] border border-[var(--border-strong)] p-3.5 font-serif-editorial font-bold">
                  {active.headerB}
                </th>
              </tr>
            </thead>
            <tbody>
              {active.rows.map((row) => (
                <tr key={row.criterion} className="align-top transition hover:bg-[var(--bg-subtle)]/40">
                  <td className="border border-[var(--border-ink)] bg-[var(--bg-subtle)]/55 p-3.5 text-xs font-bold text-[var(--text-primary)]">
                    {row.criterion}
                  </td>
                  <td className="border border-[var(--border-ink)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {row.sideA}
                  </td>
                  <td className="border border-[var(--border-ink)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {row.sideB}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 3 Deep Causes */}
        <div className="mt-6">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent-bronze)] uppercase">
            <Lightbulb className="h-4 w-4" />
            3 nguyên nhân sâu xa của sự khác biệt (Ăn điểm Cấp Cụm / Tỉnh)
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {active.threeCauses.map((cause, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/35 p-4"
              >
                <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold">
                  Nguyên nhân {idx + 1}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]">{cause}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
