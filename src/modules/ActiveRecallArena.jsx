import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Calendar,
  CheckCircle2,
  Columns3,
  Equal,
  Eye,
  EyeOff,
  GitCompareArrows,
  Globe,
  Grid,
  HelpCircle,
  Keyboard,
  Layers,
  Lightbulb,
  MapPin,
  RotateCw,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import glossaryData from '../data/glossary.json';
import comparisonsData from '../data/comparisons.json';
import timelineData from '../data/timeline.json';
import { levelRank } from '../hooks/useHistoryLab';

const GRADE_FILTERS = [
  { id: '11', label: 'Lớp 11' },
  { id: '12', label: 'Lớp 12' },
  { id: '10', label: 'Lớp 10' },
  { id: 'ALL', label: 'Tất cả' },
];

const ARENA_TABS = [
  { id: 'glossary', label: 'Flashcard Thuật ngữ 3D', icon: BookMarked },
  { id: 'compare', label: 'Ma trận So sánh Phản xạ', icon: Columns3 },
  { id: 'timeline', label: 'Niên biểu Phản xạ', icon: Calendar },
];

const COMPARE_MODES = [
  { id: 'full', label: 'Xem đủ' },
  { id: 'hideA', label: 'Che cột A' },
  { id: 'hideB', label: 'Che cột B' },
  { id: 'hideCauses', label: 'Che 3 nguyên nhân' },
];

const TIMELINE_MODES = [
  { id: 'full', label: 'Xem đủ' },
  { id: 'hideYear', label: 'Che năm' },
  { id: 'hideTitle', label: 'Che tên sự kiện' },
  { id: 'hideImpact', label: 'Che hệ quả' },
];

const LEVEL_LABELS = {
  CAP_TRUONG: 'Cấp Trường',
  CAP_CUM: 'Cấp Cụm',
  CAP_TINH: 'Cấp Tỉnh/TP',
};

const STATUS_PRIORITY = { review: 0, unseen: 1, mastered: 2 };

