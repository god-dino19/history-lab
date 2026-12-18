import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Columns3,
  Eye,
  EyeOff,
  FileCheck2,
  Flame,
  HelpCircle,
  Layers,
  Printer,
  Search,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import microLessons from '../data/microLessons.json';
import lessonRelations from '../data/lessonRelations.json';
import timelineData from '../data/timeline.json';
import comparisonsData from '../data/comparisons.json';
import examBank from '../data/examBank.json';
import { levelRank } from '../hooks/useHistoryLab';
import GlossaryHighlighter from '../components/GlossaryHighlighter';
import ClozeText from '../components/ClozeText';
import { extractClozeIdsFromList } from '../utils/cloze';
import VisualFlowchart from '../components/VisualFlowchart';

const SCOPE_TABS = [
  { id: '11', label: 'Lớp 11 (Trọng tâm 1)' },
  { id: '12', label: 'Lớp 12' },
  { id: '10', label: 'Lớp 10 & Nâng cao' },
  { id: 'ALL', label: 'Tất cả 19 bài' },
];

const VIEW_MODES = [
  { id: 'study', label: '📖 Học hiểu', desc: 'Đầy đủ sơ đồ & phân tích phân tầng' },
  { id: 'cheatsheet', label: '⚡ Tờ phao 60s', desc: 'Chỉ giữ khung cốt lõi & từ khóa ăn điểm' },
  { id: 'recall', label: '🧠 Test tự nhẩm', desc: 'Che từ khóa Barem để tự kiểm tra trí nhớ' },
];

const MASTERY_META = {
  unseen: {
    label: 'Chưa học',
    badgeClass: 'border border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-muted)]',
    icon: Circle,
  },
  shaky: {
    label: 'Mơ hồ',
    badgeClass: 'barem-pill',
    icon: HelpCircle,
  },
  mastered: {
    label: 'Thuộc cứng',
    badgeClass: 'emerald-pill',
    icon: CheckCircle2,
  },
};

const LEVEL_LABELS = {
  CAP_TRUONG: 'Cấp Trường',
  CAP_CUM: 'Cấp Cụm',
  CAP_TINH: 'Cấp Tỉnh/TP',
};

