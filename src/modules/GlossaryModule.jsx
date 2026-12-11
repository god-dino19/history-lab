import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Grid,
  Layers,
  RotateCw,
  Search,
} from 'lucide-react';
import glossaryData from '../data/glossary.json';

export default function GlossaryModule({ glossaryStatus, setTermStatus }) {
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState('deck'); // deck | grid
  const [deckIndex, setDeckIndex] = useState(0);
  const [flippedMap, setFlippedMap] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryData.filter((item) => {
      if (gradeFilter !== 'ALL' && item.grade !== gradeFilter) return false;
      const st = glossaryStatus[item.id] || 'unseen';
      if (statusFilter !== 'ALL' && st !== statusFilter) return false;
      if (q && !`${item.term} ${item.definition}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [gradeFilter, statusFilter, query, glossaryStatus]);

  const safeIndex = filtered.length > 0 ? Math.min(deckIndex, filtered.length - 1) : 0;
  const activeCard = filtered[safeIndex] || null;

  const masteredCount = glossaryData.filter((t) => glossaryStatus[t.id] === 'mastered').length;
  const reviewCount = glossaryData.filter((t) => glossaryStatus[t.id] === 'review').length;

  const toggleFlip = (id) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-[var(--border-ink)] pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
            <BookMarked className="h-3.5 w-3.5" />
            Phân hệ 5 • Từ điển Thuật ngữ Sử học (Flashcard 3D)
          </p>
          <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            30 thuật ngữ cốt lõi lớp 10 – 11 – 12
          </h2>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="font-mono-archival rounded-full border border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-emerald)] tabular-nums">
            Đã nắm vững: {masteredCount}/{glossaryData.length}
          </span>
          <span className="barem-pill font-mono-archival rounded-full px-3 py-1 text-xs font-semibold tabular-nums">
            Cần ôn lại: {reviewCount}
          </span>
        </div>
      </section>

      {/* Filters */}
      <section className="space-y-3">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setDeckIndex(0);
              }}
              placeholder="Tìm thuật ngữ (Văn minh, Hồi tỵ, ASEAN Way...)"
              className="w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] py-2.5 pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-crimson)] focus:outline-none"
            />
          </div>

          <select
            value={gradeFilter}
            onChange={(e) => {
              setGradeFilter(e.target.value);
              setDeckIndex(0);
            }}
            className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
          >
            <option value="ALL">Tất cả khối lớp</option>
            <option value="11">Lớp 11</option>
            <option value="12">Lớp 12</option>
            <option value="10">Lớp 10</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setDeckIndex(0);
            }}
            className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
          >
            <option value="ALL">Mọi trạng thái</option>
            <option value="unseen">Chưa đánh dấu</option>
            <option value="review">Cần ôn lại</option>
            <option value="mastered">Đã nắm vững</option>
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono-archival text-xs text-[var(--text-muted)]">
            Tìm thấy {filtered.length} thuật ngữ
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'deck'
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                  : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Luyện thẻ tập trung
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                  : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Xem lưới 30 thẻ
            </button>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="archival-card p-10 text-center text-sm text-[var(--text-secondary)]">
          Không có thuật ngữ nào khớp với bộ lọc hiện tại.
        </div>
      ) : viewMode === 'deck' && activeCard ? (
        /* FOCUS 3D FLIP DECK */
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="perspective-1000 h-72 w-full sm:h-80">
            <div
              onClick={() => toggleFlip(activeCard.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFlip(activeCard.id);
                }
              }}
              className={`flip-card-inner cursor-pointer ${
                flippedMap[activeCard.id] ? 'is-flipped' : ''
              }`}
            >
              {/* Front */}
              <div className="flip-card-face archival-card flex flex-col items-center justify-between p-8 text-center">
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono-archival rounded bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold">
                    {activeCard.gradeLabel}
                  </span>
                  <span className="font-mono-archival text-xs text-[var(--text-muted)]">
                    Thẻ {safeIndex + 1} / {filtered.length}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-semibold tracking-widest text-[var(--accent-crimson)] uppercase">
                    Thuật ngữ sử học
                  </div>
                  <h3 className="font-serif-editorial mt-2 text-2xl font-bold md:text-3xl">
                    {activeCard.term}
                  </h3>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                  <RotateCw className="h-3.5 w-3.5" />
                  Bấm vào thẻ để lật xem bản chất
                </div>
              </div>

              {/* Back */}
              <div className="flip-card-face flip-card-back archival-card flex flex-col justify-between border-[var(--accent-crimson)] p-8">
                <div className="flex items-center justify-between">
                  <span className="crimson-pill rounded px-2.5 py-0.5 text-xs font-bold">
                    {activeCard.term}
                  </span>
                  <span className="font-mono-archival text-xs text-[var(--text-muted)]">
                    {activeCard.gradeLabel}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-[var(--text-primary)]">
                  {activeCard.definition}
                </p>

                <div className="text-center text-xs text-[var(--text-muted)]">
                  Bấm lại vào thẻ để quay về mặt trước
                </div>
              </div>
            </div>
          </div>

          {/* Mastery & Deck Navigation */}
          <div className="archival-card flex flex-wrap items-center justify-between gap-3 p-4">
            <button
              type="button"
              onClick={() => setDeckIndex((i) => (i - 1 + filtered.length) % filtered.length)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-ink)] px-3 py-2 text-xs font-semibold hover:bg-[var(--bg-subtle)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Trước
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTermStatus(activeCard.id, 'review')}
                className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  glossaryStatus[activeCard.id] === 'review'
                    ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)] text-[var(--accent-bronze)]'
                    : 'border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                Cần ôn lại
              </button>
              <button
                type="button"
                onClick={() => setTermStatus(activeCard.id, 'mastered')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  glossaryStatus[activeCard.id] === 'mastered'
                    ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]'
                    : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white hover:bg-[var(--accent-crimson-hover)]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đã nắm vững
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDeckIndex((i) => (i + 1) % filtered.length)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-ink)] px-3 py-2 text-xs font-semibold hover:bg-[var(--bg-subtle)]"
            >
              Tiếp
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* GRID VIEW OF 3D FLIP CARDS */
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((card) => {
            const flipped = Boolean(flippedMap[card.id]);
            const st = glossaryStatus[card.id];
            return (
              <div key={card.id} className="space-y-2">
                <div className="perspective-1000 h-52 w-full">
                  <div
                    onClick={() => toggleFlip(card.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(card.id);
                      }
                    }}
                    className={`flip-card-inner cursor-pointer ${flipped ? 'is-flipped' : ''}`}
                  >
                    <div className="flip-card-face archival-card flex flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-archival rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-semibold">
                          {card.gradeLabel}
                        </span>
                        {st === 'mastered' && (
                          <span className="text-[11px] font-bold text-[var(--accent-emerald)]">
                            Đã nắm vững
                          </span>
                        )}
                        {st === 'review' && (
                          <span className="text-[11px] font-bold text-[var(--accent-bronze)]">
                            Cần ôn lại
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif-editorial text-lg font-bold leading-snug">
                        {card.term}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                        <RotateCw className="h-3 w-3" /> Bấm để lật định nghĩa
                      </div>
                    </div>

                    <div className="flip-card-face flip-card-back archival-card flex flex-col justify-between border-[var(--accent-crimson)] p-5">
                      <div className="text-xs font-bold text-[var(--accent-crimson)]">
                        {card.term}
                      </div>
                      <p className="overflow-y-auto text-xs leading-relaxed text-[var(--text-primary)]">
                        {card.definition}
                      </p>
                      <div className="text-[11px] text-[var(--text-muted)]">Bấm để lật lại</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTermStatus(card.id, 'review')}
                    className={`flex-1 cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${
                      st === 'review'
                        ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)] text-[var(--accent-bronze)]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    Cần ôn lại
                  </button>
                  <button
                    type="button"
                    onClick={() => setTermStatus(card.id, 'mastered')}
                    className={`flex-1 cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${
                      st === 'mastered'
                        ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    Đã nắm vững
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