export default function ActiveRecallArena({
  level,
  examScope = '11',
  initialSubTab = 'glossary',
  glossaryStatus = {},
  setTermStatus,
}) {
  const [subTab, setSubTab] = useState(initialSubTab);
  const [gradeFilter, setGradeFilter] = useState(examScope || '11');

  // --- Sub-tab 1: Glossary 3D Flashcards ---
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryView, setGlossaryView] = useState('deck'); // deck | grid
  const [deckIndex, setDeckIndex] = useState(0);
  const [flippedMap, setFlippedMap] = useState({});

  const filteredTerms = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return glossaryData
      .filter((item) => {
        if (gradeFilter !== 'ALL' && item.grade !== gradeFilter) return false;
        const st = glossaryStatus[item.id] || 'unseen';
        if (statusFilter !== 'ALL' && st !== statusFilter) return false;
        if (q) {
          const hay = `${item.term} ${item.plainMeaning || ''} ${item.definition}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const pa = STATUS_PRIORITY[glossaryStatus[a.id] || 'unseen'];
        const pb = STATUS_PRIORITY[glossaryStatus[b.id] || 'unseen'];
        return pa - pb;
      });
  }, [gradeFilter, statusFilter, glossaryQuery, glossaryStatus]);

  const safeDeckIndex =
    filteredTerms.length > 0 ? Math.min(deckIndex, filteredTerms.length - 1) : 0;
  const activeCard = filteredTerms[safeDeckIndex] || null;

  const masteredTermsCount = useMemo(
    () => glossaryData.filter((t) => glossaryStatus[t.id] === 'mastered').length,
    [glossaryStatus],
  );
  const reviewTermsCount = useMemo(
    () => glossaryData.filter((t) => glossaryStatus[t.id] === 'review').length,
    [glossaryStatus],
  );

  // Keyboard shortcuts for Desktop Flashcard Deck
  useEffect(() => {
    if (subTab !== 'glossary' || glossaryView !== 'deck' || !activeCard) return undefined;
    const handleKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlippedMap((prev) => ({ ...prev, [activeCard.id]: !prev[activeCard.id] }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setDeckIndex((idx) => (idx + 1) % filteredTerms.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setDeckIndex((idx) => (idx - 1 + filteredTerms.length) % filteredTerms.length);
      } else if (e.key === '1') {
        e.preventDefault();
        setTermStatus?.(activeCard.id, 'review');
      } else if (e.key === '2') {
        e.preventDefault();
        setTermStatus?.(activeCard.id, 'mastered');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [subTab, glossaryView, activeCard, filteredTerms.length, setTermStatus]);

  // --- Sub-tab 2: Reflex Comparison Matrix ---
  const [selectedCompId, setSelectedCompId] = useState(comparisonsData[0]?.id || 'comp-1');
  const [compareMode, setCompareMode] = useState('full'); // full | hideA | hideB | hideCauses
  const [revealedCompareCells, setRevealedCompareCells] = useState({});

  const filteredComparisons = useMemo(() => {
    return comparisonsData.filter((c) => {
      if (gradeFilter === 'ALL') return true;
      if (c.grade === gradeFilter) return true;
      if (c.grade === 'MIX' && (gradeFilter === '11' || gradeFilter === '12')) return true;
      return false;
    });
  }, [gradeFilter]);

  const activeComp =
    filteredComparisons.find((c) => c.id === selectedCompId) ||
    filteredComparisons[0] ||
    comparisonsData[0];

  const handleSelectCompareMode = (mode) => {
    setCompareMode(mode);
    setRevealedCompareCells({});
  };

  // --- Sub-tab 3: Reflex Timeline ---
  const [timelineScope, setTimelineScope] = useState('ALL');
  const [timelineLevelMode, setTimelineLevelMode] = useState('GLOBAL');
  const [timelineQuery, setTimelineQuery] = useState('');
  const [timelineMode, setTimelineMode] = useState('full'); // full | hideYear | hideTitle | hideImpact
  const [revealedTimelineItems, setRevealedTimelineItems] = useState({});

  const filteredTimeline = useMemo(() => {
    const q = timelineQuery.trim().toLowerCase();
    const globalRank = levelRank(level);
    return timelineData.filter((item) => {
      if (gradeFilter !== 'ALL' && item.grade !== gradeFilter) return false;
      if (timelineScope !== 'ALL' && item.scope !== timelineScope) return false;
      if (timelineLevelMode === 'GLOBAL') {
        if (levelRank(item.level) > globalRank) return false;
      } else if (timelineLevelMode !== 'ALL' && item.level !== timelineLevelMode) {
        return false;
      }
      if (q) {
        const hay = `${item.year} ${item.title} ${item.memoryCue || ''} ${item.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [gradeFilter, timelineScope, timelineLevelMode, timelineQuery, level]);

  const handleSelectTimelineMode = (mode) => {
    setTimelineMode(mode);
    setRevealedTimelineItems({});
  };

  const toggleRevealCompareCell = (key) => {
    setRevealedCompareCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAllCompareReveals = () => {
    if (!activeComp) return;
    const keys = [];
    if (compareMode === 'hideA') {
      activeComp.rows.forEach((_, idx) => keys.push(`${activeComp.id}-A-${idx}`));
    } else if (compareMode === 'hideB') {
      activeComp.rows.forEach((_, idx) => keys.push(`${activeComp.id}-B-${idx}`));
    } else if (compareMode === 'hideCauses') {
      activeComp.threeCauses.forEach((_, idx) => keys.push(`${activeComp.id}-C-${idx}`));
    }
    const allOpen = keys.length > 0 && keys.every((k) => revealedCompareCells[k]);
    if (allOpen) {
      setRevealedCompareCells({});
    } else {
      const next = {};
      for (const k of keys) next[k] = true;
      setRevealedCompareCells(next);
    }
  };

  const toggleAllTimelineReveals = () => {
    const allOpen =
      filteredTimeline.length > 0 &&
      filteredTimeline.every((item) => revealedTimelineItems[item.id]);
    if (allOpen) {
      setRevealedTimelineItems({});
    } else {
      const next = {};
      for (const item of filteredTimeline) next[item.id] = true;
      setRevealedTimelineItems(next);
    }
  };

  return (
    <div className="space-y-6">
      {/* Unified Arena Header + Global Grade Filter + 3 Sub-tabs */}
      <section className="archival-card space-y-5 p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
              <Zap className="h-3.5 w-3.5" />
              Không gian 3 • Trạm Ôn nhanh Active Recall (10 phút / tối)
            </p>
            <h2 className="font-serif-editorial mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Luyện phản xạ Thuật ngữ, So sánh &amp; Niên biểu
            </h2>
          </div>

          {/* Shared Grade Filter */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-1">
            {GRADE_FILTERS.map((gf) => (
              <button
                key={gf.id}
                type="button"
                onClick={() => {
                  setGradeFilter(gf.id);
                  setDeckIndex(0);
                  setRevealedCompareCells({});
                  setRevealedTimelineItems({});
                }}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  gradeFilter === gf.id
                    ? 'bg-[var(--accent-crimson)] text-white shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {gf.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Active Recall Sub-tabs */}
        <div className="grid gap-2 border-t border-[var(--border-ink)] pt-4 sm:grid-cols-3">
          {ARENA_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                    : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* SUB-TAB 1: 3D GLOSSARY FLASHCARDS                            */}
      {/* ============================================================ */}
      {subTab === 'glossary' && (
        <div className="space-y-6">
          {/* Stats & Controls */}
          <section className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={glossaryQuery}
                  onChange={(e) => {
                    setGlossaryQuery(e.target.value);
                    setDeckIndex(0);
                  }}
                  placeholder="Tìm thuật ngữ (Văn minh, Hồi tỵ, ASEAN Way...)"
                  className="w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] py-2 pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-crimson)] focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setDeckIndex(0);
                }}
                className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
              >
                <option value="ALL">Mọi trạng thái (Ưu tiên Cần ôn)</option>
                <option value="review">Chỉ Cần ôn lại ({reviewTermsCount})</option>
                <option value="unseen">Chưa đánh dấu</option>
                <option value="mastered">Đã thuộc cứng ({masteredTermsCount})</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="emerald-pill font-mono-archival rounded-full px-3 py-1 text-xs font-semibold tabular-nums">
                Đã thuộc: {masteredTermsCount}/{glossaryData.length}
              </span>
              <span className="barem-pill font-mono-archival rounded-full px-3 py-1 text-xs font-semibold tabular-nums">
                Cần ôn: {reviewTermsCount}
              </span>
              <div className="flex rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] p-0.5">
                <button
                  type="button"
                  onClick={() => setGlossaryView('deck')}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    glossaryView === 'deck'
                      ? 'bg-[var(--accent-crimson)] text-white'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" /> Bộ thẻ
                </button>
                <button
                  type="button"
                  onClick={() => setGlossaryView('grid')}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    glossaryView === 'grid'
                      ? 'bg-[var(--accent-crimson)] text-white'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <Grid className="h-3.5 w-3.5" /> Lưới
                </button>
              </div>
            </div>
          </section>

          {filteredTerms.length === 0 ? (
            <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
              Không có thuật ngữ nào khớp với bộ lọc hiện tại.
            </div>
          ) : glossaryView === 'deck' && activeCard ? (
            <div className="mx-auto max-w-2xl space-y-4">
              {/* 3D Flip Card */}
              <div
                className="perspective-1000 h-[360px] w-full cursor-pointer sm:h-[340px]"
                onClick={() =>
                  setFlippedMap((prev) => ({ ...prev, [activeCard.id]: !prev[activeCard.id] }))
                }
              >
                <div
                  className={`flip-card-inner ${flippedMap[activeCard.id] ? 'is-flipped' : ''}`}
                >
                  {/* FRONT */}
                  <div className="flip-card-face archival-card flex flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                        {activeCard.gradeLabel}
                      </span>
                      <span className="font-mono-archival text-xs text-[var(--text-muted)] tabular-nums">
                        Thẻ {safeDeckIndex + 1} / {filteredTerms.length}
                      </span>
                    </div>

                    <div className="my-auto text-center">
                      <div className="font-mono-archival text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Tự giải thích khái niệm này trong đầu
                      </div>
                      <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                        {activeCard.term}
                      </h3>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--accent-crimson)]">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>Bấm thẻ hoặc nhấn Space để lật đáp án</span>
                    </div>
                  </div>

                  {/* BACK: 2 Clear Layers (plainMeaning -> definition + examUsage) */}
                  <div className="flip-card-face flip-card-back archival-card flex flex-col justify-between overflow-y-auto border-[var(--accent-bronze-border)] p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial text-sm font-bold text-[var(--accent-crimson)]">
                        {activeCard.term}
                      </span>
                      <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold">
                        Mặt đáp án
                      </span>
                    </div>

                    <div className="my-3 space-y-3">
                      {/* Layer 1: Plain Meaning */}
                      <div className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/50 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent-bronze)] uppercase">
                          <Sparkles className="h-3.5 w-3.5" />
                          Hiểu bình dân (1 câu nhớ ngay)
                        </div>
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                          {activeCard.plainMeaning || activeCard.definition}
                        </p>
                      </div>

                      {/* Layer 2: Standard Definition + Exam Usage */}
                      <div className="space-y-2 text-xs leading-relaxed">
                        <p className="text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">Định nghĩa chuẩn: </strong>
                          {activeCard.definition}
                        </p>
                        {activeCard.examUsage && (
                          <div className="rounded-lg border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/45 p-2.5 text-[var(--text-primary)]">
                            <strong className="text-[var(--accent-emerald)]">
                              ✍ Câu mẫu ăn điểm:{' '}
                            </strong>
                            {activeCard.examUsage}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-center text-[11px] text-[var(--text-muted)]">
                      Bấm lại để úp thẻ
                    </div>
                  </div>
                </div>
              </div>

              {/* Deck Navigation + Mastery Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setDeckIndex((idx) => (idx - 1 + filteredTerms.length) % filteredTerms.length)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" /> Thẻ trước
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTermStatus?.(activeCard.id, 'review')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      glossaryStatus[activeCard.id] === 'review'
                        ? 'barem-pill shadow-xs'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <HelpCircle className="h-4 w-4" /> Cần ôn lại (1)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTermStatus?.(activeCard.id, 'mastered')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      glossaryStatus[activeCard.id] === 'mastered'
                        ? 'emerald-pill shadow-xs'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" /> Đã thuộc (2)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDeckIndex((idx) => (idx + 1) % filteredTerms.length)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  Thẻ sau <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Desktop Keyboard Shortcut Hint */}
              <div className="hidden items-center justify-center gap-2 text-[11px] text-[var(--text-muted)] md:flex">
                <Keyboard className="h-3.5 w-3.5" />
                <span>
                  Phím tắt: <strong>Space</strong> Lật thẻ • <strong>← / →</strong> Đổi thẻ •{' '}
                  <strong>1</strong> Cần ôn • <strong>2</strong> Đã thuộc
                </span>
              </div>
            </div>
          ) : (
            /* Grid View */
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTerms.map((item) => {
                const st = glossaryStatus[item.id] || 'unseen';
                return (
                  <article
                    key={item.id}
                    className="archival-card flex flex-col justify-between p-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="crimson-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold">
                          {item.gradeLabel}
                        </span>
                        {st === 'mastered' && (
                          <span className="emerald-pill rounded-full px-2 py-0.5 text-[10px] font-bold">
                            Đã thuộc
                          </span>
                        )}
                        {st === 'review' && (
                          <span className="barem-pill rounded-full px-2 py-0.5 text-[10px] font-bold">
                            Cần ôn
                          </span>
                        )}
                      </div>
                      <h4 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                        {item.term}
                      </h4>
                      <p className="rounded-lg border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/40 p-2 text-xs font-medium text-[var(--text-primary)]">
                        {item.plainMeaning}
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.definition}
                      </p>
                    </div>

                    <div className="mt-3 flex gap-1.5 border-t border-[var(--border-ink)] pt-3">
                      <button
                        type="button"
                        onClick={() => setTermStatus?.(item.id, 'review')}
                        className={`flex-1 cursor-pointer rounded-lg border py-1 text-[11px] font-semibold ${
                          st === 'review'
                            ? 'barem-pill'
                            : 'border-[var(--border-ink)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        Cần ôn
                      </button>
                      <button
                        type="button"
                        onClick={() => setTermStatus?.(item.id, 'mastered')}
                        className={`flex-1 cursor-pointer rounded-lg border py-1 text-[11px] font-semibold ${
                          st === 'mastered'
                            ? 'emerald-pill'
                            : 'border-[var(--border-ink)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        Đã thuộc
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* SUB-TAB 2: REFLEX COMPARISON MATRIX                          */}
      {/* ============================================================ */}
      {subTab === 'compare' && (
        <div className="space-y-6">
          {filteredComparisons.length === 0 ? (
            <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
              Không có cặp so sánh nào trong khối lớp đang chọn. Hãy chọn &ldquo;Tất cả&rdquo;.
            </div>
          ) : (
            <>
              {/* Pair Selector */}
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredComparisons.map((pair) => {
                  const isSelected = pair.id === activeComp.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() => {
                        setSelectedCompId(pair.id);
                        setRevealedCompareCells({});
                      }}
                      className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]'
                          : 'border-[var(--border-ink)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono-archival text-[11px] font-bold uppercase ${
                            isSelected ? 'text-[var(--accent-crimson)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          Cặp #{pair.number}
                        </span>
                        <span className="font-mono-archival text-[10px] text-[var(--text-muted)]">
                          {pair.grade === 'MIX' ? 'L11–12' : `Lớp ${pair.grade}`}
                        </span>
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-xs font-semibold text-[var(--text-primary)]">
                        {pair.title.replace(/^Cặp \d+:\s*/, '')}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Matrix Card */}
              <section className="archival-card space-y-5 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[var(--accent-crimson)]">
                      <GitCompareArrows className="h-4 w-4" />
                      <span className="font-mono-archival text-xs font-bold uppercase">
                        Ma trận Phản xạ #{activeComp.number}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial mt-1 text-xl font-bold text-[var(--text-primary)]">
                      {activeComp.title.replace(/^Cặp \d+:\s*/, '')}
                    </h3>
                  </div>

                  {/* Reflex Mode Controls */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {COMPARE_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectCompareMode(m.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                          compareMode === m.id
                            ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                            : 'border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                    {compareMode !== 'full' && (
                      <button
                        type="button"
                        onClick={toggleAllCompareReveals}
                        className="barem-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                      >
                        <Eye className="h-3.5 w-3.5" /> Mở / Che tất cả
                      </button>
                    )}
                  </div>
                </div>

                {/* Quick Takeaway */}
                {activeComp.quickTakeaway && (
                  <div className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/45 p-3.5 text-xs leading-relaxed sm:text-sm">
                    <strong className="text-[var(--accent-bronze)]">⚡ Chốt bản chất khác biệt: </strong>
                    <span className="font-medium text-[var(--text-primary)]">
                      {activeComp.quickTakeaway}
                    </span>
                  </div>
                )}

                {/* Similarities */}
                <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/65 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-crimson)] uppercase">
                    <Equal className="h-3.5 w-3.5" /> Điểm giống nhau cốt lõi
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                    {activeComp.similarities}
                  </p>
                </div>

                {/* Horizontal Comparison Table with Interactive Blurs */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b-2 border-[var(--border-strong)] bg-[var(--bg-subtle)]">
                        <th className="w-1/5 p-3 font-serif-editorial font-bold text-[var(--accent-crimson)]">
                          Tiêu chí
                        </th>
                        <th className="w-2/5 p-3 font-serif-editorial font-bold">
                          {activeComp.headerA}
                        </th>
                        <th className="w-2/5 p-3 font-serif-editorial font-bold">
                          {activeComp.headerB}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-ink)]">
                      {activeComp.rows.map((row, idx) => {
                        const keyA = `${activeComp.id}-A-${idx}`;
                        const keyB = `${activeComp.id}-B-${idx}`;
                        const maskA = compareMode === 'hideA' && !revealedCompareCells[keyA];
                        const maskB = compareMode === 'hideB' && !revealedCompareCells[keyB];

                        return (
                          <tr key={idx} className="align-top">
                            <td className="p-3 font-semibold text-[var(--text-primary)]">
                              {row.criterion}
                            </td>
                            <td className="p-3">
                              {compareMode === 'hideA' ? (
                                <button
                                  type="button"
                                  onClick={() => toggleRevealCompareCell(keyA)}
                                  className={`w-full cursor-pointer rounded-lg p-2 text-left transition ${
                                    maskA
                                      ? 'border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/50 text-center text-xs font-semibold text-[var(--accent-bronze)]'
                                      : 'border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/35 text-[var(--text-primary)]'
                                  }`}
                                >
                                  {maskA ? 'Bấm để lật đáp án' : row.sideA}
                                </button>
                              ) : (
                                <span className="text-[var(--text-secondary)]">{row.sideA}</span>
                              )}
                            </td>
                            <td className="p-3">
                              {compareMode === 'hideB' ? (
                                <button
                                  type="button"
                                  onClick={() => toggleRevealCompareCell(keyB)}
                                  className={`w-full cursor-pointer rounded-lg p-2 text-left transition ${
                                    maskB
                                      ? 'border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/50 text-center text-xs font-semibold text-[var(--accent-bronze)]'
                                      : 'border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/35 text-[var(--text-primary)]'
                                  }`}
                                >
                                  {maskB ? 'Bấm để lật đáp án' : row.sideB}
                                </button>
                              ) : (
                                <span className="text-[var(--text-secondary)]">{row.sideB}</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 3 Deep Causes */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-crimson)] uppercase">
                    <Lightbulb className="h-4 w-4" /> 3 nguyên nhân sâu xa của sự khác biệt
                  </div>
                  <div className="grid gap-2.5 md:grid-cols-3">
                    {activeComp.threeCauses.map((cause, idx) => {
                      const keyC = `${activeComp.id}-C-${idx}`;
                      const maskC = compareMode === 'hideCauses' && !revealedCompareCells[keyC];
                      if (compareMode === 'hideCauses') {
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => toggleRevealCompareCell(keyC)}
                            className={`cursor-pointer rounded-xl border p-3.5 text-left text-xs leading-relaxed transition ${
                              maskC
                                ? 'border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/45 text-center font-semibold text-[var(--accent-bronze)]'
                                : 'border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/35 text-[var(--text-primary)]'
                            }`}
                          >
                            {maskC ? `Nguyên nhân #${idx + 1} • Bấm để lật đáp án` : cause}
                          </button>
                        );
                      }
                      return (
                        <div
                          key={idx}
                          className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"
                        >
                          <span className="crimson-pill font-mono-archival mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold">
                            #{idx + 1}
                          </span>
                          {cause}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* SUB-TAB 3: REFLEX TIMELINE (47 MILESTONES)                   */}
      {/* ============================================================ */}
      {subTab === 'timeline' && (
        <div className="space-y-5">
          {/* Controls */}
          <section className="archival-card space-y-3 p-4">
            <div className="grid gap-2.5 md:grid-cols-4">
              <div className="relative md:col-span-2">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={timelineQuery}
                  onChange={(e) => setTimelineQuery(e.target.value)}
                  placeholder="Tìm theo năm (1945, 1986, 2025...) hoặc sự kiện..."
                  className="w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] py-2 pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-crimson)] focus:outline-none"
                />
              </div>

              <select
                value={timelineScope}
                onChange={(e) => setTimelineScope(e.target.value)}
                className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="ALL">Cả Việt Nam &amp; Thế giới</option>
                <option value="VN">Lịch sử Việt Nam</option>
                <option value="TG">Lịch sử Thế giới</option>
              </select>

              <select
                value={timelineLevelMode}
                onChange={(e) => setTimelineLevelMode(e.target.value)}
                className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="GLOBAL">Theo cấp Header ({LEVEL_LABELS[level]})</option>
                <option value="ALL">Tất cả cấp độ</option>
                <option value="CAP_TRUONG">Chỉ Cấp Trường</option>
                <option value="CAP_CUM">Chỉ Cấp Cụm</option>
                <option value="CAP_TINH">Chỉ Cấp Tỉnh/TP</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-ink)] pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {TIMELINE_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectTimelineMode(m.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      timelineMode === m.id
                        ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                        : 'border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
                {timelineMode !== 'full' && (
                  <button
                    type="button"
                    onClick={toggleAllTimelineReveals}
                    className="barem-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold"
                  >
                    <EyeOff className="h-3.5 w-3.5" /> Mở / Che tất cả
                  </button>
                )}
              </div>

              <span className="font-mono-archival text-xs text-[var(--text-muted)] tabular-nums">
                Hiển thị <strong className="text-[var(--accent-crimson)]">{filteredTimeline.length}</strong> /{' '}
                {timelineData.length} mốc
              </span>
            </div>
          </section>

          {/* Timeline List */}
          {filteredTimeline.length === 0 ? (
            <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
              Không có mốc niên biểu nào khớp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTimeline.map((item) => {
                const isRevealed = Boolean(revealedTimelineItems[item.id]);
                const hideYear = timelineMode === 'hideYear' && !isRevealed;
                const hideTitle = timelineMode === 'hideTitle' && !isRevealed;
                const hideImpact = timelineMode === 'hideImpact' && !isRevealed;

                return (
                  <article
                    key={item.id}
                    onClick={() => {
                      if (timelineMode !== 'full') {
                        setRevealedTimelineItems((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }));
                      }
                    }}
                    className={`archival-card p-4 sm:p-5 ${
                      timelineMode !== 'full' ? 'archival-card-interactive cursor-pointer' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold ${
                            hideYear
                              ? 'border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)] text-[var(--accent-bronze)]'
                              : 'crimson-pill'
                          }`}
                        >
                          {hideYear ? '[ ? Năm nào? • Bấm lật ]' : item.year}
                        </span>
                        <span className="font-mono-archival inline-flex items-center gap-1 rounded border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                          {item.scope === 'VN' ? (
                            <MapPin className="h-3 w-3 text-[var(--accent-crimson)]" />
                          ) : (
                            <Globe className="h-3 w-3 text-[var(--accent-bronze)]" />
                          )}
                          {item.scope === 'VN' ? 'Việt Nam' : 'Thế giới'} • L{item.grade}
                        </span>
                      </div>

                      {item.memoryCue && (
                        <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-semibold">
                          ⚡ {item.memoryCue}
                        </span>
                      )}
                    </div>

                    <h4 className="font-serif-editorial mt-2 text-base font-bold text-[var(--text-primary)]">
                      {hideTitle ? (
                        <span className="inline-block rounded border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/50 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-bronze)]">
                          [ ? Tên sự kiện gì? • Bấm để lật đáp án ]
                        </span>
                      ) : (
                        item.title
                      )}
                    </h4>

                    <div className="mt-2.5 grid gap-2 text-xs leading-relaxed md:grid-cols-3">
                      <div className="rounded-lg bg-[var(--bg-subtle)]/65 p-2.5 text-[var(--text-secondary)]">
                        <strong className="text-[var(--text-primary)]">Bối cảnh: </strong>
                        {item.causalChain?.context}
                      </div>
                      <div className="rounded-lg bg-[var(--bg-subtle)]/65 p-2.5 text-[var(--text-secondary)]">
                        <strong className="text-[var(--accent-crimson)]">Sự kiện: </strong>
                        {item.causalChain?.action}
                      </div>
                      <div
                        className={`rounded-lg p-2.5 ${
                          hideImpact
                            ? 'border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/45 text-center font-semibold text-[var(--accent-bronze)]'
                            : 'border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/30 text-[var(--text-primary)]'
                        }`}
                      >
                        {hideImpact ? (
                          '[ ? Hệ quả lịch sử? • Bấm để lật ]'
                        ) : (
                          <>
                            <strong className="text-[var(--accent-emerald)]">Hệ quả: </strong>
                            {item.causalChain?.impact}
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
