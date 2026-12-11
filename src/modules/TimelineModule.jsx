import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Globe, MapPin, Search } from 'lucide-react';
import timelineData from '../data/timeline.json';
import { levelRank } from '../hooks/useHistoryLab';

const LEVEL_LABELS = {
  CAP_TRUONG: 'Cấp Trường',
  CAP_CUM: 'Cấp Cụm',
  CAP_TINH: 'Cấp Tỉnh/TP',
};

export default function TimelineModule({ level }) {
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [scopeFilter, setScopeFilter] = useState('ALL');
  const [levelMode, setLevelMode] = useState('GLOBAL'); // GLOBAL | ALL | CAP_TRUONG | CAP_CUM | CAP_TINH
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const globalRank = levelRank(level);
    return timelineData.filter((item) => {
      if (gradeFilter !== 'ALL' && item.grade !== gradeFilter) return false;
      if (scopeFilter !== 'ALL' && item.scope !== scopeFilter) return false;
      if (levelMode === 'GLOBAL') {
        if (levelRank(item.level) > globalRank) return false;
      } else if (levelMode !== 'ALL' && item.level !== levelMode) {
        return false;
      }
      if (q) {
        const hay = `${item.year} ${item.title} ${item.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [gradeFilter, scopeFilter, levelMode, query, level]);

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-[var(--border-ink)] pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
            <Calendar className="h-3.5 w-3.5" />
            Phân hệ 3 • Trục Niên biểu Tương tác
          </p>
          <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Dòng chảy lịch sử từ Cổ đại đến 2026
          </h2>
        </div>
        <div className="font-mono-archival shrink-0 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] tabular-nums">
          Hiển thị <strong className="text-[var(--accent-crimson)]">{filtered.length}</strong> /{' '}
          {timelineData.length} mốc bước ngoặt
        </div>
      </section>

      {/* Filter & Search Controls */}
      <section className="space-y-3">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo năm (1945, 1986, 2025...) hoặc sự kiện..."
              className="w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] py-2.5 pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-crimson)] focus:outline-none"
            />
          </div>

          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
          >
            <option value="ALL">Tất cả khối lớp (10, 11, 12)</option>
            <option value="11">Khối Lớp 11</option>
            <option value="12">Khối Lớp 12</option>
            <option value="10">Khối Lớp 10</option>
          </select>

          <select
            value={levelMode}
            onChange={(e) => setLevelMode(e.target.value)}
            className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
          >
            <option value="GLOBAL">Theo cấp độ Header ({LEVEL_LABELS[level]})</option>
            <option value="ALL">Tất cả 3 cấp độ</option>
            <option value="CAP_TRUONG">Chỉ Cấp Trường</option>
            <option value="CAP_CUM">Chỉ Cấp Cụm</option>
            <option value="CAP_TINH">Chỉ Cấp Tỉnh/TP</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: 'Tất cả phạm vi' },
            { id: 'VN', label: 'Lịch sử Việt Nam' },
            { id: 'TG', label: 'Lịch sử Thế giới' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScopeFilter(s.id)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                scopeFilter === s.id
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                  : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* Vertical Timeline */}
      {filtered.length === 0 ? (
        <div className="archival-card p-10 text-center text-sm text-[var(--text-secondary)]">
          Không tìm thấy mốc sự kiện nào khớp với bộ lọc hiện tại. Hãy thử đổi cấp độ hoặc từ khóa.
        </div>
      ) : (
        <div className="relative space-y-4 pl-6 before:absolute before:top-3 before:bottom-3 before:left-2 before:w-0.5 before:bg-[var(--border-strong)]">
          {filtered.map((ev) => (
            <article key={ev.id} className="archival-card relative p-5">
              <span className="absolute top-6 -left-[22px] h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-crimson)]" />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-archival rounded-md bg-[var(--accent-crimson)] px-2.5 py-0.5 text-xs font-bold text-white">
                    {ev.year}
                  </span>
                  <span className="font-mono-archival rounded-md border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-semibold">
                    Lớp {ev.grade}
                  </span>
                  <span className="barem-pill rounded-md px-2 py-0.5 text-[11px] font-semibold">
                    {LEVEL_LABELS[ev.level]}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                  {ev.scope === 'VN' ? (
                    <>
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                      Việt Nam
                    </>
                  ) : (
                    <>
                      <Globe className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                      Thế giới
                    </>
                  )}
                </span>
              </div>

              <h3 className="font-serif-editorial mt-2.5 text-lg font-bold text-[var(--text-primary)]">
                {ev.title}
              </h3>

              <div className="mt-3 grid gap-2.5 md:grid-cols-3">
                <div className="rounded-lg bg-[var(--bg-subtle)]/75 p-3">
                  <div className="text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase">
                    Bối cảnh
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                    {ev.causalChain.context}
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-subtle)]/75 p-3">
                  <div className="flex items-center gap-1 text-[11px] font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
                    <ArrowRight className="h-3 w-3" /> Quyết sách / Diễn biến
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                    {ev.causalChain.action}
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--accent-bronze-bg)]/45 p-3">
                  <div className="flex items-center gap-1 text-[11px] font-bold tracking-wide text-[var(--accent-bronze)] uppercase">
                    <ArrowRight className="h-3 w-3" /> Hệ quả &amp; Ý nghĩa
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                    {ev.causalChain.impact}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
