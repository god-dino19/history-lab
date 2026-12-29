import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookMarked,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Columns3,
  Dices,
  Equal,
  Eye,
  EyeOff,
  Flame,
  GitCompareArrows,
  Globe,
  Grid,
  HelpCircle,
  Keyboard,
  Layers,
  Lightbulb,
  ListOrdered,
  MapPin,
  PenLine,
  RefreshCw,
  RotateCw,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import glossaryData from '../data/glossary.json';
import comparisonsData from '../data/comparisons.json';
import timelineData from '../data/timeline.json';
import microLessons from '../data/microLessons.json';
import lessonRelations from '../data/lessonRelations.json';
import { levelRank } from '../hooks/useHistoryLab';
import {
  evaluateClozeTypedAnswer,
  evaluateTimelineOrder,
  generateClozeDrills,
  generateTimelineOrderingRound,
} from '../utils/drillGenerator';
import {
  EXAM_SCOPE_TABS,
  getScopeMeta,
  matchesExamScope,
} from '../utils/scopeFilter';

const ARENA_TABS = [
  { id: 'glossary', label: 'Flashcards 3D (SRS)', short: 'Flashcard', icon: BookMarked },
  { id: 'cloze', label: 'Điền mốc & Khái niệm', short: 'Cloze', icon: PenLine },
  { id: 'order', label: 'Sắp xếp Trục thời gian', short: 'Xếp mốc', icon: ListOrdered },
  { id: 'matrix', label: 'Ma trận & Niên biểu Tự che', short: 'Ma trận', icon: Columns3 },
];

