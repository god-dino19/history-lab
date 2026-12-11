import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Lock,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import microLessons from '../data/microLessons.json';
import { EXAM_LEVELS, levelRank } from '../hooks/useHistoryLab';

const GRADE_TABS = [
  { id: '11', label: 'Lớp 11 (Ưu tiên 1)' },
  { id: '12', label: 'Lớp 12 (Ưu tiên 2)' },
  { id: '10', label: 'Lớp 10 & Nâng cao' },
  { id: 'ALL', label: 'Tất cả 19 bài' },
];

const READER_STEPS = [
  { id: 1, short: 'Bước 1', title: 'Hiểu nhanh 30 giây' },
  { id: 2, short: 'Bước 2', title: 'Trục sự kiện cốt lõi' },
  { id: 3, short: 'Bước 3', title: 'Phân tích chuyên sâu' },
  { id: 4, short: 'Bước 4', title: 'Chốt Từ khóa & Né Bẫy' },
];

export default function MicroLessonsModule({
  level,
  setLevel,
  completedLessons,
  toggleLessonComplete,
}) {
  const [gradeFilter, setGradeFilter] = useState('11');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [step, setStep] = useState(1);
  const [hideKeywords, setHideKeywords] = useState(false);
  const [revealedKeywords, setRevealedKeywords] = useState({});

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = microLessons.filter((l) => {
      if (gradeFilter !== 'ALL' && l.grade !== gradeFilter) return false;
      if (q) {
        const hay = `${l.code} ${l.title} ${l.topicTitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => a.order - b.order);
  }, [gradeFilter, searchQuery]);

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

  const openLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    setStep(1);
    setHideKeywords(false);
    setRevealedKeywords({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentRank = levelRank(level);
  const activeLevelObj = EXAM_LEVELS.find((l) => l.id === level);

  // ========================================================
  // STEP-BY-STEP CARD READER VIEW
  // ========================================================
  if (activeLesson) {
    const isCompleted = completedLessons.includes(activeLesson.id);
    const navList = filteredLessons.length > 0 ? filteredLessons : microLessons;
    const currentIndex = navList.findIndex((l) => l.id === activeLesson.id);
    const prevLesson = currentIndex > 0 ? navList[currentIndex - 1] : null;
    const nextLesson =
      currentIndex >= 0 && currentIndex + 1 < navList.length
        ? navList[currentIndex + 1]
        : null;

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveLessonId(null)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại Thư viện Bài học
          </button>

          <div className="flex items-center gap-2">
            <span className="font-mono-archival rounded-md border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold">
              Lớp {activeLesson.grade} • Bài {activeLesson.code}
            </span>
            <span className="font-mono-archival inline-flex items-center gap-1 rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
              <Clock className="h-3 w-3" />~{activeLesson.estimatedMinutes} phút
            </span>
          </div>
        </div>

        {/* Lesson Header */}
        <div className="archival-card p-6">
          <div className="text-xs font-semibold tracking-wide text-[var(--accent-crimson)] uppercase">
            {activeLesson.topicTitle}
          </div>
          <h2 className="font-serif-editorial mt-1.5 text-2xl font-bold leading-snug md:text-3xl">
            {activeLesson.title}
          </h2>

          {/* 4-Step Progress Stepper */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {READER_STEPS.map((s) => {
              const active = step === s.id;
              const passed = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]'
                      : passed
                        ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div
                    className={`font-mono-archival text-[11px] font-bold uppercase ${
                      active ? 'text-[var(--accent-crimson)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {s.short}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                    {s.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Card */}
        <div className="archival-card p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                  BƯỚC 1 / 4
                </span>
                <h3 className="font-serif-editorial text-xl font-bold">
                  Hiểu nhanh 30 giây — Bức tranh toàn cảnh
                </h3>
              </div>
              <p className="rounded-xl border-l-4 border-[var(--accent-crimson)] bg-[var(--bg-subtle)] p-5 text-base leading-relaxed text-[var(--text-primary)]">
                {activeLesson.step1Overview}
              </p>
              <div className="text-xs text-[var(--text-muted)]">
                Mẹo học nhanh: Đọc kỹ bức tranh tổng quan này trước khi ghi nhớ mốc năm ở Bước 2.
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                  BƯỚC 2 / 4
                </span>
                <h3 className="font-serif-editorial text-xl font-bold">
                  Trục sự kiện cốt lõi (Nền tảng Cấp Trường)
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  {
                    num: '01',
                    label: 'Bối cảnh lịch sử',
                    text: activeLesson.step2CoreAxis.context,
                  },
                  {
                    num: '02',
                    label: 'Chủ trương / Quyết sách',
                    text: activeLesson.step2CoreAxis.policy,
                  },
                  {
                    num: '03',
                    label: 'Mốc bước ngoặt',
                    text: activeLesson.step2CoreAxis.turningPoint,
                  },
                  {
                    num: '04',
                    label: 'Kết quả & Hệ quả',
                    text: activeLesson.step2CoreAxis.outcome,
                  },
                ].map((node, idx) => (
                  <div
                    key={node.num}
                    className="relative rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 p-4 pl-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-archival flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-crimson)] text-xs font-bold text-white">
                        {node.num}
                      </span>
                      <h4 className="font-serif-editorial text-base font-bold">{node.label}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {node.text}
                    </p>
                    {idx < 3 && (
                      <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)]">
                        <ArrowRight className="h-3 w-3 text-[var(--accent-crimson)]" />
                        Dẫn tới bước tiếp theo
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                    BƯỚC 3 / 4
                  </span>
                  <h3 className="font-serif-editorial text-xl font-bold">
                    Phân tích chuyên sâu theo Cấp độ
                  </h3>
                </div>
                <span className="barem-pill rounded-full px-3 py-1 text-xs font-semibold">
                  Đang xem: {activeLevelObj?.label} ({activeLevelObj?.shortLabel})
                </span>
              </div>

              {currentRank === 1 && (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-6 text-center">
                  <Lock className="mx-auto h-7 w-7 text-[var(--accent-bronze)]" />
                  <h4 className="font-serif-editorial mt-3 text-lg font-bold">
                    Chế độ Cấp Trường (Nền tảng) đang ẩn phân tích nâng cao
                  </h4>
                  <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
                    Ở vòng Trường, bạn chỉ cần nắm chắc Bước 1 (Tổng quan), Bước 2 (Trục sự kiện
                    cốt lõi) và Bước 4 (Từ khóa Barem). Khi đã vững khung nền, hãy nâng cấp độ để mở
                    rộng phân tích bản chất &amp; liên hệ thực tiễn 2024–2026.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLevel('CAP_CUM')}
                      className="cursor-pointer rounded-lg border border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-crimson)] transition hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      Mở khóa Cấp Cụm (Vận dụng)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLevel('CAP_TINH')}
                      className="cursor-pointer rounded-lg bg-[var(--accent-crimson)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
                    >
                      Mở khóa Cấp Tỉnh/TP (Chuyên sâu)
                    </button>
                  </div>
                </div>
              )}

              {currentRank >= 2 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--accent-bronze)]" />
                    <span className="font-mono-archival text-xs font-bold tracking-wide text-[var(--accent-bronze)] uppercase">
                      Tầng Vận dụng • Cấp Cụm
                    </span>
                  </div>
                  {[
                    { title: 'Bản chất vấn đề', text: activeLesson.step3DeepAnalysis.capCum.nature },
                    {
                      title: 'Nghệ thuật chỉ đạo',
                      text: activeLesson.step3DeepAnalysis.capCum.leadershipArt,
                    },
                    {
                      title: 'Ý nghĩa lịch sử',
                      text: activeLesson.step3DeepAnalysis.capCum.significance,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 p-4"
                    >
                      <h4 className="font-serif-editorial text-sm font-bold text-[var(--accent-crimson)]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {currentRank === 2 && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/50 p-4">
                  <div className="text-xs text-[var(--text-secondary)]">
                    Muốn xem thêm <strong>Phân tích chuyên sâu</strong> và{' '}
                    <strong>Liên hệ thực tiễn 2024–2026</strong>?
                  </div>
                  <button
                    type="button"
                    onClick={() => setLevel('CAP_TINH')}
                    className="cursor-pointer rounded-lg bg-[var(--accent-crimson)] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
                  >
                    Chuyển lên Cấp Tỉnh/TP
                  </button>
                </div>
              )}

              {currentRank >= 3 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--accent-crimson)]" />
                    <span className="font-mono-archival text-xs font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
                      Tầng Chuyên sâu • Cấp Tỉnh/TP
                    </span>
                  </div>
                  <div className="rounded-xl border border-[var(--accent-crimson-border)] bg-[var(--accent-crimson-soft)]/45 p-4">
                    <h4 className="font-serif-editorial text-sm font-bold text-[var(--accent-crimson)]">
                      Phân tích chuyên sâu &amp; Tư duy biện chứng
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                      {activeLesson.step3DeepAnalysis.capTinh.deepAnalysis}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/45 p-4">
                    <h4 className="font-serif-editorial text-sm font-bold text-[var(--accent-bronze)]">
                      Liên hệ thực tiễn giai đoạn 2024–2026
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                      {activeLesson.step3DeepAnalysis.capTinh.contemporaryLink}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                    BƯỚC 4 / 4
                  </span>
                  <h3 className="font-serif-editorial text-xl font-bold">
                    Chốt Từ khóa Barem &amp; Né Bẫy
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setHideKeywords((h) => !h);
                    setRevealedKeywords({});
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                    hideKeywords
                      ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                      : 'border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)] text-[var(--accent-bronze)] hover:opacity-90'
                  }`}
                >
                  {hideKeywords ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {hideKeywords ? 'Hiện lại toàn bộ từ khóa' : 'Che từ khóa để tự nhẩm'}
                </button>
              </div>

              {/* Keywords list */}
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                  <Tag className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                  Từ khóa vàng ăn điểm barem{' '}
                  {hideKeywords && (
                    <span className="text-[var(--accent-crimson)]">
                      (Bấm từng thẻ bị che để kiểm tra trí nhớ)
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeLesson.step4BaremTraps.keywords.map((kw, idx) => {
                    const isHidden = hideKeywords && !revealedKeywords[idx];
                    return (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => {
                          if (hideKeywords) {
                            setRevealedKeywords((prev) => ({ ...prev, [idx]: !prev[idx] }));
                          }
                        }}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          isHidden
                            ? 'cursor-pointer border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] text-transparent select-none hover:border-[var(--accent-bronze)]'
                            : 'barem-pill'
                        }`}
                        title={isHidden ? 'Bấm để lật từ khóa' : kw}
                      >
                        {isHidden ? `Từ khóa #${idx + 1} ••••••` : kw}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Traps */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  Cảnh báo Bẫy dễ nhầm trong phòng thi
                </div>
                {activeLesson.step4BaremTraps.traps.map((trap, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[var(--accent-crimson-border)] bg-[var(--accent-crimson-soft)]/50 p-4 text-sm leading-relaxed text-[var(--text-primary)]"
                  >
                    <span className="font-mono-archival mr-2 font-bold text-[var(--accent-crimson)]">
                      [Bẫy {i + 1}]
                    </span>
                    {trap}
                  </div>
                ))}
              </div>

              {/* Exam Application: Real Exam Question & Sample Paragraph */}
              {activeLesson.examApplication && (
                <div className="space-y-3 rounded-xl border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/35 p-5">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--accent-bronze)] uppercase">
                    <FileText className="h-4 w-4" />
                    Ví dụ đề thi thật &amp; Bài viết mẫu
                  </div>

                  <div className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] p-4">
                    <div className="text-xs font-bold text-[var(--accent-crimson)] uppercase">
                      Đề thi hay hỏi gì về bài này?
                    </div>
                    <p className="font-serif-editorial mt-1 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                      {activeLesson.examApplication.question}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] p-4">
                    <div className="text-xs font-bold text-[var(--accent-bronze)] uppercase">
                      Đoạn văn mẫu ăn điểm (6–8 dòng)
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {activeLesson.examApplication.sampleParagraph
                        .split(/(\*\*[^*]+\*\*)/g)
                        .map((part, idx) =>
                          part.startsWith('**') && part.endsWith('**') ? (
                            <strong
                              key={idx}
                              className="rounded bg-[var(--accent-bronze-bg)] px-1 font-bold text-[var(--accent-bronze)]"
                            >
                              {part.slice(2, -2)}
                            </strong>
                          ) : (
                            <span key={idx}>{part}</span>
                          ),
                        )}
                    </p>
                  </div>
                </div>
              )}

              {/* Mark complete button */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-ink)] pt-5">
                <button
                  type="button"
                  onClick={() => toggleLessonComplete(activeLesson.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    isCompleted
                      ? 'border border-[var(--accent-emerald)]/50 bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]'
                      : 'bg-[var(--accent-crimson)] text-white hover:bg-[var(--accent-crimson-hover)]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isCompleted
                    ? 'Đã học xong bài nhỏ này (Bấm để bỏ đánh dấu)'
                    : 'Đánh dấu đã học xong bài nhỏ này'}
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {prevLesson && (
                    <button
                      type="button"
                      onClick={() => openLesson(prevLesson.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3.5 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Bài trước: {prevLesson.code}
                    </button>
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => openLesson(nextLesson.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
                    >
                      Bài tiếp: {nextLesson.code}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Step Navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-ink)] pt-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Bước trước
            </button>

            <span className="font-mono-archival text-xs text-[var(--text-muted)]">
              Thẻ {step} / 4
            </span>

            <button
              type="button"
              disabled={step === 4}
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-crimson)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Bước tiếp theo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ========================================================
  // LIBRARY OVERVIEW (Grouped by Grade Priority & Topics)
  // ========================================================
  const totalDone = completedLessons.length;
  const overallPercent = Math.round((totalDone / microLessons.length) * 100);
  const ringCircumference = 125.6;
  const ringOffset = ringCircumference - (overallPercent / 100) * ringCircumference;

  return (
    <div className="space-y-8">
      {/* Editorial Hero / Workspace Header */}
      <section className="flex flex-col justify-between gap-6 border-b border-[var(--border-ink)] pb-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
            <BookOpen className="h-3.5 w-3.5" />
            Phân hệ 2 • Thư viện Bài học nhỏ
          </p>
          <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Học gọn từng chuyên đề — Không ngợp chữ
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Lộ trình ưu tiên <strong>Lớp 11 → Lớp 12 → Lớp 10 &amp; Nâng cao</strong>. Đọc 4 bước
            trong 5–7 phút và tự động điều chỉnh độ sâu theo cấp độ thi đang chọn.
          </p>
        </div>

        {/* Minimalist Progress Ring & Active Level Stat Block */}
        <div className="flex shrink-0 items-center gap-4 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-surface)] px-5 py-4 shadow-xs">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
              <circle
                className="text-[var(--border-ink)]"
                cx="24"
                cy="24"
                fill="none"
                r="20"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <circle
                className="text-[var(--accent-crimson)] transition-all duration-300"
                cx="24"
                cy="24"
                fill="none"
                r="20"
                stroke="currentColor"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>
            <span className="font-mono-archival absolute text-[11px] font-semibold text-[var(--text-primary)] tabular-nums">
              {overallPercent}%
            </span>
          </div>
          <div>
            <div className="font-mono-archival text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
              Cấp độ đang chọn
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              {activeLevelObj?.label} • {activeLevelObj?.shortLabel}
            </div>
            <div className="font-mono-archival text-[11px] text-[var(--text-secondary)] tabular-nums">
              Hoàn thành {totalDone}/{microLessons.length} bài
            </div>
          </div>
        </div>
      </section>

      {/* Unified Filter & Search Toolbar */}
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Lọc theo khối lớp">
          {GRADE_TABS.map((tab) => {
            const active = gradeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGradeFilter(tab.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white shadow-xs'
                    : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài học (VD: 1945, Đổi mới)..."
            aria-label="Tìm kiếm bài học"
            className="w-full rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] py-2 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-crimson)] focus:outline-none"
          />
        </div>
      </section>

      {/* Topic Groups */}
      {groupedByTopic.length === 0 ? (
        <div className="archival-card space-y-3 p-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            Không tìm thấy bài học nào khớp với &ldquo;{searchQuery}&rdquo; trong mục đang chọn.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {gradeFilter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setGradeFilter('ALL')}
                className="cursor-pointer rounded-lg bg-[var(--accent-crimson)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
              >
                Tìm trong Tất cả 19 bài
              </button>
            )}
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="cursor-pointer rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
              >
                Xóa từ khóa tìm kiếm
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedByTopic.map((topic) => {
            const topicDone = topic.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = Math.round((topicDone / topic.lessons.length) * 100);
            return (
              <section key={topic.topicId} className="space-y-5">
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-ink)] pb-3 sm:flex-row sm:items-end">
                  <div className="space-y-1">
                    <span className="font-mono-archival inline-block text-[11px] font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
                      Khối lớp {topic.grade}
                    </span>
                    <h3 className="font-serif-editorial text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {topic.topicTitle}
                    </h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="h-1.5 w-28 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-crimson)] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono-archival text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                      {topicDone}/{topic.lessons.length}
                    </span>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {topic.lessons.map((lesson) => {
                    const done = completedLessons.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => openLesson(lesson.id)}
                        className={`archival-card archival-card-interactive group flex cursor-pointer flex-col justify-between gap-4 p-5 text-left ${
                          done
                            ? 'border-[var(--accent-emerald)]/45 bg-[var(--accent-emerald-bg)]/15'
                            : ''
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-archival rounded border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-primary)]">
                              Bài {lesson.code}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono-archival inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                                <Clock className="h-3 w-3" />~{lesson.estimatedMinutes} phút
                              </span>
                              {done && (
                                <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                              )}
                            </div>
                          </div>

                          <h4 className="font-serif-editorial text-lg font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-crimson)]">
                            {lesson.title}
                          </h4>
                          <p className="line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {lesson.step1Overview}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-[var(--border-ink)] pt-3">
                          <span className="barem-pill font-mono-archival rounded-full px-2.5 py-0.5 text-xs font-medium">
                            {lesson.step4BaremTraps.keywords.length} từ khóa barem
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-crimson)] group-hover:underline">
                            Mở 4 bước <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