export default function MicroLessonsModule({
  level,
  examScope = '11',
  setExamScope,
  lessonViewMode = 'study',
  setLessonViewMode,
  lessonMastery = {},
  setLessonMasteryStatus,
  initialLessonId = null,
  onNavigateToExam,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [shakyOnly, setShakyOnly] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState(initialLessonId);
  const [printSheetMode, setPrintSheetMode] = useState(false);

  // Reader interactive states
  const [clozeRevealedMap, setClozeRevealedMap] = useState({});
  const [hideBaremKeywords, setHideBaremKeywords] = useState(lessonViewMode === 'recall');
  const [revealedBaremIdx, setRevealedBaremIdx] = useState({});
  const [localCumOpen, setLocalCumOpen] = useState(null); // null => follow global level
  const [localTinhOpen, setLocalTinhOpen] = useState(null);
  const [practiceTab, setPracticeTab] = useState('sample'); // sample | timeline | compare | exam
  const [splitSampleLayers, setSplitSampleLayers] = useState(true);

  const handleSelectViewMode = (mode) => {
    setLessonViewMode?.(mode);
    if (mode === 'recall') {
      setClozeRevealedMap({});
      setHideBaremKeywords(true);
      setRevealedBaremIdx({});
    } else {
      setHideBaremKeywords(false);
    }
  };

  const openLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    setClozeRevealedMap({});
    setRevealedBaremIdx({});
    setHideBaremKeywords(lessonViewMode === 'recall');
    setLocalCumOpen(null);
    setLocalTinhOpen(null);
    setPracticeTab('sample');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scopeLessons = useMemo(() => {
    return [...microLessons]
      .filter((l) => (examScope === 'ALL' ? true : l.grade === examScope))
      .sort((a, b) => a.order - b.order);
  }, [examScope]);

  const scopeStats = useMemo(() => {
    let mastered = 0;
    let shaky = 0;
    for (const l of scopeLessons) {
      const st = lessonMastery[l.id] || 'unseen';
      if (st === 'mastered') mastered += 1;
      else if (st === 'shaky') shaky += 1;
    }
    const total = scopeLessons.length;
    const unseen = Math.max(0, total - mastered - shaky);
    return { total, mastered, shaky, unseen };
  }, [scopeLessons, lessonMastery]);

  // Smart 15-minute queue: up to 3 lessons prioritizing 'shaky', then 'unseen'
  const dailyQueue = useMemo(() => {
    const shakyList = scopeLessons.filter((l) => (lessonMastery[l.id] || 'unseen') === 'shaky');
    const unseenList = scopeLessons.filter((l) => (lessonMastery[l.id] || 'unseen') === 'unseen');
    return [...shakyList, ...unseenList].slice(0, 3);
  }, [scopeLessons, lessonMastery]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopeLessons.filter((l) => {
      const st = lessonMastery[l.id] || 'unseen';
      if (shakyOnly && st !== 'shaky') return false;
      if (q) {
        const hay = `${l.code} ${l.title} ${l.topicTitle} ${l.oneLineHook || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [scopeLessons, lessonMastery, shakyOnly, searchQuery]);

  const groupedByTopic = useMemo(() => {
    const map = new Map();
    for (const lesson of filteredLessons) {
      if (!map.has(lesson.topicId)) {
        map.set(lesson.topicId, {
          topicId: lesson.topicId,
          topicTitle: lesson.topicTitle,
          grade: lesson.grade,
          lessons: [],
        });
      }
      map.get(lesson.topicId).lessons.push(lesson);
    }
    return [...map.values()];
  }, [filteredLessons]);

  const activeLesson = useMemo(
    () => microLessons.find((l) => l.id === activeLessonId) || null,
    [activeLessonId],
  );

  const orderedAll = useMemo(
    () => [...microLessons].sort((a, b) => a.order - b.order),
    [],
  );

  // ============================================================
  // 4-STAGE SMART READER VIEW
  // ============================================================
  if (activeLesson) {
    const masteryStatus = lessonMastery[activeLesson.id] || 'unseen';
    const rel = lessonRelations[activeLesson.id] || {
      timelineIds: [],
      comparisonIds: [],
      examIds: [],
      glossaryIds: [],
    };

    const relatedTimelines = timelineData.filter((t) => rel.timelineIds.includes(t.id));
    const relatedComparisons = comparisonsData.filter((c) => rel.comparisonIds.includes(c.id));
    const relatedExams = examBank.filter((e) => rel.examIds.includes(e.id));

    const corePoints = activeLesson.cheatSheet?.corePoints || [];
    const allClozeIds = extractClozeIdsFromList(corePoints);
    const revealedClozeCount = allClozeIds.filter((id) => Boolean(clozeRevealedMap[id])).length;
    const allClozeRevealed = allClozeIds.length > 0 && revealedClozeCount === allClozeIds.length;

    const rank = levelRank(level);
    const isCumExpanded = localCumOpen !== null ? localCumOpen : rank >= 2;
    const isTinhExpanded = localTinhOpen !== null ? localTinhOpen : rank >= 3;

    const currentIdx = orderedAll.findIndex((l) => l.id === activeLesson.id);
    const prevLesson = currentIdx > 0 ? orderedAll[currentIdx - 1] : null;
    const nextLesson = currentIdx < orderedAll.length - 1 ? orderedAll[currentIdx + 1] : null;

    const samplePara = activeLesson.examApplication?.sampleParagraph;
    const isStructuredSample = samplePara && typeof samplePara === 'object';

    const jumpSections = [
      { id: 'sec-target', label: '0. Đích đề thi' },
      { id: 'sec-hook', label: '1. Bản chất & Công thức' },
      { id: 'sec-flow', label: '2. Sơ đồ 4 bước' },
      { id: 'sec-cheatsheet', label: '3. Tờ phao 60s' },
      ...(lessonViewMode === 'study' ? [{ id: 'sec-analysis', label: '4. Phân tích phân tầng' }] : []),
      { id: 'sec-traps', label: '5. Từ khóa & Bẫy sai' },
      { id: 'sec-practice', label: '6. Thực chiến ngay' },
    ];

    const scrollToSection = (secId) => {
      const el = document.getElementById(secId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return (
      <div className="space-y-6">
        {/* Sticky Reader Control Bar */}
        <div className="sticky top-15 z-20 -mx-4 border-b border-[var(--border-ink)] bg-[var(--bg-canvas)]/95 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setActiveLessonId(null)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Danh sách bài</span>
            </button>

            {/* 3 View Modes Switcher */}
            <div
              className="flex flex-wrap items-center rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-1"
              role="group"
              aria-label="Chế độ đọc bài học"
            >
              {VIEW_MODES.map((m) => {
                const active = lessonViewMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectViewMode(m.id)}
                    title={m.desc}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition ${
                      active
                        ? 'bg-[var(--accent-crimson)] text-white shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            {/* 3-State Mastery Selector */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setLessonMasteryStatus?.(
                    activeLesson.id,
                    masteryStatus === 'shaky' ? 'unseen' : 'shaky',
                  )
                }
                className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  masteryStatus === 'shaky'
                    ? 'barem-pill shadow-xs'
                    : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Mơ hồ</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setLessonMasteryStatus?.(
                    activeLesson.id,
                    masteryStatus === 'mastered' ? 'unseen' : 'mastered',
                  )
                }
                className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  masteryStatus === 'mastered'
                    ? 'emerald-pill shadow-xs'
                    : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Thuộc cứng</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Reader Layout with Desktop Mini Jump Rail */}
        <div className="grid gap-6 xl:grid-cols-12">
          {/* Desktop Mini Jump Rail */}
          <aside className="hidden xl:col-span-3 xl:block">
            <div className="archival-card sticky top-32 space-y-3 p-4">
              <div className="font-mono-archival text-[11px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                Mục lục bài {activeLesson.code}
              </div>
              <nav className="space-y-1" aria-label="Nhảy nhanh tới các khối trong bài">
                {jumpSections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="block w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-crimson)]"
                  >
                    {sec.label}
                  </button>
                ))}
              </nav>

              <div className="border-t border-[var(--border-ink)] pt-3 text-[11px] text-[var(--text-muted)]">
                <div className="flex items-center justify-between">
                  <span>Thời lượng đọc:</span>
                  <strong className="font-mono-archival text-[var(--text-primary)]">
                    ~{activeLesson.estimatedMinutes} phút
                  </strong>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>Từ khóa Barem:</span>
                  <strong className="font-mono-archival text-[var(--accent-bronze)]">
                    {activeLesson.step4BaremTraps?.keywords?.length || 0} cụm
                  </strong>
                </div>
              </div>
            </div>
          </aside>

          {/* Lesson Content Column */}
          <div className="space-y-6 xl:col-span-9">
            {/* Lesson Title Banner */}
            <header className="archival-card p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                  Bài {activeLesson.code} • Lớp {activeLesson.grade}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  {activeLesson.topicTitle}
                </span>
                <span className="font-mono-archival ml-auto inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5" /> ~{activeLesson.estimatedMinutes} phút
                </span>
              </div>
              <h2 className="font-serif-editorial mt-2.5 text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
                {activeLesson.title}
              </h2>
            </header>

            {/* BLOCK 0: Đích đề thi */}
            {activeLesson.cheatSheet?.examPatterns?.length > 0 && (
              <section
                id="sec-target"
                className="scroll-mt-32 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/75 p-5"
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--accent-crimson)] uppercase">
                  <Target className="h-4 w-4" />
                  Khối 0 • Đích đề thi HSG thường hỏi bài này như thế nào?
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  {activeLesson.cheatSheet.examPatterns.map((pat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-archival mt-0.5 text-xs font-bold text-[var(--accent-crimson)]">
                        {idx + 1}.
                      </span>
                      <span>{pat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* BLOCK 1: Bản chất 10 giây & Công thức nhớ */}
            <section id="sec-hook" className="archival-card scroll-mt-32 space-y-4 p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--accent-bronze)] uppercase">
                <Sparkles className="h-4 w-4" />
                Khối 1 • Bản chất 10 giây &amp; Công thức neo trí nhớ
              </div>

              <p className="font-serif-editorial text-lg font-semibold leading-relaxed text-[var(--text-primary)] sm:text-xl">
                &ldquo;{activeLesson.oneLineHook}&rdquo;
              </p>

              {activeLesson.memoryFormula && (
                <div className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/55 p-4">
                  <div className="font-mono-archival text-[11px] font-bold tracking-wider text-[var(--accent-bronze)] uppercase">
                    Công thức khung xương toàn bài
                  </div>
                  <div className="font-mono-archival mt-1 text-xs font-bold leading-relaxed text-[var(--text-primary)] sm:text-sm">
                    {activeLesson.memoryFormula}
                  </div>
                </div>
              )}
            </section>

            {/* BLOCK 2: Sơ đồ 4 bước */}
            {activeLesson.visualFlow?.length > 0 && (
              <section id="sec-flow" className="archival-card scroll-mt-32 space-y-4 p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--accent-crimson)] uppercase">
                    <Layers className="h-4 w-4" />
                    Khối 2 • Sơ đồ Nhân – Quả 4 Bước
                  </div>
                  <span className="font-mono-archival text-[11px] text-[var(--text-muted)]">
                    Input → Process → Pivot → Output
                  </span>
                </div>
                <VisualFlowchart steps={activeLesson.visualFlow} />
              </section>
            )}

            {/* BLOCK 3: Tờ Phao 60 giây (ClozeText) */}
            <section
              id="sec-cheatsheet"
              className="archival-card scroll-mt-32 border-[var(--accent-bronze-border)] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--accent-bronze)] uppercase">
                  <Zap className="h-4 w-4" />
                  Khối 3 • Tờ Phao 60 giây (Khung xương ăn điểm 0,25đ)
                </div>

                {lessonViewMode === 'recall' ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="emerald-pill font-mono-archival rounded-full px-3 py-1 text-xs font-bold tabular-nums">
                      Đã tự nhớ {revealedClozeCount} / {allClozeIds.length} từ khóa
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (allClozeRevealed) {
                          setClozeRevealedMap({});
                        } else {
                          const full = {};
                          for (const id of allClozeIds) full[id] = true;
                          setClozeRevealedMap(full);
                        }
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                    >
                      {allClozeRevealed ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" /> Che lại tất cả
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" /> Lật tất cả
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelectViewMode('recall')}
                    className="barem-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition hover:opacity-85"
                  >
                    <Brain className="h-3.5 w-3.5" /> Chuyển sang Test tự nhẩm
                  </button>
                )}
              </div>

              <ul className="mt-4 space-y-3">
                {corePoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/55 p-3.5 text-sm"
                  >
                    <span className="barem-pill font-mono-archival mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold">
                      {idx + 1}
                    </span>
                    <ClozeText
                      text={pt}
                      tokenPrefix={`item-${idx}`}
                      mode={lessonViewMode === 'recall' ? 'recall' : 'highlight'}
                      revealedMap={clozeRevealedMap}
                      onToggleToken={(tokId) =>
                        setClozeRevealedMap((prev) => ({ ...prev, [tokId]: !prev[tokId] }))
                      }
                    />
                  </li>
                ))}
              </ul>
            </section>

            {/* BLOCK 4: Phân tích phân tầng (Hidden in cheatsheet / recall modes) */}
            {lessonViewMode === 'study' && (
              <section id="sec-analysis" className="archival-card scroll-mt-32 space-y-6 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--accent-crimson)] uppercase">
                      <BookOpen className="h-4 w-4" />
                      Khối 4 • Phân tích phân tầng (Trường → Cụm → Tỉnh)
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Các thuật ngữ gạch chân nét đứt có thể bấm vào để xem giải nghĩa nhanh.
                    </p>
                  </div>
                  <span className="crimson-pill font-mono-archival rounded-full px-3 py-1 text-xs font-semibold">
                    Đang bật: {LEVEL_LABELS[level] || 'Cấp Trường'}
                  </span>
                </div>

                {/* Overview + Cấp Trường 4-Box Core Axis */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 p-4">
                    <div className="font-mono-archival mb-1.5 text-[11px] font-bold text-[var(--accent-crimson)] uppercase">
                      Hiểu nhanh toàn cảnh (30 giây)
                    </div>
                    <GlossaryHighlighter
                      text={activeLesson.step1Overview}
                      className="text-sm text-[var(--text-primary)]"
                    />
                  </div>

                  <div className="grid gap-3.5 md:grid-cols-2">
                    {[
                      { key: 'context', num: '01', title: 'Bối cảnh lịch sử' },
                      { key: 'policy', num: '02', title: 'Chủ trương / Quyết sách' },
                      { key: 'turningPoint', num: '03', title: 'Diễn biến / Bước ngoặt cốt lõi' },
                      { key: 'outcome', num: '04', title: 'Kết quả bước đầu' },
                    ].map((box) => (
                      <div
                        key={box.key}
                        className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-4"
                      >
                        <div className="mb-2 flex items-center gap-2">
                          <span className="font-mono-archival rounded bg-[var(--accent-crimson)] px-1.5 py-0.5 text-[11px] font-bold text-white">
                            {box.num}
                          </span>
                          <h4 className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                            {box.title}
                          </h4>
                        </div>
                        <GlossaryHighlighter
                          text={activeLesson.step2CoreAxis?.[box.key]}
                          className="text-xs text-[var(--text-secondary)] sm:text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Accordion: Cấp Cụm */}
                <div className="overflow-hidden rounded-xl border border-[var(--border-ink)]">
                  <button
                    type="button"
                    onClick={() => setLocalCumOpen(!isCumExpanded)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 bg-[var(--bg-subtle)] px-4 py-3 text-left transition hover:bg-[var(--bg-hover)]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold">
                        Cấp Cụm • Vận dụng
                      </span>
                      <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                        Bản chất, Nghệ thuật chỉ đạo &amp; Ý nghĩa lịch sử
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-crimson)]">
                      {isCumExpanded ? (
                        <>
                          Thu gọn <ChevronUp className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Mở xem nhanh <ChevronDown className="h-4 w-4" />
                        </>
                      )}
                    </span>
                  </button>

                  {isCumExpanded && (
                    <div className="grid gap-3.5 bg-[var(--bg-surface)] p-4 md:grid-cols-3">
                      <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/45 p-3.5">
                        <div className="mb-1.5 text-xs font-bold text-[var(--accent-crimson)] uppercase">
                          Bản chất / Tính chất
                        </div>
                        <GlossaryHighlighter
                          text={activeLesson.step3DeepAnalysis?.capCum?.nature}
                          className="text-xs text-[var(--text-primary)]"
                        />
                      </div>
                      <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/45 p-3.5">
                        <div className="mb-1.5 text-xs font-bold text-[var(--accent-crimson)] uppercase">
                          Nghệ thuật chỉ đạo
                        </div>
                        <GlossaryHighlighter
                          text={activeLesson.step3DeepAnalysis?.capCum?.leadershipArt}
                          className="text-xs text-[var(--text-primary)]"
                        />
                      </div>
                      <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/45 p-3.5">
                        <div className="mb-1.5 text-xs font-bold text-[var(--accent-crimson)] uppercase">
                          Ý nghĩa &amp; Tác động
                        </div>
                        <GlossaryHighlighter
                          text={activeLesson.step3DeepAnalysis?.capCum?.significance}
                          className="text-xs text-[var(--text-primary)]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion: Cấp Tỉnh */}
                <div className="overflow-hidden rounded-xl border border-[var(--border-ink)]">
                  <button
                    type="button"
                    onClick={() => setLocalTinhOpen(!isTinhExpanded)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 bg-[var(--bg-subtle)] px-4 py-3 text-left transition hover:bg-[var(--bg-hover)]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="crimson-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold">
                        Cấp Tỉnh/TP • Chuyên sâu
                      </span>
                      <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                        Tư duy biện chứng &amp; Liên hệ thực tiễn 2024–2026
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-crimson)]">
                      {isTinhExpanded ? (
                        <>
                          Thu gọn <ChevronUp className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Mở xem nhanh <ChevronDown className="h-4 w-4" />
                        </>
                      )}
                    </span>
                  </button>

                  {isTinhExpanded && (
                    <div className="grid gap-3.5 bg-[var(--bg-surface)] p-4 md:grid-cols-2">
                      <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/45 p-4">
                        <div className="mb-1.5 text-xs font-bold text-[var(--accent-crimson)] uppercase">
                          Phân tích chuyên sâu &amp; Mở rộng
                        </div>
                        <GlossaryHighlighter
                          text={activeLesson.step3DeepAnalysis?.capTinh?.deepAnalysis}
                          className="text-xs text-[var(--text-primary)] sm:text-sm"
                        />
                      </div>
                      <div className="rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/30 p-4">
                        <div className="mb-1.5 text-xs font-bold text-[var(--accent-emerald)] uppercase">
                          Liên hệ thực tiễn 2024–2026
                        </div>
                        <GlossaryHighlighter
                          text={activeLesson.step3DeepAnalysis?.capTinh?.contemporaryLink}
                          className="text-xs text-[var(--text-primary)] sm:text-sm"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* BLOCK 5: Kho Từ khóa Barem (Vàng) & Hộp Bẫy Mất Điểm (Đỏ Son) */}
            <section id="sec-traps" className="scroll-mt-32 space-y-5">
              {/* Golden Barem Keywords */}
              <div className="archival-card border-[var(--accent-bronze-border)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold tracking-wider text-[var(--accent-bronze)] uppercase">
                      Khối 5A • Kho Từ khóa Barem Bắt buộc nhớ (0,25đ / ý)
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      Giám khảo quét đúng các cụm định danh này để chấm điểm thành phần.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setHideBaremKeywords((h) => !h);
                      setRevealedBaremIdx({});
                    }}
                    className="barem-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-85"
                  >
                    {hideBaremKeywords ? (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Hiện toàn bộ từ khóa
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Che từ khóa để tự nhẩm
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(activeLesson.step4BaremTraps?.keywords || []).map((kw, idx) => {
                    const isHidden = hideBaremKeywords && !revealedBaremIdx[idx];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (hideBaremKeywords) {
                            setRevealedBaremIdx((prev) => ({ ...prev, [idx]: !prev[idx] }));
                          }
                        }}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          isHidden
                            ? 'font-mono-archival cursor-pointer border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/50 text-[var(--accent-bronze)]'
                            : 'barem-pill'
                        }`}
                      >
                        {isHidden ? `[ Từ khóa #${idx + 1} • Bấm mở ]` : kw}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Crimson Trap Warnings (3 parts: mistake -> correction -> whyImportant) */}
              <div className="archival-card border-[var(--accent-crimson-border)] p-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--accent-crimson)] uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  Khối 5B • Bẫy Sai Lầm Mất Điểm Oan Trong Phòng Thi
                </div>

                <div className="mt-4 space-y-3.5">
                  {(activeLesson.step4BaremTraps?.traps || []).map((trap, idx) => {
                    if (typeof trap === 'string') {
                      return (
                        <div
                          key={idx}
                          className="rounded-xl border border-[var(--accent-crimson-border)] bg-[var(--accent-crimson-soft)]/50 p-4 text-xs"
                        >
                          {trap}
                        </div>
                      );
                    }
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[var(--accent-crimson-border)] bg-[var(--accent-crimson-soft)]/35 p-4 text-xs leading-relaxed sm:text-sm"
                      >
                        <div className="flex items-start gap-2 text-[var(--accent-crimson)]">
                          <span className="crimson-pill font-mono-archival shrink-0 rounded px-2 py-0.5 text-[10px] font-bold">
                            Sai lầm #{idx + 1}
                          </span>
                          <strong className="font-semibold">{trap.mistake}</strong>
                        </div>

                        <div className="mt-2.5 rounded-lg border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/45 p-3 text-[var(--text-primary)]">
                          <strong className="text-[var(--accent-emerald)]">✓ Sửa chuẩn GDPT 2018: </strong>
                          {trap.correction}
                        </div>

                        <div className="mt-2 text-xs text-[var(--text-secondary)]">
                          <strong className="text-[var(--accent-bronze)]">⚠ Lý do mất điểm Barem: </strong>
                          {trap.whyImportant}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* BLOCK 6: Góc Thực chiến ngay (4 Cross-linked Sub-tabs) */}
            <section id="sec-practice" className="archival-card scroll-mt-32 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-4">
                <div>
                  <div className="text-xs font-bold tracking-wider text-[var(--accent-emerald)] uppercase">
                    Khối 6 • Góc Thực chiến ngay (Liên kết chéo bài {activeLesson.code})
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Áp dụng ngay kiến thức vừa đọc vào đoạn văn mẫu, niên biểu, ma trận so sánh và đề thi thật.
                  </p>
                </div>
              </div>

              {/* 4 Sub-tabs */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  { id: 'sample', label: '✍ Văn mẫu 3 tầng', icon: Sparkles },
                  {
                    id: 'timeline',
                    label: `📅 Mốc năm (${relatedTimelines.length})`,
                    icon: Calendar,
                  },
                  {
                    id: 'compare',
                    label: `⚖ So sánh (${relatedComparisons.length})`,
                    icon: Columns3,
                  },
                  {
                    id: 'exam',
                    label: `📝 Đề thi thật (${relatedExams.length})`,
                    icon: FileCheck2,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPracticeTab(tab.id)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      practiceTab === tab.id
                        ? 'bg-[var(--accent-crimson)] text-white shadow-xs'
                        : 'border border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                {/* Sub-tab 1: Văn mẫu 3 tầng */}
                {practiceTab === 'sample' && activeLesson.examApplication && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="text-[var(--accent-crimson)]">Câu hỏi vận dụng: </span>
                        {activeLesson.examApplication.question}
                      </div>

                      {isStructuredSample && (
                        <button
                          type="button"
                          onClick={() => setSplitSampleLayers((s) => !s)}
                          className="emerald-pill cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                        >
                          {splitSampleLayers
                            ? 'Xem đoạn văn liền mạch như giấy thi'
                            : 'Xem tách 3 tầng màu'}
                        </button>
                      )}
                    </div>

                    {isStructuredSample && splitSampleLayers ? (
                      <div className="space-y-2.5">
                        <div className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/45 p-3.5 text-xs leading-relaxed sm:text-sm">
                          <span className="barem-pill font-mono-archival mr-2 rounded px-2 py-0.5 text-[10px] font-bold">
                            Tầng 1 • Chốt từ khóa
                          </span>
                          <span className="font-medium text-[var(--text-primary)]">
                            {samplePara.layer1Keyword}
                          </span>
                        </div>
                        <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 p-3.5 text-xs leading-relaxed sm:text-sm">
                          <span className="crimson-pill font-mono-archival mr-2 rounded px-2 py-0.5 text-[10px] font-bold">
                            Tầng 2 • Dẫn chứng cốt lõi
                          </span>
                          <span className="text-[var(--text-primary)]">
                            {samplePara.layer2Evidence}
                          </span>
                        </div>
                        <div className="rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/45 p-3.5 text-xs leading-relaxed sm:text-sm">
                          <span className="emerald-pill font-mono-archival mr-2 rounded px-2 py-0.5 text-[10px] font-bold">
                            Tầng 3 • Ý nghĩa / Quy luật
                          </span>
                          <span className="font-medium text-[var(--text-primary)]">
                            {samplePara.layer3Significance}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/30 p-4 text-sm leading-relaxed text-[var(--text-primary)]">
                        {isStructuredSample
                          ? `${samplePara.layer1Keyword} ${samplePara.layer2Evidence} ${samplePara.layer3Significance}`
                          : String(samplePara || '')}
                      </div>
                    )}
                  </div>
                )}

                {/* Sub-tab 2: Mốc năm cốt lõi */}
                {practiceTab === 'timeline' && (
                  <div className="space-y-3">
                    {relatedTimelines.length === 0 ? (
                      <p className="text-xs text-[var(--text-muted)]">
                        Chưa có mốc niên biểu riêng cho bài này.
                      </p>
                    ) : (
                      relatedTimelines.map((tl) => (
                        <div
                          key={tl.id}
                          className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/55 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                              {tl.year}
                            </span>
                            {tl.memoryCue && (
                              <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-semibold">
                                {tl.memoryCue}
                              </span>
                            )}
                          </div>
                          <h4 className="font-serif-editorial mt-2 text-sm font-bold text-[var(--text-primary)]">
                            {tl.title}
                          </h4>
                          <div className="mt-2 grid gap-2 text-xs text-[var(--text-secondary)] sm:grid-cols-3">
                            <div>
                              <strong className="text-[var(--text-primary)]">Bối cảnh: </strong>
                              {tl.causalChain?.context}
                            </div>
                            <div>
                              <strong className="text-[var(--accent-crimson)]">Sự kiện: </strong>
                              {tl.causalChain?.action}
                            </div>
                            <div>
                              <strong className="text-[var(--accent-emerald)]">Hệ quả: </strong>
                              {tl.causalChain?.impact}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* Sub-tab 3: So sánh đi kèm */}
                {practiceTab === 'compare' && (
                  <div className="space-y-4">
                    {relatedComparisons.length === 0 ? (
                      <p className="text-xs text-[var(--text-muted)]">
                        Bài học này không gắn trực tiếp với 8 cặp ma trận so sánh cố định.
                      </p>
                    ) : (
                      relatedComparisons.map((comp) => (
                        <div
                          key={comp.id}
                          className="space-y-3 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/45 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                              {comp.title}
                            </h4>
                          </div>

                          {comp.quickTakeaway && (
                            <div className="rounded-lg border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/45 px-3 py-2 text-xs font-medium text-[var(--text-primary)]">
                              <strong className="text-[var(--accent-bronze)]">Chốt nhanh khác biệt: </strong>
                              {comp.quickTakeaway}
                            </div>
                          )}

                          <div className="text-xs text-[var(--text-secondary)]">
                            <strong className="text-[var(--text-primary)]">Điểm giống: </strong>
                            {comp.similarities}
                          </div>

                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                              <thead>
                                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-surface)]">
                                  <th className="p-2.5 font-bold text-[var(--accent-crimson)]">
                                    Tiêu chí
                                  </th>
                                  <th className="p-2.5 font-bold">{comp.headerA}</th>
                                  <th className="p-2.5 font-bold">{comp.headerB}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[var(--border-ink)]">
                                {comp.rows.map((r, i) => (
                                  <tr key={i} className="bg-[var(--bg-surface)]/70">
                                    <td className="p-2.5 font-semibold text-[var(--text-primary)]">
                                      {r.criterion}
                                    </td>
                                    <td className="p-2.5 text-[var(--text-secondary)]">{r.sideA}</td>
                                    <td className="p-2.5 text-[var(--text-secondary)]">{r.sideB}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* Sub-tab 4: Đề thi thật */}
                {practiceTab === 'exam' && (
                  <div className="space-y-3">
                    {relatedExams.length === 0 ? (
                      <p className="text-xs text-[var(--text-muted)]">
                        Chưa có đề tự luận gắn trực tiếp với bài này.
                      </p>
                    ) : (
                      relatedExams.map((ex) => (
                        <div
                          key={ex.id}
                          className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/55 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="crimson-pill font-mono-archival rounded px-2 py-0.5 text-xs font-bold">
                                Đề #{ex.number} • {LEVEL_LABELS[ex.level] || ex.level}
                              </span>
                              <span className="text-xs font-semibold text-[var(--text-muted)]">
                                {ex.type} ({ex.maxScore})
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onNavigateToExam?.(ex.id)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-crimson)] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
                            >
                              <span>Vào Phòng Luyện đề câu này</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="mt-2.5 text-xs leading-relaxed font-medium text-[var(--text-primary)] sm:text-sm">
                            {ex.questionTask}
                          </p>

                          {ex.requiredKeywords?.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                                Từ khóa Barem cốt lõi:
                              </span>
                              {ex.requiredKeywords.slice(0, 6).map((kw, i) => (
                                <span
                                  key={i}
                                  className="barem-pill font-mono-archival rounded px-1.5 py-0.5 text-[10px] font-semibold"
                                >
                                  {kw}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* Bottom Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => openLesson(prevLesson.id)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent-crimson)] hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft className="h-4 w-4 text-[var(--accent-crimson)]" />
                  <span>
                    Bài {prevLesson.code}: {prevLesson.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => openLesson(nextLesson.id)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-crimson)] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
                >
                  <span>
                    Tiếp theo • Bài {nextLesson.code}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // EXAM-EVE CHEAT-SHEET & PDF PRINT VIEW
  // ============================================================
  if (printSheetMode) {
    const scopeLabel =
      SCOPE_TABS.find((t) => t.id === examScope)?.label || 'Tất cả 19 bài';
    return (
      <div className="space-y-6">
        {/* Print Action Bar (hidden when printing) */}
        <div className="no-print archival-card flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPrintSheetMode(false)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Quay lại danh sách
            </button>
            <div>
              <h2 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                Bản in Tờ phao tổng hợp — {scopeLabel} ({scopeLessons.length} bài)
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                Đọc lướt đêm trước ngày thi hoặc bấm In / Lưu PDF (tự động ẩn header &amp; tối ưu khổ giấy A4).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-crimson)] px-4 py-2 text-xs font-bold text-white transition hover:bg-[var(--accent-crimson-hover)]"
          >
            <Printer className="h-4 w-4" />
            <span>In / Lưu PDF ngay</span>
          </button>
        </div>

        {/* Printable Document Title */}
        <div className="border-b-2 border-[var(--border-strong)] pb-3 text-center">
          <h1 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            TỜ PHAO TỔNG HỢP ÔN THI HSG LỊCH SỬ THPT (GDPT 2018)
          </h1>
          <p className="font-mono-archival mt-1 text-xs text-[var(--text-secondary)]">
            Phạm vi: {scopeLabel} • {scopeLessons.length} bài học cốt lõi • History Lab v2.0
          </p>
        </div>

        {/* Compact Print Cards */}
        <div className="space-y-4">
          {scopeLessons.map((lesson) => (
            <article
              key={lesson.id}
              className="print-lesson-card archival-card space-y-2.5 p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-ink)] pb-2">
                <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                  <span className="font-mono-archival mr-2 text-[var(--accent-crimson)]">
                    [{lesson.code}]
                  </span>
                  {lesson.title}
                </h3>
                <span className="font-mono-archival text-[11px] text-[var(--text-muted)]">
                  Lớp {lesson.grade}
                </span>
              </div>

              {lesson.oneLineHook && (
                <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                  <strong>Bản chất: </strong>
                  {lesson.oneLineHook}
                </p>
              )}

              {lesson.memoryFormula && (
                <div className="rounded-lg border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/40 px-3 py-1.5 font-mono-archival text-xs font-semibold text-[var(--text-primary)]">
                  Công thức: {lesson.memoryFormula}
                </div>
              )}

              {lesson.cheatSheet?.corePoints?.length > 0 && (
                <ul className="space-y-1 pl-1 text-xs leading-relaxed text-[var(--text-primary)]">
                  {lesson.cheatSheet.corePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="font-mono-archival font-bold text-[var(--accent-bronze)]">
                        {idx + 1}.
                      </span>
                      <ClozeText text={pt} mode="highlight" tokenPrefix={`print-${lesson.id}-${idx}`} />
                    </li>
                  ))}
                </ul>
              )}

              {lesson.step4BaremTraps?.keywords?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 pt-1 text-[11px]">
                  <strong className="mr-1 text-[var(--accent-bronze)]">Từ khóa Barem:</strong>
                  {lesson.step4BaremTraps.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="barem-pill rounded px-1.5 py-0.5 font-semibold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {lesson.step4BaremTraps?.traps?.length > 0 && (
                <div className="border-t border-[var(--border-ink)] pt-2 text-[11px] leading-relaxed">
                  <strong className="text-[var(--accent-crimson)]">Bẫy cần tránh: </strong>
                  {lesson.step4BaremTraps.traps.map((t, i) => (
                    <span key={i} className="mr-2 text-[var(--text-secondary)]">
                      ({i + 1}) {typeof t === 'string' ? t : `${t.mistake} → ${t.correction}`}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    );
  }

  // ============================================================
  // ANTI-OVERWHELM LESSON HUB VIEW
  // ============================================================
  const masteredPct =
    scopeStats.total > 0 ? Math.round((scopeStats.mastered / scopeStats.total) * 100) : 0;
  const shakyPct =
    scopeStats.total > 0 ? Math.round((scopeStats.shaky / scopeStats.total) * 100) : 0;

  return (
    <div className="space-y-7">
      {/* Top Scope Selector & Progress Overview */}
      <section className="archival-card p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              Không gian 1 • Học theo bài (Chống ngợp &amp; Găm thẳng từ khóa Barem)
            </p>
            <h2 className="font-serif-editorial mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Thư viện 19 Bài học nhỏ chuẩn GDPT 2018
            </h2>
          </div>

          {/* Scope Switcher */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-1"
            role="group"
            aria-label="Chọn phạm vi khối lớp"
          >
            {SCOPE_TABS.map((tab) => {
              const active = examScope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setExamScope?.(tab.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[var(--accent-crimson)] text-white shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scope Mastery Progress Bar */}
        <div className="mt-5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/65 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[var(--text-primary)]">
              Tiến độ vùng đang chọn ({scopeStats.total} bài):
            </span>
            <div className="font-mono-archival flex flex-wrap items-center gap-3 tabular-nums">
              <span className="font-semibold text-[var(--accent-emerald)]">
                ● Thuộc cứng: {scopeStats.mastered}
              </span>
              <span className="font-semibold text-[var(--accent-bronze)]">
                ● Mơ hồ: {scopeStats.shaky}
              </span>
              <span className="text-[var(--text-muted)]">○ Chưa học: {scopeStats.unseen}</span>
            </div>
          </div>

          <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-[var(--border-ink)]">
            <div
              className="h-full bg-[var(--accent-emerald)] transition-all duration-300"
              style={{ width: `${masteredPct}%` }}
            />
            <div
              className="h-full bg-[var(--accent-bronze)] transition-all duration-300"
              style={{ width: `${shakyPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Smart 15-Minute Daily Queue */}
      {dailyQueue.length > 0 && (
        <section className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/35 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[var(--accent-crimson)]" />
              <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                Hàng đợi 15 phút hôm nay (Gợi ý chống ngợp)
              </h3>
            </div>
            <span className="font-mono-archival text-[11px] text-[var(--text-secondary)]">
              Ưu tiên bài &ldquo;Mơ hồ&rdquo; trước → bài &ldquo;Chưa học&rdquo;
            </span>
          </div>

          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {dailyQueue.map((item) => {
              const st = lessonMastery[item.id] || 'unseen';
              const meta = MASTERY_META[st];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLesson(item.id)}
                  className="archival-card archival-card-interactive flex cursor-pointer flex-col justify-between p-3.5 text-left"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="crimson-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold">
                        Bài {item.code}
                      </span>
                      <span
                        className={`${meta.badgeClass} font-mono-archival rounded-full px-2 py-0.5 text-[10px] font-semibold`}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <div className="font-serif-editorial mt-2 line-clamp-2 text-sm font-bold text-[var(--text-primary)]">
                      {item.title}
                    </div>
                  </div>
                  <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-crimson)]">
                    <span>Vào đọc nhanh (~{item.estimatedMinutes}p)</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Search & Shaky Filter Chip */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài học theo mã (11.1, 12.5...), chủ đề hoặc bản chất..."
            className="w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-crimson)] focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setShakyOnly((s) => !s)}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
            shakyOnly
              ? 'barem-pill shadow-xs'
              : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          <HelpCircle className="h-4 w-4" />
          <span>Cần ôn lại / Mơ hồ ({scopeStats.shaky})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setPrintSheetMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/60 px-3.5 py-2.5 text-xs font-bold text-[var(--accent-bronze)] transition hover:bg-[var(--accent-bronze-bg)]"
        >
          <Printer className="h-4 w-4" />
          <span>🖨 Bản in Tờ phao</span>
        </button>
      </section>

      {/* Topic-Grouped Lesson Cards */}
      {groupedByTopic.length === 0 ? (
        <div className="archival-card p-10 text-center text-sm text-[var(--text-muted)]">
          Không có bài học nào khớp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByTopic.map((group) => (
            <section key={group.topicId} className="space-y-3.5">
              <div className="flex items-center justify-between border-b border-[var(--border-ink)] pb-2">
                <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                  {group.topicTitle}
                </h3>
                <span className="font-mono-archival text-xs text-[var(--text-muted)]">
                  Khối {group.grade} • {group.lessons.length} bài
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {group.lessons.map((lesson) => {
                  const st = lessonMastery[lesson.id] || 'unseen';
                  const meta = MASTERY_META[st];
                  const StatusIcon = meta.icon;
                  const rel = lessonRelations[lesson.id] || {};
                  const kwCount = lesson.step4BaremTraps?.keywords?.length || 0;
                  const tlCount = rel.timelineIds?.length || 0;
                  const exCount = rel.examIds?.length || 0;

                  return (
                    <article
                      key={lesson.id}
                      onClick={() => openLesson(lesson.id)}
                      className="archival-card archival-card-interactive flex cursor-pointer flex-col justify-between p-5"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                            Bài {lesson.code}
                          </span>
                          <span
                            className={`${meta.badgeClass} font-mono-archival inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {meta.label}
                          </span>
                        </div>

                        <h4 className="font-serif-editorial text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                          {lesson.title}
                        </h4>

                        {lesson.oneLineHook && (
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                            {lesson.oneLineHook}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-ink)] pt-3 text-[11px] text-[var(--text-muted)]">
                        <span className="font-mono-archival">
                          {kwCount} từ khóa • {tlCount} mốc năm • {exCount} đề thi
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-crimson)]">
                          Học bài <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