const COMPARE_MODES = [
  { id: 'full', label: 'Xem đủ' },
  { id: 'hideAll', label: 'Che toàn bộ' },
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

function gradeCardClass(grade) {
  if (grade === '11') return 'grade-11-card';
  if (grade === '12') return 'grade-12-card';
  if (grade === '10') return 'grade-10-card';
  return 'archival-accent-top';
}

function gradePillClass(grade) {
  if (grade === '11') return 'grade-11-pill';
  if (grade === '12') return 'grade-12-pill';
  if (grade === '10') return 'grade-10-pill';
  return 'accent-pill';
}

function gradeActiveChipClass(id) {
  if (id === '11' || id === 'TRUONG_0601' || id === 'CUM_2702') return 'grade-11-active';
  if (id === '12') return 'grade-12-active';
  if (id === '10') return 'grade-10-active';
  return 'bg-[var(--accent)] font-bold text-[var(--accent-on)]';
}

function mapInitialTab(initialSubTab) {
  if (initialSubTab === 'compare' || initialSubTab === 'timeline' || initialSubTab === 'matrix') {
    return 'matrix';
  }
  if (initialSubTab === 'cloze' || initialSubTab === 'order' || initialSubTab === 'glossary') {
    return initialSubTab;
  }
  return 'glossary';
}

export default function ActiveRecallArena({
  level,
  examScope = '11',
  setExamScope,
  initialSubTab = 'glossary',
  initialTargetId = null,
  glossaryStatus = {},
  setTermStatus,
  logError,
  onNavigateToLesson,
}) {
  const [subTab, setSubTab] = useState(() => mapInitialTab(initialSubTab));
  const [matrixInnerTab, setMatrixInnerTab] = useState(() =>
    initialSubTab === 'timeline' ? 'timeline' : 'compare',
  );
  const [gradeFilter, setGradeFilter] = useState(
    initialTargetId ? 'ALL' : examScope || '11',
  );

  const lessonById = useMemo(() => new Map(microLessons.map((l) => [l.id, l])), []);

  // ============================================================
  // TAB 1: 3D GLOSSARY FLASHCARDS (SRS + Session Streak + Retry Wrong)
  // ============================================================
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryView, setGlossaryView] = useState('deck'); // deck | grid
  const [deckIndex, setDeckIndex] = useState(0);
  const [flippedMap, setFlippedMap] = useState({});
  const [sessionStreak, setSessionStreak] = useState(0);
  const [sessionWrongIds, setSessionWrongIds] = useState([]);
  const [retryWrongOnly, setRetryWrongOnly] = useState(false);

  const filteredTerms = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return glossaryData
      .filter((item) => {
        if (retryWrongOnly && !sessionWrongIds.includes(item.id)) return false;
        if (!retryWrongOnly && !matchesExamScope(item, gradeFilter)) return false;
        const st = glossaryStatus[item.id] || 'unseen';
        if (!retryWrongOnly && statusFilter !== 'ALL' && st !== statusFilter) return false;
        if (q) {
          const hay = `${item.term} ${item.plainMeaning || ''} ${item.definition}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (initialTargetId) {
          if (a.id === initialTargetId) return -1;
          if (b.id === initialTargetId) return 1;
        }
        const pa = STATUS_PRIORITY[glossaryStatus[a.id] || 'unseen'];
        const pb = STATUS_PRIORITY[glossaryStatus[b.id] || 'unseen'];
        return pa - pb;
      });
  }, [gradeFilter, statusFilter, glossaryQuery, glossaryStatus, retryWrongOnly, sessionWrongIds, initialTargetId]);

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

  const rateFlashcard = (card, targetStatus) => {
    if (!card) return;
    setTermStatus?.(card.id, targetStatus);
    if (targetStatus === 'mastered') {
      setSessionStreak((s) => s + 1);
      setSessionWrongIds((prev) => prev.filter((id) => id !== card.id));
    } else {
      setSessionStreak(0);
      setSessionWrongIds((prev) => (prev.includes(card.id) ? prev : [...prev, card.id]));
    }
  };

  // Keyboard shortcuts for Desktop Flashcard Deck: Space flip, 1 Chưa học, 2 Mơ hồ, 3 Thuộc cứng, ←/→ navigate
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
        rateFlashcard(activeCard, 'unseen');
      } else if (e.key === '2') {
        e.preventDefault();
        rateFlashcard(activeCard, 'review');
      } else if (e.key === '3') {
        e.preventDefault();
        rateFlashcard(activeCard, 'mastered');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  // ============================================================
  // TAB 2: CLOZE DATE & ENTITY DRILL (MC 4-Choice + Typed Hard Mode)
  // ============================================================
  const [clozeSeed, setClozeSeed] = useState(1);
  const [clozeMode, setClozeMode] = useState('choice'); // 'choice' | 'type'
  const [clozeIdx, setClozeIdx] = useState(0);
  const [clozeChoice, setClozeChoice] = useState(null);
  const [clozeTyped, setClozeTyped] = useState('');
  const [clozeResult, setClozeResult] = useState(null); // { isCorrect, submitted }
  const [clozeStats, setClozeStats] = useState({ correct: 0, total: 0, streak: 0 });

  const clozeDrills = useMemo(
    () =>
      generateClozeDrills({
        timeline: timelineData,
        glossary: glossaryData,
        lessonRelations,
        gradeFilter,
        limit: 12,
        seed: clozeSeed,
      }),
    [gradeFilter, clozeSeed],
  );

  const safeClozeIdx = clozeDrills.length > 0 ? Math.min(clozeIdx, clozeDrills.length - 1) : 0;
  const activeCloze = clozeDrills[safeClozeIdx] || null;

  const submitClozeChoice = (option) => {
    if (!activeCloze || clozeResult) return;
    const isCorrect = option === activeCloze.answer;
    setClozeChoice(option);
    setClozeResult({ isCorrect, submitted: option });
    setClozeStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
    if (!isCorrect) {
      logError?.({
        source: 'cloze',
        refId: activeCloze.id,
        title: activeCloze.prompt,
        context: activeCloze.kind === 'timeline-year' ? 'Điền mốc niên biểu (Cloze)' : 'Điền khái niệm (Cloze)',
        expectedAnswer: activeCloze.answer,
        lastWrongInput: option,
        lessonId: activeCloze.lessonId,
        grade: activeCloze.grade,
      });
    }
  };

  const submitClozeTyped = (e) => {
    e?.preventDefault();
    if (!activeCloze || clozeResult || !clozeTyped.trim()) return;
    const isCorrect = evaluateClozeTypedAnswer(activeCloze, clozeTyped);
    setClozeResult({ isCorrect, submitted: clozeTyped.trim() });
    setClozeStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
    if (!isCorrect) {
      logError?.({
        source: 'cloze',
        refId: activeCloze.id,
        title: activeCloze.prompt,
        context: 'Tự gõ đáp án (Cloze)',
        expectedAnswer: activeCloze.answer,
        lastWrongInput: clozeTyped.trim(),
        lessonId: activeCloze.lessonId,
        grade: activeCloze.grade,
      });
    }
  };

  const goNextCloze = () => {
    setClozeChoice(null);
    setClozeTyped('');
    setClozeResult(null);
    setClozeIdx((prev) => (prev + 1 < clozeDrills.length ? prev + 1 : 0));
  };

  const resetClozeRound = (nextSeed) => {
    setClozeSeed(nextSeed);
    setClozeIdx(0);
    setClozeChoice(null);
    setClozeTyped('');
    setClozeResult(null);
  };

  // ============================================================
  // TAB 3: TIMELINE ORDERING DRILL (VN <-> TG Đồng đại, Touch-Safe!)
  // ============================================================
  const [orderSeed, setOrderSeed] = useState(1);
  const [orderMode, setOrderMode] = useState('sync'); // 'sync' | 'grade'
  const [orderCount, setOrderCount] = useState(5);

  const orderRound = useMemo(
    () =>
      generateTimelineOrderingRound({
        timeline: timelineData,
        lessonRelations,
        mode: orderMode,
        gradeFilter: orderMode === 'sync' ? 'ALL' : gradeFilter,
        count: orderCount,
        seed: orderSeed,
      }),
    [orderMode, gradeFilter, orderCount, orderSeed],
  );

  const roundKey = `${orderMode}:${gradeFilter}:${orderCount}:${orderSeed}`;
  const [orderState, setOrderState] = useState(() => ({
    key: roundKey,
    ids: orderRound.cards.map((c) => c.id),
    checked: null,
    selectedSwapIdx: null,
  }));

  // Derive active round state cleanly without setState-in-effect
  const activeOrderIds =
    orderState.key === roundKey ? orderState.ids : orderRound.cards.map((c) => c.id);
  const orderChecked = orderState.key === roundKey ? orderState.checked : null;
  const selectedSwapIdx = orderState.key === roundKey ? orderState.selectedSwapIdx : null;

  const cardById = useMemo(
    () => new Map(orderRound.cards.map((c) => [c.id, c])),
    [orderRound],
  );

  const moveOrderCard = (fromIdx, toIdx) => {
    if (orderChecked) return;
    if (toIdx < 0 || toIdx >= activeOrderIds.length) return;
    const next = [...activeOrderIds];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setOrderState({ key: roundKey, ids: next, checked: null, selectedSwapIdx: null });
  };

  const handleTapSwap = (idx) => {
    if (orderChecked) return;
    if (selectedSwapIdx === null) {
      setOrderState({ key: roundKey, ids: activeOrderIds, checked: null, selectedSwapIdx: idx });
      return;
    }
    if (selectedSwapIdx === idx) {
      setOrderState({ key: roundKey, ids: activeOrderIds, checked: null, selectedSwapIdx: null });
      return;
    }
    const next = [...activeOrderIds];
    [next[selectedSwapIdx], next[idx]] = [next[idx], next[selectedSwapIdx]];
    setOrderState({ key: roundKey, ids: next, checked: null, selectedSwapIdx: null });
  };

  const checkTimelineOrder = () => {
    const evalRes = evaluateTimelineOrder(activeOrderIds, orderRound.correctOrder);
    setOrderState({
      key: roundKey,
      ids: activeOrderIds,
      checked: evalRes,
      selectedSwapIdx: null,
    });
    if (!evalRes.isPerfect) {
      for (const d of evalRes.diffs) {
        if (!d.isCorrect) {
          logError?.({
            source: 'timeline',
            refId: d.id,
            title: `${d.year} — ${d.title}`,
            context: `Sắp xếp Trục thời gian (đặt ở vị trí #${d.submittedIndex + 1}, đúng là #${d.correctIndex + 1})`,
            expectedAnswer: `Mốc ${d.year}: ${d.title}`,
            lastWrongInput: `Vị trí #${d.submittedIndex + 1}`,
            lessonId: d.lessonId,
            grade: d.grade,
          });
        }
      }
    }
  };

  // ============================================================
  // TAB 4: REFLEX COMPARISON MATRIX & TIMELINE MASKING
  // ============================================================
  const [selectedCompId, setSelectedCompId] = useState(
    initialSubTab === 'compare' && initialTargetId
      ? initialTargetId
      : comparisonsData[0]?.id || 'comp-1',
  );
  const [compareMode, setCompareMode] = useState('full'); // full | hideAll | hideA | hideB | hideCauses
  const [revealedCompareCells, setRevealedCompareCells] = useState({});
  const [quizRowIndex, setQuizRowIndex] = useState(null);

  const filteredComparisons = useMemo(() => {
    return comparisonsData.filter((c) => matchesExamScope(c, gradeFilter));
  }, [gradeFilter]);

  const activeComp =
    filteredComparisons.find((c) => c.id === selectedCompId) ||
    filteredComparisons[0] ||
    comparisonsData[0];

  const handleSelectCompareMode = (mode) => {
    setCompareMode(mode);
    setRevealedCompareCells({});
    setQuizRowIndex(null);
  };

  const toggleRevealCompareCell = (key) => {
    setRevealedCompareCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAllCompareMask = () => {
    if (compareMode === 'full') {
      setCompareMode('hideAll');
      setRevealedCompareCells({});
      setQuizRowIndex(null);
      return;
    }
    setCompareMode('full');
    setRevealedCompareCells({});
    setQuizRowIndex(null);
  };

  const triggerRandomCompareRowQuiz = () => {
    if (!activeComp?.rows?.length) return;
    const rowsLen = activeComp.rows.length;
    const nextRow =
      rowsLen === 1
        ? 0
        : (quizRowIndex === null ? Math.floor(Math.random() * rowsLen) : (quizRowIndex + 1) % rowsLen);
    setCompareMode('hideAll');
    // Reveal every row EXCEPT the chosen random row so the student focuses on 1 random row immediately
    const revealed = {};
    activeComp.rows.forEach((_, idx) => {
      if (idx !== nextRow) {
        revealed[`${activeComp.id}-A-${idx}`] = true;
        revealed[`${activeComp.id}-B-${idx}`] = true;
      }
    });
    activeComp.threeCauses.forEach((_, idx) => {
      revealed[`${activeComp.id}-C-${idx}`] = true;
    });
    setRevealedCompareCells(revealed);
    setQuizRowIndex(nextRow);
  };

  // Timeline Masking inside Tab 4
  const [timelineScope, setTimelineScope] = useState('ALL');
  const [timelineLevelMode, setTimelineLevelMode] = useState('GLOBAL');
  const [timelineQuery, setTimelineQuery] = useState('');
  const [timelineMode, setTimelineMode] = useState('full'); // full | hideYear | hideTitle | hideImpact
  const [revealedTimelineItems, setRevealedTimelineItems] = useState({});
  const [spotlightTimelineId, setSpotlightTimelineId] = useState(
    initialSubTab === 'timeline' ? initialTargetId : null,
  );

  const filteredTimeline = useMemo(() => {
    const q = timelineQuery.trim().toLowerCase();
    const globalRank = levelRank(level);
    return timelineData.filter((item) => {
      if (!matchesExamScope(item, gradeFilter)) return false;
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
    setSpotlightTimelineId(null);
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

  const pickRandomTimelineSpotlight = () => {
    if (filteredTimeline.length === 0) return;
    const picked = filteredTimeline[Math.floor(Math.random() * filteredTimeline.length)];
    setTimelineMode('hideYear');
    setRevealedTimelineItems({});
    setSpotlightTimelineId(picked.id);
  };

  return (
    <div className="space-y-6">
      {/* Unified Arena Header + Global Grade Filter + 4 Drill Modes */}
      <section className="hero-emerald-banner space-y-5 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
              <Zap className="h-3.5 w-3.5" />
              Active Recall Lab 2.0 • 4 chế độ luyện phản xạ trực tiếp
            </p>
            <h2 className="font-serif-editorial mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Flashcard SRS, Cloze, Xếp Trục thời gian &amp; Ma trận Tự che
            </h2>
            <p className="mt-1 text-xs font-semibold text-[var(--accent-text)]">
              Phạm vi đang ôn: <strong>{getScopeMeta(gradeFilter).label}</strong> — {getScopeMeta(gradeFilter).subtitle}
            </p>
          </div>

          {/* Shared Exam Scope & Grade Filter */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/85 p-1">
            {EXAM_SCOPE_TABS.map((gf) => (
              <button
                key={gf.id}
                type="button"
                title={gf.subtitle}
                onClick={() => {
                  setGradeFilter(gf.id);
                  setExamScope?.(gf.id);
                  setDeckIndex(0);
                  setClozeIdx(0);
                  setClozeResult(null);
                  setRevealedCompareCells({});
                  setRevealedTimelineItems({});
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs whitespace-nowrap transition ${
                  gradeFilter === gf.id
                    ? gradeActiveChipClass(gf.id)
                    : 'font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {gf.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Active Recall Sub-tabs */}
        <div className="grid grid-cols-2 gap-2 border-t border-[var(--border)]/80 pt-4 lg:grid-cols-4">
          {ARENA_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-bold transition ${
                  active
                    ? 'border-[var(--border-strong)] bg-[var(--accent)] text-[var(--accent-on)] shadow-xs'
                    : 'border-[var(--border)] bg-[var(--bg-surface)]/90 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.short}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* TAB 1: 3D GLOSSARY FLASHCARDS (SRS + Streak + Retry Wrong)   */}
      {/* ============================================================ */}
      {subTab === 'glossary' && (
        <div className="space-y-6">
          {/* Stats & Controls */}
          <section className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={glossaryQuery}
                  onChange={(e) => {
                    setGlossaryQuery(e.target.value);
                    setDeckIndex(0);
                  }}
                  placeholder="Tìm thuật ngữ (Văn minh, Hồi tỵ, ASEAN Way...)"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] py-2 pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setRetryWrongOnly(false);
                  setDeckIndex(0);
                }}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
              >
                <option value="ALL">Mọi trạng thái (Ưu tiên Mơ hồ)</option>
                <option value="review">Chỉ Mơ hồ ({reviewTermsCount})</option>
                <option value="unseen">Chưa học</option>
                <option value="mastered">Thuộc cứng ({masteredTermsCount})</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="grade-12-pill font-mono-archival inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums">
                <Flame className="h-3.5 w-3.5" /> Chuỗi: {sessionStreak}
              </span>

              {sessionWrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setRetryWrongOnly((v) => !v);
                    setDeckIndex(0);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition ${
                    retryWrongOnly
                      ? 'crit-pill'
                      : 'miss-pill hover:opacity-90'
                  }`}
                >
                  {retryWrongOnly
                    ? `Đang ôn thẻ vừa sai (${sessionWrongIds.length}) • Thoát`
                    : `Ôn lại riêng thẻ vừa sai (${sessionWrongIds.length})`}
                </button>
              )}

              <span className="match-pill font-mono-archival rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums">
                Thuộc cứng: {masteredTermsCount}/{glossaryData.length}
              </span>

              <div className="flex rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-0.5">
                <button
                  type="button"
                  onClick={() => setGlossaryView('deck')}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    glossaryView === 'deck'
                      ? 'bg-[var(--accent)] font-bold text-[var(--accent-on)]'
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
                      ? 'bg-[var(--accent)] font-bold text-[var(--accent-on)]'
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
                className="perspective-1000 h-[370px] w-full cursor-pointer sm:h-[345px]"
                onClick={() =>
                  setFlippedMap((prev) => ({ ...prev, [activeCard.id]: !prev[activeCard.id] }))
                }
              >
                <div
                  className={`flip-card-inner ${flippedMap[activeCard.id] ? 'is-flipped' : ''}`}
                >
                  {/* FRONT */}
                  <div
                    className={`flip-card-face archival-card ${gradeCardClass(activeCard.grade)} flex flex-col justify-between p-6 sm:p-8`}
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                      <span
                        className={`${gradePillClass(activeCard.grade)} font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold`}
                      >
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

                    <div className="flex items-center justify-center gap-1.5 border-t border-[var(--border)] pt-3 text-xs font-semibold text-[var(--accent-text)]">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>Bấm thẻ hoặc nhấn Space để lật đáp án</span>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="flip-card-face flip-card-back archival-card archival-brass-top flex flex-col justify-between overflow-y-auto p-6">
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                      <span className="font-serif-editorial text-sm font-bold text-[var(--accent-text)]">
                        {activeCard.term}
                      </span>
                      <span className="grade-12-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold">
                        Mặt đáp án
                      </span>
                    </div>

                    <div className="my-3 space-y-3">
                      <div className="rounded-lg border border-[var(--brass-border)] bg-[var(--brass-soft)]/60 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--brass-text)] uppercase">
                          <Sparkles className="h-3.5 w-3.5" />
                          Hiểu trực diện (1 câu nhớ ngay)
                        </div>
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                          {activeCard.plainMeaning || activeCard.definition}
                        </p>
                      </div>

                      <div className="space-y-2 text-xs leading-relaxed">
                        <p className="text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">Định nghĩa chuẩn: </strong>
                          {activeCard.definition}
                        </p>
                        {activeCard.examUsage && (
                          <div className="rounded-lg border border-[var(--match-border)] bg-[var(--match-bg)]/70 p-2.5 text-[var(--text-primary)]">
                            <strong className="text-[var(--match-text)]">Câu mẫu ăn điểm: </strong>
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

              {/* Deck Navigation + 3-State SRS Rating Actions (1/2/3) */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setDeckIndex((idx) => (idx - 1 + filteredTerms.length) % filteredTerms.length)
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" /> Trước
                </button>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => rateFlashcard(activeCard, 'unseen')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      (glossaryStatus[activeCard.id] || 'unseen') === 'unseen'
                        ? 'unseen-pill'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <Circle className="h-3.5 w-3.5" /> Chưa học (1)
                  </button>
                  <button
                    type="button"
                    onClick={() => rateFlashcard(activeCard, 'review')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      glossaryStatus[activeCard.id] === 'review'
                        ? 'miss-pill'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <HelpCircle className="h-3.5 w-3.5" /> Mơ hồ (2)
                  </button>
                  <button
                    type="button"
                    onClick={() => rateFlashcard(activeCard, 'mastered')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      glossaryStatus[activeCard.id] === 'mastered'
                        ? 'match-pill'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Thuộc cứng (3)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDeckIndex((idx) => (idx + 1) % filteredTerms.length)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  Sau <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Desktop Keyboard Shortcut Hint */}
              <div className="hidden items-center justify-center gap-2 text-[11px] text-[var(--text-muted)] md:flex">
                <Keyboard className="h-3.5 w-3.5" />
                <span>
                  Phím tắt: <strong>Space</strong> Lật thẻ • <strong>← / →</strong> Đổi thẻ •{' '}
                  <strong>1</strong> Chưa học • <strong>2</strong> Mơ hồ • <strong>3</strong> Thuộc cứng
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
                    className={`archival-card ${gradeCardClass(item.grade)} flex flex-col justify-between p-4`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`${gradePillClass(item.grade)} font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold`}
                        >
                          {item.gradeLabel}
                        </span>
                        {st === 'mastered' && (
                          <span className="match-pill rounded-full px-2 py-0.5 text-[10px] font-bold">
                            Thuộc cứng
                          </span>
                        )}
                        {st === 'review' && (
                          <span className="miss-pill rounded-full px-2 py-0.5 text-[10px] font-bold">
                            Mơ hồ
                          </span>
                        )}
                        {st === 'unseen' && (
                          <span className="unseen-pill rounded-full px-2 py-0.5 text-[10px] font-semibold">
                            Chưa học
                          </span>
                        )}
                      </div>
                      <h4 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                        {item.term}
                      </h4>
                      <p className="archival-brass-rule rounded-r-md p-2 text-xs font-medium text-[var(--text-primary)]">
                        {item.plainMeaning}
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.definition}
                      </p>
                    </div>

                    <div className="mt-3 flex gap-1.5 border-t border-[var(--border)] pt-3">
                      <button
                        type="button"
                        onClick={() => rateFlashcard(item, 'review')}
                        className={`flex-1 cursor-pointer rounded-lg border py-1 text-[11px] font-semibold ${
                          st === 'review'
                            ? 'miss-pill'
                            : 'border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        Mơ hồ
                      </button>
                      <button
                        type="button"
                        onClick={() => rateFlashcard(item, 'mastered')}
                        className={`flex-1 cursor-pointer rounded-lg border py-1 text-[11px] font-semibold ${
                          st === 'mastered'
                            ? 'match-pill'
                            : 'border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        Thuộc cứng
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
      {/* TAB 2: CLOZE DATE & ENTITY DRILL                             */}
      {/* ============================================================ */}
      {subTab === 'cloze' && (
        <div className="mx-auto max-w-3xl space-y-5">
          {/* Controls Bar */}
          <div className="archival-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setClozeMode('choice');
                  setClozeResult(null);
                  setClozeChoice(null);
                }}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  clozeMode === 'choice'
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                Trắc nghiệm 4 chọn
              </button>
              <button
                type="button"
                onClick={() => {
                  setClozeMode('type');
                  setClozeResult(null);
                  setClozeTyped('');
                }}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  clozeMode === 'type'
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                Tự gõ đáp án (Khó)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="match-pill font-mono-archival rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                Đúng: {clozeStats.correct}/{clozeStats.total}
              </span>
              <span className="grade-12-pill font-mono-archival rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                Chuỗi: {clozeStats.streak}
              </span>
              <button
                type="button"
                onClick={() => resetClozeRound(clozeSeed + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Bộ câu mới
              </button>
            </div>
          </div>

          {activeCloze ? (
            <section className={`archival-card ${gradeCardClass(activeCloze.grade)} space-y-5 p-5 sm:p-6`}>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div className="flex items-center gap-2">
                  <span className={`${gradePillClass(activeCloze.grade)} font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold`}>
                    Lớp {activeCloze.grade}
                  </span>
                  <span className="brass-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-semibold">
                    {activeCloze.kind === 'timeline-year' ? 'Điền mốc năm' : 'Điền thuật ngữ'}
                  </span>
                </div>
                <span className="font-mono-archival text-xs text-[var(--text-muted)] tabular-nums">
                  Câu {safeClozeIdx + 1} / {clozeDrills.length}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-editorial text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                  {activeCloze.prompt}
                </h3>
                {activeCloze.clue && (
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Gợi ý bối cảnh:</strong> {activeCloze.clue}
                  </p>
                )}
              </div>

              {clozeMode === 'choice' ? (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {activeCloze.options.map((opt, idx) => {
                    const isPicked = clozeChoice === opt;
                    const isAnswer = opt === activeCloze.answer;
                    let cls =
                      'border-[var(--border)] bg-[var(--bg-subtle)]/60 text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]';
                    if (clozeResult) {
                      if (isAnswer) cls = 'match-pill font-bold';
                      else if (isPicked && !isAnswer) cls = 'crit-pill font-bold';
                      else cls = 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-muted)] opacity-60';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(clozeResult)}
                        onClick={() => submitClozeChoice(opt)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg border p-3.5 text-left text-xs font-semibold transition disabled:cursor-default sm:text-sm ${cls}`}
                      >
                        <span className="font-mono-archival shrink-0 rounded border border-current/30 px-1.5 py-0.5 text-[10px] font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <form onSubmit={submitClozeTyped} className="space-y-3">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      disabled={Boolean(clozeResult)}
                      value={clozeTyped}
                      onChange={(e) => setClozeTyped(e.target.value)}
                      placeholder={
                        activeCloze.kind === 'timeline-year'
                          ? 'Gõ chính xác năm / mốc (vd: 1945 hoặc 28/07/1995)...'
                          : 'Gõ tên khái niệm / thuật ngữ lịch sử...'
                      }
                      className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:bg-[var(--bg-surface)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={Boolean(clozeResult) || !clozeTyped.trim()}
                      className="btn-accent cursor-pointer rounded-lg px-5 py-2.5 text-xs disabled:opacity-50"
                    >
                      Kiểm tra
                    </button>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Chế độ tự gõ kiểm tra mốc năm tuyệt đối chính xác (1946 không khớp 1945), hỗ trợ dấu thanh cũ/mới cho thuật ngữ.
                  </p>
                </form>
              )}

              {/* Feedback + Auto-Log to Error Notebook + Cheat-sheet Jump */}
              {clozeResult && (
                <div
                  className={`space-y-3 rounded-lg border p-4 text-xs leading-relaxed sm:text-sm ${
                    clozeResult.isCorrect
                      ? 'border-[var(--match-border)] bg-[var(--match-bg)]/55'
                      : 'border-[var(--crit-border)] bg-[var(--crit-bg)]/55'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className={clozeResult.isCorrect ? 'text-[var(--match-text)]' : 'text-[var(--crit-text)]'}>
                      {clozeResult.isCorrect
                        ? '✓ Chính xác!'
                        : `✗ Chưa đúng — Đáp án chuẩn: ${activeCloze.answer} (Đã tự lưu vào Sổ tay lỗi)`}
                    </strong>
                    {activeCloze.lessonId && onNavigateToLesson && (
                      <button
                        type="button"
                        onClick={() => onNavigateToLesson(activeCloze.lessonId)}
                        className="accent-pill inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Tờ phao Bài {lessonById.get(activeCloze.lessonId)?.code || ''}</span>
                      </button>
                    )}
                  </div>
                  <p className="text-[var(--text-primary)]">{activeCloze.explanation}</p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={goNextCloze}
                      className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs"
                    >
                      <span>Câu tiếp theo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </section>
          ) : (
            <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
              Chưa đủ dữ liệu Cloze cho bộ lọc này. Hãy chọn &ldquo;Tất cả&rdquo;.
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: TIMELINE ORDERING DRILL (VN <-> TG Đồng đại)          */}
      {/* ============================================================ */}
      {subTab === 'order' && (
        <div className="mx-auto max-w-3xl space-y-5">
          <div className="archival-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOrderMode('sync')}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  orderMode === 'sync'
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                Đồng đại VN ↔ Thế giới
              </button>
              <button
                type="button"
                onClick={() => setOrderMode('grade')}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  orderMode === 'grade'
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                Theo khối lớp đang chọn
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 text-xs">
                {[4, 5, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setOrderCount(n)}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                      orderCount === n
                        ? 'bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {n} mốc
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setOrderSeed((s) => s + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Đổi lượt mới
              </button>
            </div>
          </div>

          <section className="archival-card archival-accent-top space-y-4 p-5 sm:p-6">
            <div>
              <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                Sắp xếp {activeOrderIds.length} sự kiện từ SỚM NHẤT (#1) → MUỘN NHẤT (#{activeOrderIds.length})
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Dùng nút <strong>↑ / ↓</strong> hoặc chạm lần lượt 2 thẻ để đổi chỗ nhanh (tối ưu cả chuột và màn hình điện thoại).
              </p>
            </div>

            <div className="space-y-2.5">
              {activeOrderIds.map((id, idx) => {
                const card = cardById.get(id);
                if (!card) return null;
                const diff = orderChecked?.diffs?.[idx];
                const isSelected = selectedSwapIdx === idx;

                return (
                  <div
                    key={id}
                    className={`flex items-center gap-2.5 rounded-lg border p-3 transition ${
                      diff
                        ? diff.isCorrect
                          ? 'border-[var(--match-border)] bg-[var(--match-bg)]/50'
                          : 'border-[var(--crit-border)] bg-[var(--crit-bg)]/50'
                        : isSelected
                          ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] ring-1 ring-[var(--border-strong)]'
                          : 'border-[var(--border)] bg-[var(--bg-surface)]'
                    }`}
                  >
                    <span className="font-mono-archival flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-primary)]">
                      #{idx + 1}
                    </span>

                    <button
                      type="button"
                      disabled={Boolean(orderChecked)}
                      onClick={() => handleTapSwap(idx)}
                      className="min-w-0 flex-1 cursor-pointer text-left disabled:cursor-default"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`${gradePillClass(card.grade)} font-mono-archival inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold`}>
                          {card.scope === 'VN' ? <MapPin className="h-2.5 w-2.5" /> : <Globe className="h-2.5 w-2.5" />}
                          {card.scope === 'VN' ? 'Việt Nam' : 'Thế giới'} • L{card.grade}
                        </span>
                        {diff && (
                          <span
                            className={`font-mono-archival rounded px-1.5 py-0.5 text-[10px] font-bold ${
                              diff.isCorrect ? 'match-pill' : 'crit-pill'
                            }`}
                          >
                            {card.year} • {diff.isCorrect ? 'Đúng vị trí' : `Đúng là #${diff.correctIndex + 1}`}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        {card.displayTitle}
                      </div>
                    </button>

                    {!orderChecked && (
                      <div className="flex shrink-0 flex-col gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveOrderCard(idx, idx - 1)}
                          aria-label={`Đưa sự kiện ${idx + 1} lên trên`}
                          className="cursor-pointer rounded border border-[var(--border)] bg-[var(--bg-subtle)] p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === activeOrderIds.length - 1}
                          onClick={() => moveOrderCard(idx, idx + 1)}
                          aria-label={`Đưa sự kiện ${idx + 1} xuống dưới`}
                          className="cursor-pointer rounded border border-[var(--border)] bg-[var(--bg-subtle)] p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!orderChecked ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-[var(--text-muted)]">
                  {selectedSwapIdx !== null
                    ? `Đang chọn thẻ #${selectedSwapIdx + 1} — chạm vào thẻ khác để hoán đổi`
                    : 'Mọi mốc được lọc tự động không chồng lấn năm.'}
                </span>
                <button
                  type="button"
                  onClick={checkTimelineOrder}
                  className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-5 py-2.5 text-xs"
                >
                  <Check className="h-4 w-4" /> Kiểm tra thứ tự
                </button>
              </div>
            ) : (
              <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/75 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className={orderChecked.isPerfect ? 'text-[var(--match-text)]' : 'text-[var(--crit-text)]'}>
                    {orderChecked.isPerfect
                      ? `✓ Tuyệt đối chuẩn xác (${orderChecked.correctPositions}/${orderChecked.total})!`
                      : `Đúng ${orderChecked.correctPositions}/${orderChecked.total} vị trí — các mốc lệch đã lưu vào Sổ tay lỗi.`}
                  </strong>
                  <button
                    type="button"
                    onClick={() => setOrderSeed((s) => s + 1)}
                    className="btn-accent inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs"
                  >
                    Lượt tiếp theo <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {!orderChecked.isPerfect && (
                  <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-xs">
                    <div className="font-bold text-[var(--text-primary)]">Trục thời gian đúng (sớm → muộn):</div>
                    {orderRound.correctOrder.map((c, i) => (
                      <div key={c.id} className="flex flex-wrap items-center justify-between gap-2">
                        <span>
                          <strong className="font-mono-archival text-[var(--accent-text)]">
                            #{i + 1} ({c.year}):
                          </strong>{' '}
                          {c.fullTitle}
                        </span>
                        {c.lessonId && onNavigateToLesson && (
                          <button
                            type="button"
                            onClick={() => onNavigateToLesson(c.lessonId)}
                            className="text-[11px] font-semibold text-[var(--accent-text)] hover:underline"
                          >
                            Bài {lessonById.get(c.lessonId)?.code} →
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 4: REFLEX COMPARISON MATRIX & TIMELINE MASKING           */}
      {/* ============================================================ */}
      {subTab === 'matrix' && (
        <div className="space-y-5">
          {/* Inner Switcher: Comparison Matrix vs Reflex Timeline */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-1">
              <button
                type="button"
                onClick={() => setMatrixInnerTab('compare')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                  matrixInnerTab === 'compare'
                    ? 'bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" /> Ma trận So sánh ({comparisonsData.length} cặp)
              </button>
              <button
                type="button"
                onClick={() => setMatrixInnerTab('timeline')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                  matrixInnerTab === 'timeline'
                    ? 'bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" /> Trục Niên biểu Tự che ({timelineData.length} mốc)
              </button>
            </div>
          </div>

          {matrixInnerTab === 'compare' ? (
            filteredComparisons.length === 0 ? (
              <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
                Không có cặp so sánh nào trong khối lớp đang chọn. Hãy chọn &ldquo;Tất cả&rdquo;.
              </div>
            ) : (
              <div className="space-y-5">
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
                          setQuizRowIndex(null);
                        }}
                        className={`cursor-pointer rounded-lg border p-3 text-left transition ${gradeCardClass(pair.grade)} ${
                          isSelected
                            ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] shadow-xs'
                            : 'border-[var(--border)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={`font-mono-archival text-[11px] font-bold uppercase ${
                              isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            Cặp #{pair.number}
                          </span>
                          <span
                            className={`${gradePillClass(pair.grade)} font-mono-archival rounded px-1.5 py-0.5 text-[10px] font-bold`}
                          >
                            {pair.grade === 'MIX' ? 'L11–12' : `Lớp ${pair.grade}`}
                          </span>
                        </div>
                        <div className="mt-1 line-clamp-2 text-xs font-semibold text-[var(--text-primary)]">
                          {pair.title.replace(/^Cặp \d+:\s*/, '')}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Matrix Card */}
                <section className="archival-card archival-accent-top space-y-5 p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[var(--accent-text)]">
                        <GitCompareArrows className="h-4 w-4" />
                        <span className="font-mono-archival text-xs font-bold uppercase">
                          Ma trận Phản xạ #{activeComp.number}
                        </span>
                      </div>
                      <h3 className="font-serif-editorial mt-1 text-xl font-bold text-[var(--text-primary)]">
                        {activeComp.title.replace(/^Cặp \d+:\s*/, '')}
                      </h3>
                    </div>

                    {/* Reflex Controls: Che/Hiện toàn bộ + Kiểm nhanh 1 dòng ngẫu nhiên + Mode presets */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleAllCompareMask}
                        className="btn-accent inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs"
                      >
                        {compareMode === 'full' ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" /> Che toàn bộ
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" /> Hiện toàn bộ
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={triggerRandomCompareRowQuiz}
                        className="brass-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition hover:opacity-90"
                      >
                        <Dices className="h-3.5 w-3.5" /> Kiểm nhanh 1 dòng ngẫu nhiên
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {COMPARE_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectCompareMode(m.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                          compareMode === m.id && quizRowIndex === null
                            ? 'border-[var(--accent)] bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {activeComp.quickTakeaway && (
                    <div className="archival-brass-rule rounded-r-lg p-3.5 text-xs leading-relaxed sm:text-sm">
                      <strong className="text-[var(--brass-text)]">Chốt bản chất khác biệt: </strong>
                      <span className="font-medium text-[var(--text-primary)]">
                        {activeComp.quickTakeaway}
                      </span>
                    </div>
                  )}

                  <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] uppercase">
                      <Equal className="h-3.5 w-3.5" /> Điểm giống nhau cốt lõi
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                      {activeComp.similarities}
                    </p>
                  </div>

                  {/* Horizontal Comparison Table — Per-cell click-to-reveal */}
                  <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                    <table className="archival-table min-w-[600px] text-xs sm:text-sm">
                      <thead>
                        <tr>
                          <th className="w-1/5">Tiêu chí</th>
                          <th className="w-2/5">{activeComp.headerA}</th>
                          <th className="w-2/5">{activeComp.headerB}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeComp.rows.map((row, idx) => {
                          const keyA = `${activeComp.id}-A-${idx}`;
                          const keyB = `${activeComp.id}-B-${idx}`;
                          const isQuizTarget = quizRowIndex === idx;
                          const canMaskA = compareMode === 'hideA' || compareMode === 'hideAll';
                          const canMaskB = compareMode === 'hideB' || compareMode === 'hideAll';
                          const maskA = canMaskA && !revealedCompareCells[keyA];
                          const maskB = canMaskB && !revealedCompareCells[keyB];

                          return (
                            <tr
                              key={idx}
                              className={isQuizTarget ? 'ring-2 ring-inset ring-[var(--brass)]' : ''}
                            >
                              <td className="font-semibold text-[var(--text-primary)]">
                                {isQuizTarget && (
                                  <span className="brass-pill font-mono-archival mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold">
                                    Dòng kiểm nhanh
                                  </span>
                                )}
                                <div>{row.criterion}</div>
                              </td>
                              <td>
                                {canMaskA ? (
                                  <button
                                    type="button"
                                    onClick={() => toggleRevealCompareCell(keyA)}
                                    className={`w-full cursor-pointer rounded-md p-2 text-left transition ${
                                      maskA
                                        ? 'border border-dashed border-[var(--brass)] bg-[var(--brass-soft)] text-center text-xs font-semibold text-[var(--brass-text)]'
                                        : 'border border-[var(--match-border)] bg-[var(--match-bg)]/60 text-[var(--text-primary)]'
                                    }`}
                                  >
                                    {maskA ? 'Bấm để lật đáp án cột A' : row.sideA}
                                  </button>
                                ) : (
                                  <span className="text-[var(--text-secondary)]">{row.sideA}</span>
                                )}
                              </td>
                              <td>
                                {canMaskB ? (
                                  <button
                                    type="button"
                                    onClick={() => toggleRevealCompareCell(keyB)}
                                    className={`w-full cursor-pointer rounded-md p-2 text-left transition ${
                                      maskB
                                        ? 'border border-dashed border-[var(--brass)] bg-[var(--brass-soft)] text-center text-xs font-semibold text-[var(--brass-text)]'
                                        : 'border border-[var(--match-border)] bg-[var(--match-bg)]/60 text-[var(--text-primary)]'
                                    }`}
                                  >
                                    {maskB ? 'Bấm để lật đáp án cột B' : row.sideB}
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
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] uppercase">
                      <Lightbulb className="h-4 w-4" /> 3 nguyên nhân sâu xa của sự khác biệt
                    </div>
                    <div className="grid gap-2.5 md:grid-cols-3">
                      {activeComp.threeCauses.map((cause, idx) => {
                        const keyC = `${activeComp.id}-C-${idx}`;
                        const canMaskC = compareMode === 'hideCauses' || compareMode === 'hideAll';
                        const maskC = canMaskC && !revealedCompareCells[keyC];

                        if (canMaskC) {
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => toggleRevealCompareCell(keyC)}
                              className={`cursor-pointer rounded-lg border p-3.5 text-left text-xs leading-relaxed transition ${
                                maskC
                                  ? 'border-dashed border-[var(--brass)] bg-[var(--brass-soft)] text-center font-semibold text-[var(--brass-text)]'
                                  : 'border-[var(--match-border)] bg-[var(--match-bg)]/60 text-[var(--text-primary)]'
                              }`}
                            >
                              {maskC ? `Nguyên nhân #${idx + 1} • Bấm để lật đáp án` : cause}
                            </button>
                          );
                        }
                        return (
                          <div
                            key={idx}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"
                          >
                            <span className="accent-pill font-mono-archival mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold">
                              #{idx + 1}
                            </span>
                            {cause}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>
              </div>
            )
          ) : (
            /* Reflex Timeline Masking View (47 Milestones) */
            <div className="space-y-5">
              <section className="archival-card space-y-3 p-4">
                <div className="grid gap-2.5 md:grid-cols-4">
                  <div className="relative md:col-span-2">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={timelineQuery}
                      onChange={(e) => setTimelineQuery(e.target.value)}
                      placeholder="Tìm theo năm (1945, 1986, 2025...) hoặc sự kiện..."
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] py-2 pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                    />
                  </div>

                  <select
                    value={timelineScope}
                    onChange={(e) => setTimelineScope(e.target.value)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <option value="ALL">Cả Việt Nam &amp; Thế giới</option>
                    <option value="VN">Lịch sử Việt Nam</option>
                    <option value="TG">Lịch sử Thế giới</option>
                  </select>

                  <select
                    value={timelineLevelMode}
                    onChange={(e) => setTimelineLevelMode(e.target.value)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <option value="GLOBAL">Theo cấp Header ({LEVEL_LABELS[level]})</option>
                    <option value="ALL">Tất cả cấp độ</option>
                    <option value="CAP_TRUONG">Chỉ Cấp Trường</option>
                    <option value="CAP_CUM">Chỉ Cấp Cụm</option>
                    <option value="CAP_TINH">Chỉ Cấp Tỉnh/TP</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {TIMELINE_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectTimelineMode(m.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                          timelineMode === m.id
                            ? 'border-[var(--accent)] bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                    {timelineMode !== 'full' && (
                      <button
                        type="button"
                        onClick={toggleAllTimelineReveals}
                        className="brass-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold"
                      >
                        <Eye className="h-3.5 w-3.5" /> Mở / Che tất cả
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={pickRandomTimelineSpotlight}
                      className="brass-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold"
                    >
                      <Dices className="h-3.5 w-3.5" /> Kiểm nhanh 1 mốc ngẫu nhiên
                    </button>
                    {spotlightTimelineId && (
                      <button
                        type="button"
                        onClick={() => setSpotlightTimelineId(null)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        <X className="h-3 w-3" /> Hiện lại đủ danh sách
                      </button>
                    )}
                  </div>

                  <span className="font-mono-archival text-xs text-[var(--text-muted)] tabular-nums">
                    Hiển thị <strong className="text-[var(--accent-text)]">{filteredTimeline.length}</strong> /{' '}
                    {timelineData.length} mốc
                  </span>
                </div>
              </section>

              {filteredTimeline.length === 0 ? (
                <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
                  Không có mốc niên biểu nào khớp với bộ lọc hiện tại.
                </div>
              ) : (
                <div className="timeline-spine space-y-3.5">
                  {(spotlightTimelineId
                    ? filteredTimeline.filter((it) => it.id === spotlightTimelineId)
                    : filteredTimeline
                  ).map((item) => {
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
                        className={`timeline-node archival-card ${gradeCardClass(item.grade)} p-4 sm:p-5 ${
                          timelineMode !== 'full' ? 'archival-card-interactive cursor-pointer' : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                                hideYear
                                  ? 'border border-dashed border-[var(--brass)] bg-[var(--brass-soft)] text-[var(--brass-text)]'
                                  : 'grade-12-active'
                              }`}
                            >
                              {hideYear ? '[ ? Năm nào? • Bấm lật ]' : item.year}
                            </span>
                            <span
                              className={`${gradePillClass(item.grade)} font-mono-archival inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold`}
                            >
                              {item.scope === 'VN' ? (
                                <MapPin className="h-3 w-3" />
                              ) : (
                                <Globe className="h-3 w-3" />
                              )}
                              {item.scope === 'VN' ? 'Việt Nam' : 'Thế giới'} • L{item.grade}
                            </span>
                          </div>

                          {item.memoryCue && (
                            <span className="grade-11-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-semibold">
                              {item.memoryCue}
                            </span>
                          )}
                        </div>

                        <h4 className="font-serif-editorial mt-2 text-base font-bold text-[var(--text-primary)]">
                          {hideTitle ? (
                            <span className="inline-block rounded border border-dashed border-[var(--brass)] bg-[var(--brass-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brass-text)]">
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
                            <strong className="text-[var(--accent-text)]">Sự kiện: </strong>
                            {item.causalChain?.action}
                          </div>
                          <div
                            className={`rounded-lg p-2.5 ${
                              hideImpact
                                ? 'border border-dashed border-[var(--brass)] bg-[var(--brass-soft)] text-center font-semibold text-[var(--brass-text)]'
                                : 'border border-[var(--match-border)] bg-[var(--match-bg)]/50 text-[var(--text-primary)]'
                            }`}
                          >
                            {hideImpact ? (
                              '[ ? Hệ quả lịch sử? • Bấm để lật ]'
                            ) : (
                              <>
                                <strong className="text-[var(--match-text)]">Hệ quả: </strong>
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
      )}
    </div>
  );
}
