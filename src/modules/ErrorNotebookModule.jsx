import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  FileCheck2,
  Printer,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import microLessons from '../data/microLessons.json';

const SOURCE_META = {
  barem: { label: 'Thiếu Barem', badgeClass: 'crit-pill' },
  cloze: { label: 'Sai Cloze', badgeClass: 'grade-12-pill' },
  timeline: { label: 'Lệch Niên biểu', badgeClass: 'grade-10-pill' },
  flashcard: { label: 'Thẻ Mơ hồ', badgeClass: 'miss-pill' },
};

const SOURCE_FILTERS = [
  { id: 'ALL', label: 'Tất cả nguồn lỗi' },
  { id: 'barem', label: 'Thiếu Barem' },
  { id: 'cloze', label: 'Sai Cloze' },
  { id: 'timeline', label: 'Lệch Niên biểu' },
  { id: 'flashcard', label: 'Thẻ Mơ hồ' },
];

export default function ErrorNotebookModule({
  unifiedErrors = [],
  allErrorsWithResolved = [],
  toggleErrorResolved,
  onNavigateToLesson,
  onNavigateToExam,
  onOpenPrintPack,
}) {
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('missCount'); // missCount | recent
  const [showResolved, setShowResolved] = useState(false);

  // Interactive Drill-Back session state ("Luyện lại toàn bộ lỗi")
  const [drillSession, setDrillSession] = useState(null); // { items, idx, revealed, doneCount }

  const lessonById = useMemo(
    () => new Map(microLessons.map((l) => [l.id, l])),
    [],
  );

  const visibleList = useMemo(() => {
    const base = showResolved ? allErrorsWithResolved : unifiedErrors;
    return base
      .filter((item) => sourceFilter === 'ALL' || item.source === sourceFilter)
      .sort((a, b) => {
        if (sortBy === 'recent') {
          return (b.lastMissedAt || 0) - (a.lastMissedAt || 0) || (b.missCount || 0) - (a.missCount || 0);
        }
        return (b.missCount || 0) - (a.missCount || 0) || (b.lastMissedAt || 0) - (a.lastMissedAt || 0);
      });
  }, [allErrorsWithResolved, unifiedErrors, showResolved, sourceFilter, sortBy]);

  const countsBySource = useMemo(() => {
    const counts = { barem: 0, cloze: 0, timeline: 0, flashcard: 0 };
    for (const item of unifiedErrors) {
      if (item.source in counts) counts[item.source] += 1;
    }
    return counts;
  }, [unifiedErrors]);

  const startDrillAll = () => {
    const activePool = visibleList.filter((x) => !x.resolved);
    if (activePool.length === 0) return;
    setDrillSession({
      items: activePool,
      idx: 0,
      revealed: false,
      cleared: 0,
    });
  };

  const currentDrillItem =
    drillSession && drillSession.idx < drillSession.items.length
      ? drillSession.items[drillSession.idx]
      : null;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="hero-emerald-banner space-y-4 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
              <AlertCircle className="h-3.5 w-3.5" />
              Sổ tay Lỗi hay nhầm (Error Notebook)
            </p>
            <h2 className="font-serif-editorial mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Vá dứt điểm điểm mù trước ngày 06/01/2027
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Tự động gom mọi từ khóa Barem hụt, mốc Cloze điền sai, cặp Niên biểu xếp nhầm và thuật ngữ Mơ hồ về một chỗ.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={unifiedErrors.length === 0}
              onClick={startDrillAll}
              className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Zap className="h-4 w-4" />
              <span>Luyện lại toàn bộ lỗi ({unifiedErrors.length})</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenPrintPack?.('errors')}
              className="brass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition hover:opacity-90"
            >
              <Printer className="h-4 w-4" />
              <span>In trang ôn lỗi</span>
            </button>
          </div>
        </div>

        {/* Summary Counters */}
        <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--border)]/80 pt-4 sm:grid-cols-4">
          {[
            { label: 'Từ khóa Barem hụt', val: countsBySource.barem, pill: 'crit-pill' },
            { label: 'Mốc Cloze sai', val: countsBySource.cloze, pill: 'grade-12-pill' },
            { label: 'Niên biểu xếp nhầm', val: countsBySource.timeline, pill: 'grade-10-pill' },
            { label: 'Thẻ Flashcard Mơ hồ', val: countsBySource.flashcard, pill: 'miss-pill' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/85 px-3 py-2.5"
            >
              <span className="text-xs font-semibold text-[var(--text-secondary)]">{stat.label}</span>
              <span className={`${stat.pill} font-mono-archival rounded-full px-2 py-0.5 text-xs font-bold tabular-nums`}>
                {stat.val}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Active Drill-Back Overlay Card */}
      {drillSession && (
        <section className="daily-queue-panel space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--queue-border)] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="daily-queue-accent h-4 w-4" />
              <h3 className="daily-queue-accent font-serif-editorial text-base font-bold sm:text-lg">
                Phiên vá lỗi nhanh ({Math.min(drillSession.idx + 1, drillSession.items.length)} / {drillSession.items.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setDrillSession(null)}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Thoát phiên luyện
            </button>
          </div>

          {currentDrillItem ? (
            <div className="archival-card space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`${(SOURCE_META[currentDrillItem.source] || SOURCE_META.cloze).badgeClass} font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold`}>
                  {(SOURCE_META[currentDrillItem.source] || SOURCE_META.cloze).label}
                </span>
                <span className="font-mono-archival text-xs text-[var(--text-muted)]">
                  Sai {currentDrillItem.missCount} lần
                </span>
              </div>

              <div>
                <div className="text-xs font-semibold text-[var(--text-muted)]">{currentDrillItem.context}</div>
                <h4 className="font-serif-editorial mt-1 text-lg font-bold text-[var(--text-primary)]">
                  {currentDrillItem.title}
                </h4>
              </div>

              {!drillSession.revealed ? (
                <button
                  type="button"
                  onClick={() => setDrillSession((s) => (s ? { ...s, revealed: true } : null))}
                  className="brass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
                >
                  <Eye className="h-4 w-4" />
                  <span>Tự nhẩm xong → Lật đáp án chuẩn</span>
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-lg border border-[var(--match-border)] bg-[var(--match-bg)]/55 p-3.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                    <strong className="text-[var(--match-text)]">Đáp án / Ý chuẩn cần nhớ: </strong>
                    {currentDrillItem.expectedAnswer || currentDrillItem.title}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        toggleErrorResolved?.(currentDrillItem.id, true);
                        setDrillSession((s) =>
                          s
                            ? { ...s, idx: s.idx + 1, revealed: false, cleared: s.cleared + 1 }
                            : null,
                        );
                      }}
                      className="match-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Đã thông — Gỡ khỏi lỗi</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setDrillSession((s) => (s ? { ...s, idx: s.idx + 1, revealed: false } : null))
                      }
                      className="miss-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Vẫn mơ hồ — Giữ lại ôn tiếp</span>
                    </button>

                    {currentDrillItem.lessonId && (
                      <button
                        type="button"
                        onClick={() => onNavigateToLesson?.(currentDrillItem.lessonId)}
                        className="accent-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Mở Tờ phao Bài {lessonById.get(currentDrillItem.lessonId)?.code || ''}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="archival-card p-6 text-center space-y-2">
              <div className="match-pill mx-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
                <Check className="h-4 w-4" /> Hoàn thành vòng vá lỗi!
              </div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Bạn đã xử lý xong {drillSession.cleared}/{drillSession.items.length} điểm yếu trong phiên này.
              </p>
              <button
                type="button"
                onClick={() => setDrillSession(null)}
                className="btn-accent mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs"
              >
                Quay lại danh sách lỗi
              </button>
            </div>
          )}
        </section>
      )}

      {/* Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {SOURCE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSourceFilter(f.id)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                sourceFilter === f.id
                  ? 'border-[var(--accent)] bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                  : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <option value="missCount">Sắp xếp: Sai nhiều nhất</option>
            <option value="recent">Sắp xếp: Vừa gặp gần nhất</option>
          </select>

          <button
            type="button"
            onClick={() => setShowResolved((v) => !v)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              showResolved
                ? 'match-pill'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {showResolved ? 'Đang hiện cả lỗi đã thông' : 'Hiện lỗi đã thông'}
          </button>
        </div>
      </section>

      {/* Error Cards */}
      {visibleList.length === 0 ? (
        <div className="archival-card p-10 text-center space-y-2">
          <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--match-text)]" />
          <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
            Sổ tay lỗi đang sạch bóng!
          </h3>
          <p className="mx-auto max-w-md text-xs text-[var(--text-secondary)]">
            Khi bạn làm Cloze, Sắp xếp Trục thời gian, gắn nhãn &ldquo;Mơ hồ&rdquo; trên Flashcard hoặc quét thiếu từ khóa Barem trong Phòng Luyện đề, hệ thống sẽ tự ghi nhận tại đây.
          </p>
        </div>
      ) : (
        <div className="grid gap-3.5 md:grid-cols-2">
          {visibleList.map((entry) => {
            const meta = SOURCE_META[entry.source] || SOURCE_META.cloze;
            const lesson = entry.lessonId ? lessonById.get(entry.lessonId) : null;
            return (
              <article
                key={entry.id}
                className={`archival-card flex flex-col justify-between p-4 ${
                  entry.resolved ? 'opacity-70' : 'border-l-[3px] border-l-[var(--crit-text)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`${meta.badgeClass} font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold`}>
                        {meta.label}
                      </span>
                      <span className="font-mono-archival rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)] tabular-nums">
                        Sai {entry.missCount} lần
                      </span>
                    </div>
                    {entry.resolved && (
                      <span className="match-pill rounded-full px-2 py-0.5 text-[10px] font-bold">
                        Đã thông
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                    {entry.title}
                  </h4>

                  {entry.context && (
                    <p className="text-xs text-[var(--text-muted)]">{entry.context}</p>
                  )}

                  {entry.expectedAnswer && (
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      <strong className="text-[var(--accent-text)]">Ý chuẩn: </strong>
                      {entry.expectedAnswer}
                    </div>
                  )}

                  {entry.lastWrongInput && (
                    <p className="text-[11px] text-[var(--crit-text)]">
                      Gần nhất bạn chọn/gõ: <strong>{entry.lastWrongInput}</strong>
                    </p>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {lesson && (
                      <button
                        type="button"
                        onClick={() => onNavigateToLesson?.(lesson.id)}
                        className="accent-pill inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Tờ phao {lesson.code}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                    {entry.examId && (
                      <button
                        type="button"
                        onClick={() => onNavigateToExam?.(entry.examId)}
                        className="brass-pill inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                      >
                        <FileCheck2 className="h-3 w-3" />
                        <span>Mở lại đề</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleErrorResolved?.(entry.id, !entry.resolved)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-bold transition ${
                      entry.resolved
                        ? 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                        : 'match-pill hover:opacity-90'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{entry.resolved ? 'Mở lại lỗi' : 'Đánh dấu đã thông'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
