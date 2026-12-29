import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  ListChecks,
  Pause,
  Play,
  Quote,
  RotateCcw,
  Scale,
  ScanSearch,
  ScrollText,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import examBank from '../data/examBank.json';
import microLessons from '../data/microLessons.json';
import { levelRank } from '../hooks/useHistoryLab';
import {
  buildMTKOutliner,
  classifyExamType,
  scanExamDraft,
} from '../utils/baremEngine';
import {
  EXAM_SCOPE_TABS,
  getItemScopeBadges,
  getScopeMeta,
  matchesExamScope,
} from '../utils/scopeFilter';

const LEVEL_LABELS = {
  CAP_TRUONG: 'Cấp Trường',
  CAP_CUM: 'Cấp Cụm',
  CAP_TINH: 'Cấp Tỉnh/TP',
};

function levelPillClass(lvl) {
  if (lvl === 'CAP_TRUONG') return 'grade-11-pill';
  if (lvl === 'CAP_CUM') return 'grade-12-pill';
  if (lvl === 'CAP_TINH') return 'grade-10-pill';
  return 'brass-pill';
}

function parseVietnameseScore(ptStr) {
  if (!ptStr) return 0;
  const cleaned = ptStr.replace(/đ/g, '').replace(',', '.').trim();
  const num = Number.parseFloat(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

function gradeActiveChipClass(id) {
  if (id === '11' || id === 'TRUONG_0601' || id === 'CUM_2702') return 'grade-11-active';
  if (id === '12') return 'grade-12-active';
  if (id === '10') return 'grade-10-active';
  return 'bg-[var(--accent)] font-bold text-[var(--accent-on)]';
}

function renderBoldTokens(str = '') {
  const parts = String(str).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={idx}
          className="rounded bg-[var(--brass-soft)]/80 px-1 py-0.5 font-bold text-[var(--brass-text)]"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderHighlightedBaremText(text) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx < 56) {
    const head = text.slice(0, colonIdx + 1).replace(/\*\*/g, '');
    const tail = text.slice(colonIdx + 1);
    return (
      <>
        <strong className="brass-pill mr-1 rounded px-1.5 py-0.5 font-semibold">{head}</strong>
        {renderBoldTokens(tail)}
      </>
    );
  }
  return renderBoldTokens(text);
}

function getPacingPhase(elapsedPct) {
  if (elapsedPct < 15) return { id: 'plan', label: 'Lập dàn ý (15%)', pill: 'grade-12-pill' };
  if (elapsedPct < 90) return { id: 'write', label: 'Viết ý chính (75%)', pill: 'grade-11-pill' };
  return { id: 'review', label: 'Soát mốc năm (10%)', pill: 'crit-pill' };
}

function getOutlineTemplateByType(questionType = '') {
  const t = questionType.toLowerCase();

  if (t.includes('so sánh')) {
    const isHybridLink = t.includes('liên hệ');
    return {
      templateLabel: 'Khuôn mẫu So sánh đa chiều (4 bước cứng)',
      fields: [
        {
          key: 'compare_opening',
          badge: 'Mở bài',
          title: 'Giới thiệu đối tượng A & B (2–3 dòng trực diện)',
          placeholder:
            'Nêu ngắn gọn bối cảnh ra đời, vị trí lịch sử của hai đối tượng và khẳng định vừa có nét chung vừa có điểm khác biệt...',
        },
        {
          key: 'compare_similar',
          badge: 'Thân 1',
          title: 'Điểm giống nhau cốt lõi',
          placeholder:
            'Gạch đầu dòng 2–3 nét tương đồng về mục tiêu cốt lõi, bối cảnh lịch sử, động lực hoặc ý nghĩa...',
        },
        {
          key: 'compare_table',
          badge: 'Thân 2',
          title: 'Bảng tiêu chí khác nhau (Tiêu chí | A | B)',
          placeholder:
            'Phác nhanh các tiêu chí đối chiếu ngang: Lãnh đạo | Lực lượng | Hình thức/Quy mô | Tính chất | Kết quả...',
        },
        {
          key: 'compare_causes',
          badge: 'Kết / Lý giải',
          title: isHybridLink
            ? '3 nguyên nhân khác biệt & Liên hệ thực tiễn'
            : '3 nguyên nhân dẫn đến sự khác biệt & Kết bài',
          placeholder: isHybridLink
            ? '1) Điều kiện lịch sử - xã hội; 2) Lực lượng lãnh đạo; 3) Bối cảnh quốc tế + Rút ra liên hệ hiện nay...'
            : '1) Điều kiện lịch sử - xã hội; 2) Giai cấp/Lực lượng lãnh đạo; 3) Tương quan lực lượng & Bối cảnh quốc tế...',
        },
      ],
    };
  }

  if (t.includes('tư liệu')) {
    const isHybridLink = t.includes('liên hệ');
    return {
      templateLabel: 'Khuôn mẫu Khai thác tư liệu / Nhận định (3 bước)',
      fields: [
        {
          key: 'source_decode',
          badge: 'Mở bài',
          title: 'Giải mã nguồn tư liệu / nhận định',
          placeholder:
            'Xác định đoạn trích thuộc văn kiện nào, tác giả/cơ quan nào ban hành và ra đời trong bối cảnh lịch sử nào...',
        },
        {
          key: 'source_keywords',
          badge: 'Thân 1',
          title: 'Bóc tách từ khóa ngay trên đề',
          placeholder:
            'Nhặt các cụm từ đắt giá trong ngoặc kép của tư liệu, giải thích nghĩa đen & nghĩa bóng lịch sử để trả lời trực diện...',
        },
        {
          key: 'source_expand',
          badge: 'Thân 2 + Kết',
          title: isHybridLink
            ? 'Mở rộng kiến thức nền & Liên hệ thực tiễn'
            : 'Mở rộng kiến thức nền & Đánh giá tầm vóc',
          placeholder: isHybridLink
            ? 'Dùng kiến thức SGK chứng minh thêm bối cảnh/kết quả, đánh giá giá trị tư liệu và liên hệ thực tiễn 2024–2026...'
            : 'Dùng kiến thức SGK chứng minh thêm diễn biến/kết quả mà đoạn trích chưa nêu hết, rồi chốt giá trị lịch sử...',
        },
      ],
    };
  }

  if (t.includes('liên hệ') && !t.includes('phân tích')) {
    return {
      templateLabel: 'Khuôn mẫu Liên hệ thực tiễn & Bài học (3 vế)',
      fields: [
        {
          key: 'link_past',
          badge: 'Vế 1',
          title: 'Kiến thức nền & Bài học từ quá khứ',
          placeholder:
            'Chốt kiến thức cốt lõi và 2–3 bài học rút ra trực tiếp từ sự kiện (lấy dân làm gốc, chớp thời cơ, pháp lý UNCLOS 1982...)',
        },
        {
          key: 'link_present',
          badge: 'Vế 2',
          title: 'Thực tiễn Việt Nam hiện nay (2024–2026)',
          placeholder:
            'Chứng minh bài học đó đang được vận dụng vào việc gì cụ thể (chuyển đổi số NQ 57, đối ngoại, bảo vệ Biển Đông...)',
        },
        {
          key: 'link_youth',
          badge: 'Vế 3 + Kết',
          title: 'Hành động cụ thể của thế hệ trẻ & Chốt ý',
          placeholder:
            'Nêu 2–3 việc làm thiết thực của học sinh (làm chủ công nghệ/AI, giữ bản sắc văn hóa, phản bác tin giả)...',
        },
      ],
    };
  }

  const isHybridLink = t.includes('liên hệ');
  return {
    templateLabel: 'Khuôn mẫu Phân tích – Hệ thống hóa (Hệ 2 trục)',
    fields: [
      {
        key: 'analyze_axis_v',
        badge: 'Mở + Trục dọc',
        title: 'Chia giai đoạn & Chốt từ khóa bản chất',
        placeholder:
          'Mở bài 2–3 dòng trực diện → Tách quá trình thành 2–3 chặng rõ ràng và chốt thẳng từ khóa barem...',
      },
      {
        key: 'analyze_axis_h',
        badge: 'Thân (P-M-E-D)',
        title: 'Bóc tách luận điểm & Dẫn chứng cốt lõi',
        placeholder:
          'Rà đủ Chính trị (P) – Quân sự (M) – Kinh tế (E) – Ngoại giao (D), mỗi ý gắn 1–2 sự kiện/mốc năm chính xác...',
      },
      {
        key: 'analyze_conclusion',
        badge: 'Kết bài',
        title: isHybridLink
          ? 'Ý nghĩa lịch sử & Liên hệ thực tiễn 2024–2026'
          : 'Ý nghĩa, Quy luật lịch sử & Chốt lệnh hỏi',
        placeholder: isHybridLink
          ? 'Chốt tác động cục diện, quy luật lịch sử và liên hệ thực tiễn xây dựng/bảo vệ Tổ quốc hiện nay...'
          : 'Chốt tác động cục diện, ý nghĩa lịch sử lâu dài và trả lời trực tiếp lệnh hỏi của đề bài...',
      },
    ],
  };
}

export default function ExamWorkbenchModule({
  level,
  examScope = '11',
  setExamScope,
  examDrafts,
  updateExamDraft,
  initialExamId = null,
  onNavigateToLesson,
  onOpenStrategyDrawer,
  logError,
}) {
  const [scopeFilter, setScopeFilter] = useState(() => {
    if (initialExamId) {
      const target = examBank.find((e) => e.id === initialExamId);
      if (target && !matchesExamScope(target, examScope)) return 'ALL';
    }
    return examScope || '11';
  });
  const [topicFilter, setTopicFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [selectedExamId, setSelectedExamId] = useState(
    initialExamId && examBank.some((e) => e.id === initialExamId)
      ? initialExamId
      : examBank[0]?.id || 'exam-11-1',
  );
  const [quickStudyOpen, setQuickStudyOpen] = useState(true);
  const [showBarem, setShowBarem] = useState(false);
  const [showScanner, setShowScanner] = useState(true);
  const [outlinerOpen, setOutlinerOpen] = useState(false);
  const [showSkeletonCompare, setShowSkeletonCompare] = useState(false);
  const [mtkChecked, setMtkChecked] = useState({});
  const [savedMissingNotice, setSavedMissingNotice] = useState(false);

  const [checkedBarem, setCheckedBarem] = useState(() => {
    try {
      const saved = window.localStorage.getItem('history_lab_checked_barem');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [timerPresetSec, setTimerPresetSec] = useState(30 * 60);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem('history_lab_checked_barem', JSON.stringify(checkedBarem));
    } catch {
      // ignore storage errors
    }
  }, [checkedBarem]);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formatClock = (totalSec) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const applyPreset = (mins) => {
    setTimerRunning(false);
    setTimerPresetSec(mins * 60);
    setSecondsLeft(mins * 60);
  };

  const examTypes = useMemo(() => [...new Set(examBank.map((q) => q.type))], []);

  const scopedQuestions = useMemo(
    () => examBank.filter((q) => matchesExamScope(q, scopeFilter)),
    [scopeFilter],
  );

  const availableTopics = useMemo(() => {
    const codes = [...new Set(scopedQuestions.map((q) => q.topicCode).filter(Boolean))];
    return codes;
  }, [scopedQuestions]);

  const filteredQuestions = useMemo(() => {
    const globalRank = levelRank(level);
    return scopedQuestions.filter((q) => {
      if (topicFilter !== 'ALL' && q.topicCode !== topicFilter) return false;
      if (levelFilter === 'GLOBAL' && levelRank(q.level) > globalRank) return false;
      if (levelFilter !== 'ALL' && levelFilter !== 'GLOBAL' && q.level !== levelFilter) {
        return false;
      }
      if (typeFilter !== 'ALL' && q.type !== typeFilter) return false;
      return true;
    });
  }, [scopedQuestions, topicFilter, levelFilter, typeFilter, level]);

  const activeExam =
    filteredQuestions.find((q) => q.id === selectedExamId) ||
    filteredQuestions[0] ||
    examBank[0];

  const draft = useMemo(
    () => examDrafts[activeExam.id] || {},
    [examDrafts, activeExam.id],
  );
  const outlineConfig = useMemo(
    () => getOutlineTemplateByType(activeExam.type),
    [activeExam.type],
  );
  const examCategory = useMemo(() => classifyExamType(activeExam), [activeExam]);
  const mtkOutliner = useMemo(() => buildMTKOutliner(activeExam), [activeExam]);

  const combinedDraftText = useMemo(
    () => outlineConfig.fields.map((f) => draft[f.key] || '').join('\n'),
    [draft, outlineConfig.fields],
  );

  // Upgraded Barem Scanner v2.0 (3-bucket diagnostics)
  const baremScan = useMemo(
    () => scanExamDraft(activeExam, combinedDraftText),
    [activeExam, combinedDraftText],
  );

  const selfScore = useMemo(() => {
    let total = 0;
    activeExam.baremSections.forEach((sec, sIdx) => {
      sec.items.forEach((item, iIdx) => {
        const key = `${activeExam.id}-${sIdx}-${iIdx}`;
        if (checkedBarem[key]) {
          total += parseVietnameseScore(item.points);
        }
      });
    });
    return total;
  }, [activeExam, checkedBarem]);

  const toggleBaremItem = (key) => {
    setCheckedBarem((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveMissingToErrors = () => {
    if (!logError || baremScan.missing.length === 0) return;
    for (const m of baremScan.missing) {
      logError({
        source: 'barem',
        refId: `${activeExam.id}::${m.keyword}`,
        title: m.keyword,
        context: `Đề #${activeExam.number} (${examCategory.label}) • ${m.sectionTitle || 'Thiếu từ khóa Barem'}`,
        expectedAnswer: m.hint || m.keyword,
        lessonId: activeExam.lessonIds?.[0] || null,
        examId: activeExam.id,
        grade: microLessons.find((l) => l.id === activeExam.lessonIds?.[0])?.grade || '',
      });
    }
    setSavedMissingNotice(true);
    window.setTimeout(() => setSavedMissingNotice(false), 2400);
  };

  const elapsedPct = Math.round(((timerPresetSec - secondsLeft) / timerPresetSec) * 100);
  const currentPhase = getPacingPhase(elapsedPct);
  const primaryLesson = microLessons.find((l) => l.id === activeExam.lessonIds?.[0]) || null;

  return (
    <div className="space-y-8">
      {/* Editorial Header & Filters */}
      <section className="hero-emerald-banner space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
              <FileCheck2 className="h-3.5 w-3.5" />
              Essay Mastery Studio • Barem Scanner v2.0 &amp; Khung M–T–K
            </p>
            <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Ngân hàng {scopedQuestions.length} câu tự luận ({getScopeMeta(scopeFilter).label})
            </h2>
            <p className="text-xs font-semibold text-[var(--accent-text)]">
              {getScopeMeta(scopeFilter).subtitle} • Hiển thị {filteredQuestions.length} câu
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableTopics.length > 1 && (
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="ALL">Mọi chủ đề ({availableTopics.join(' · ')})</option>
                {availableTopics.map((tc) => (
                  <option key={tc} value={tc}>
                    Chủ đề {tc}
                  </option>
                ))}
              </select>
            )}

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              <option value="ALL">Mọi cấp độ ({scopedQuestions.length} câu)</option>
              <option value="GLOBAL">Phù hợp cấp độ Header ({LEVEL_LABELS[level]})</option>
              <option value="CAP_TRUONG">Chỉ Cấp Trường</option>
              <option value="CAP_CUM">Chỉ Cấp Cụm</option>
              <option value="CAP_TINH">Chỉ Cấp Tỉnh/TP</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              <option value="ALL">Mọi dạng câu hỏi</option>
              {examTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Scope Filter Tag Pills */}
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/85 p-1"
          role="group"
          aria-label="Lọc câu hỏi theo phạm vi thi"
        >
          {EXAM_SCOPE_TABS.map((tab) => {
            const active = scopeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setScopeFilter(tab.id);
                  setTopicFilter('ALL');
                  setExamScope?.(tab.id);
                }}
                title={tab.subtitle}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? gradeActiveChipClass(tab.id)
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Question Chips */}
        <div className="flex flex-wrap gap-1.5">
          {filteredQuestions.map((q) => {
            const isSelected = q.id === activeExam.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setSelectedExamId(q.id);
                  setShowBarem(false);
                  setShowSkeletonCompare(false);
                  setSavedMissingNotice(false);
                }}
                className={`font-mono-archival cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                {q.code || `Câu ${q.number}`}
              </button>
            );
          })}
        </div>
      </section>

      {/* Split-Screen Workbench */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT: Prompt, GDPT 2018 Type Badge, Source Excerpt & Collapsible M-T-K Outliner */}
        <section className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
          <div className="archival-card archival-accent-top flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-archival rounded bg-[var(--accent)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-on)]">
                  {activeExam.code || `Câu ${activeExam.number}`}
                </span>
                {activeExam.pillarTag && (
                  <span className="brass-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                    ⚡ {activeExam.pillarTag}
                  </span>
                )}
                <span className={`${levelPillClass(activeExam.level)} rounded px-2.5 py-0.5 text-xs font-bold`}>
                  {LEVEL_LABELS[activeExam.level]}
                </span>
                <span className={`${examCategory.badgeClass} rounded px-2.5 py-0.5 text-xs font-bold`}>
                  {examCategory.label}
                </span>
                {getItemScopeBadges(activeExam).map((b) => (
                  <span
                    key={b.id}
                    className="accent-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold"
                  >
                    {b.id === 'TRUONG_0601' ? 'Trường 06/01' : 'Cụm 27/02'}
                  </span>
                ))}
                <span className="font-mono-archival rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold">
                  {activeExam.maxScore}
                </span>
              </div>

              <div className="mt-2 text-[11px] font-medium text-[var(--text-muted)]">
                {activeExam.type} • {examCategory.shortHint}
              </div>

              {activeExam.sourceExcerpt && (
                <blockquote className="archival-brass-rule mt-4 rounded-r-lg p-4">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[var(--brass-text)] uppercase">
                    <Quote className="h-3.5 w-3.5" />
                    Đoạn trích tư liệu lịch sử
                  </div>
                  <p className="font-serif-editorial text-sm italic leading-relaxed text-[var(--text-primary)]">
                    {activeExam.sourceExcerpt}
                  </p>
                </blockquote>
              )}

              <div className="mt-4">
                <div className="text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
                  Yêu cầu đề bài
                </div>
                <p className="font-serif-editorial mt-2 text-base font-semibold leading-relaxed text-[var(--text-primary)] md:text-lg">
                  {activeExam.questionTask}
                </p>
              </div>

              {activeExam.lessonIds?.length > 0 && onNavigateToLesson && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-3">
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                    Bài học nền tảng:
                  </span>
                  {activeExam.lessonIds.map((lid) => {
                    const foundLesson = microLessons.find((l) => l.id === lid);
                    if (!foundLesson) return null;
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => onNavigateToLesson(lid)}
                        className="accent-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Xem lại Tờ phao Bài {foundLesson.code}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Quick-Memorize Card: Số đếm trụ ý + Trụ ý từ khóa in đậm + 1 dòng Nhớ nhanh */}
          {(activeExam.pillarTag || activeExam.quickMemory) && (
            <div className="archival-card archival-brass-top overflow-hidden">
              <button
                type="button"
                onClick={() => setQuickStudyOpen((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 bg-[var(--brass-soft)]/55 px-4 py-3 text-left transition hover:bg-[var(--brass-soft)]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[var(--brass-text)]" />
                  <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                    Tờ phao Trụ ý &amp; Nhớ nhanh
                  </span>
                  {activeExam.pillarTag && (
                    <span className="brass-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold">
                      {activeExam.pillarTag}
                    </span>
                  )}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--brass-text)]">
                  {quickStudyOpen ? (
                    <>
                      Che khi viết <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Mở học nhanh <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </span>
              </button>

              {quickStudyOpen && (
                <div className="space-y-3 p-4 text-xs leading-relaxed">
                  {activeExam.baremSections.map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 font-bold text-[var(--accent-text)]">
                        <span>{sec.title}</span>
                        <span className="font-mono-archival text-[10px] text-[var(--text-muted)]">
                          {sec.score}
                        </span>
                      </div>
                      <ul className="space-y-1.5 pl-1">
                        {sec.items.map((it, iIdx) => (
                          <li
                            key={iIdx}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/45 p-2.5 text-[var(--text-primary)]"
                          >
                            {renderHighlightedBaremText(it.text)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {activeExam.quickMemory && (
                    <div className="rounded-lg border border-[var(--match-border)] bg-[var(--match-bg)]/55 p-3 font-mono-archival text-[11px] font-bold leading-relaxed text-[var(--text-primary)]">
                      {activeExam.quickMemory}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Collapsible Interactive M–T–K Outliner + Toggleable Skeleton Compare */}
          <div className="archival-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOutlinerOpen((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between gap-2 bg-[var(--bg-subtle)]/80 px-4 py-3 text-left transition hover:bg-[var(--bg-hover)]"
            >
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-[var(--accent-text)]" />
                <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                  Khung dàn ý M–T–K (Mở → Thân → Kết)
                </span>
              </div>
              {outlinerOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {outlinerOpen && (
              <div className="space-y-3 p-4 text-xs">
                {/* Mở bài */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-3">
                  <div className="font-bold text-[var(--accent-text)]">{mtkOutliner.opening.title}</div>
                  <ul className="mt-1.5 space-y-1 text-[var(--text-secondary)]">
                    {mtkOutliner.opening.checklist.map((c, i) => {
                      const k = `${activeExam.id}-m-${i}`;
                      return (
                        <li key={k}>
                          <button
                            type="button"
                            onClick={() => setMtkChecked((p) => ({ ...p, [k]: !p[k] }))}
                            className="flex cursor-pointer items-start gap-1.5 text-left"
                          >
                            {mtkChecked[k] ? (
                              <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--match-text)]" />
                            ) : (
                              <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                            )}
                            <span className={mtkChecked[k] ? 'line-through opacity-65' : ''}>{c}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Thân bài */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-3">
                  <div className="font-bold text-[var(--brass-text)]">{mtkOutliner.body.title}</div>
                  <div className="mt-2 space-y-1.5">
                    {mtkOutliner.body.sections.map((sec) => {
                      const k = `${activeExam.id}-t-${sec.index}`;
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setMtkChecked((p) => ({ ...p, [k]: !p[k] }))}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-left"
                        >
                          <span className="flex items-center gap-1.5">
                            {mtkChecked[k] ? (
                              <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[var(--match-text)]" />
                            ) : (
                              <Square className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                            )}
                            <span className={`font-semibold text-[var(--text-primary)] ${mtkChecked[k] ? 'line-through opacity-65' : ''}`}>
                              Luận điểm {sec.index}: {sec.title} ({sec.itemCount} ý)
                            </span>
                          </span>
                          <span className="font-mono-archival text-[10px] font-bold text-[var(--accent-text)]">
                            {sec.score}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Kết bài */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-3">
                  <div className="font-bold text-[var(--match-text)]">{mtkOutliner.closing.title}</div>
                  <ul className="mt-1.5 space-y-1 text-[var(--text-secondary)]">
                    {mtkOutliner.closing.checklist.map((c, i) => {
                      const k = `${activeExam.id}-k-${i}`;
                      return (
                        <li key={k}>
                          <button
                            type="button"
                            onClick={() => setMtkChecked((p) => ({ ...p, [k]: !p[k] }))}
                            className="flex cursor-pointer items-start gap-1.5 text-left"
                          >
                            {mtkChecked[k] ? (
                              <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--match-text)]" />
                            ) : (
                              <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                            )}
                            <span className={mtkChecked[k] ? 'line-through opacity-65' : ''}>{c}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Toggleable "So sánh với sườn ý chuẩn" (purely from verified baremSections) */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowSkeletonCompare((v) => !v)}
                    className="brass-pill inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold"
                  >
                    {showSkeletonCompare ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showSkeletonCompare ? 'Ẩn sườn ý chuẩn' : 'So sánh với sườn ý chuẩn'}</span>
                  </button>

                  {showSkeletonCompare && (
                    <div className="mt-2.5 space-y-2 rounded-lg border border-[var(--brass-border)] bg-[var(--brass-soft)]/45 p-3">
                      {mtkOutliner.body.sections.map((sec) => (
                        <div key={sec.index}>
                          <div className="font-bold text-[var(--text-primary)]">
                            {sec.index}. {sec.title} ({sec.score})
                          </div>
                          <ul className="mt-1 space-y-1 pl-3 text-[11px] text-[var(--text-secondary)]">
                            {sec.bulletPreviews.map((bp, i) => (
                              <li key={i}>
                                • <span className="font-mono-archival font-semibold text-[var(--brass-text)]">[{bp.points}]</span>{' '}
                                {renderHighlightedBaremText(bp.text)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {activeExam.quickMemory && (
                        <div className="mt-2 rounded border border-[var(--match-border)] bg-[var(--match-bg)]/55 p-2.5 font-mono-archival text-[11px] font-bold text-[var(--text-primary)]">
                          {activeExam.quickMemory}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT: Outline Draft Inputs + Split Pacing Timer + 3-Bucket Barem Scanner v2.0 + Full Barem */}
        <section className="space-y-5 lg:col-span-7">
          <div className="archival-card p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial text-lg font-bold">
                  Khung lập dàn ý — Tự động khớp Dạng bài
                </h3>
                <div className="brass-pill mt-1 inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-[11px] font-semibold">
                  {outlineConfig.templateLabel}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenStrategyDrawer && (
                  <button
                    type="button"
                    onClick={onOpenStrategyDrawer}
                    className="brass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85"
                  >
                    <ScrollText className="h-3.5 w-3.5" />
                    <span>Sổ tay 3 tầng &amp; Chống dính chữ</span>
                  </button>
                )}
                <span className="text-[11px] text-[var(--text-muted)]">Tự động lưu</span>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {outlineConfig.fields.map((field) => (
                <div key={field.key}>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                    <span className="brass-pill font-mono-archival rounded px-2 py-0.5 text-[11px]">
                      {field.badge}
                    </span>
                    {field.title}
                  </label>
                  <textarea
                    rows={3}
                    value={draft[field.key] || ''}
                    onChange={(e) => updateExamDraft(activeExam.id, field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  />
                </div>
              ))}
            </div>

            {/* Split Pacing Timer: 20p / 30p / 45p with 15% Dàn ý -> 75% Viết -> 10% Soát mốc */}
            <div className="mt-4 space-y-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <Clock className="h-4 w-4 text-[var(--accent-text)]" />
                  <span>Đồng hồ chia pha:</span>
                  <span
                    className={`font-mono-archival rounded-md px-2 py-0.5 text-sm font-bold ${
                      secondsLeft === 0
                        ? 'border border-[var(--crit-border)] bg-[var(--crit-bg)] text-[var(--crit-text)]'
                        : 'border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    {formatClock(secondsLeft)}
                  </span>
                  <span className={`${currentPhase.pill} font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold`}>
                    {currentPhase.label}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[20, 30, 45].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => applyPreset(mins)}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                        timerPresetSec === mins * 60
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      {mins}p
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="btn-accent inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1 text-[11px]"
                  >
                    {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    {timerRunning ? 'Tạm dừng' : 'Bắt đầu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(timerPresetSec);
                    }}
                    title="Đặt lại đồng hồ"
                    className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* 15% / 75% / 10% Split Track */}
              <div className="space-y-1">
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="progress-fill-rich h-full transition-all duration-300"
                    style={{ width: `${elapsedPct}%` }}
                  />
                  <span className="pointer-events-none absolute top-0 bottom-0 left-[15%] w-0.5 bg-[var(--bg-surface)]" />
                  <span className="pointer-events-none absolute top-0 bottom-0 left-[90%] w-0.5 bg-[var(--bg-surface)]" />
                </div>
                <div className="font-mono-archival flex flex-wrap justify-between gap-1 text-[10px] text-[var(--text-muted)]">
                  <span>1. Lập dàn ý 15% ({(timerPresetSec * 0.15 / 60).toFixed(1).replace('.0', '')}p)</span>
                  <span>2. Viết ý chính 75% ({(timerPresetSec * 0.75 / 60).toFixed(1).replace('.0', '')}p)</span>
                  <span>3. Soát mốc năm 10% ({(timerPresetSec * 0.1 / 60).toFixed(1).replace('.0', '')}p)</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowScanner((s) => !s)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    showScanner || showBarem
                      ? 'border-[var(--brass)] bg-[var(--brass-soft)] text-[var(--brass-text)]'
                      : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <ScanSearch className="h-4 w-4" />
                  <span>{showScanner ? 'Ẩn Barem Scanner v2.0' : 'Quét Từ khóa Barem v2.0'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBarem((s) => !s)}
                  className="btn-accent inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm"
                >
                  {showBarem ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {showBarem ? 'Ẩn Barem' : 'Mở Barem (0,25đ)'}
                </button>
              </div>

              {showBarem && (
                <div className="match-pill font-mono-archival inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold tabular-nums">
                  <Scale className="h-4 w-4" />
                  Tự chấm: {selfScore.toFixed(2).replace('.', ',')} / 3,00 điểm
                </div>
              )}
            </div>

            {/* 3-BUCKET BAREM SCANNER v2.0 */}
            {(showScanner || showBarem) && baremScan.total > 0 && (
              <div className="mt-5 space-y-4 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                    <ScanSearch className="h-4 w-4 text-[var(--brass)]" />
                    <span>Barem Scanner v2.0 — Chuẩn dấu cũ/mới &amp; Bảo vệ mốc năm tuyệt đối</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="match-pill font-mono-archival rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                      Trúng {baremScan.matchedCount}/{baremScan.total} ý lõi ({baremScan.percent}%)
                    </span>
                    <span className="grade-12-pill font-mono-archival rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                      Khung ý: {baremScan.estimatedBand.toFixed(1).replace('.', ',')}/10 (~{baremScan.estimatedScore3.toFixed(2).replace('.', ',')}đ)
                    </span>
                  </div>
                </div>

                <div className="progress-track h-2.5 w-full overflow-hidden rounded-full">
                  <div
                    className="progress-fill-rich h-full rounded-full transition-all duration-300"
                    style={{ width: `${baremScan.percent}%` }}
                  />
                </div>

                {/* Bucket 1: Đã trúng ý lõi */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--match-text)] uppercase">
                    1. Đã trúng ý lõi ({baremScan.hit.length})
                  </div>
                  {baremScan.hit.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      Gõ dàn ý ở các ô phía trên để hệ thống quét tự động theo thời gian thực.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {baremScan.hit.map((item) => (
                        <span
                          key={item.keyword}
                          className="match-pill inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold"
                          title={
                            item.matchedVia && item.matchedVia !== item.keyword
                              ? `Khớp đồng nghĩa chuẩn qua: "${item.matchedVia}"`
                              : 'Khớp trực tiếp'
                          }
                        >
                          <Check className="h-3 w-3 shrink-0" />
                          <span>{item.keyword}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bucket 2: Thiếu — cần bổ sung */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] font-bold text-[var(--miss-text)] uppercase">
                      2. Thiếu — cần bổ sung ({baremScan.missing.length})
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {baremScan.missing.length > 0 && logError && (
                        <button
                          type="button"
                          onClick={handleSaveMissingToErrors}
                          className="crit-pill inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-0.5 text-[11px] font-bold transition hover:opacity-90"
                        >
                          <AlertCircle className="h-3 w-3" />
                          <span>
                            {savedMissingNotice ? 'Đã lưu vào Sổ tay lỗi!' : 'Lưu ý thiếu vào Sổ tay lỗi'}
                          </span>
                        </button>
                      )}
                      {primaryLesson && onNavigateToLesson && (
                        <button
                          type="button"
                          onClick={() => onNavigateToLesson(primaryLesson.id)}
                          className="accent-pill inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-0.5 text-[11px] font-semibold"
                        >
                          <BookOpen className="h-3 w-3" />
                          <span>Ôn nhanh Bài {primaryLesson.code}</span>
                        </button>
                      )}
                    </div>
                  </div>
                  {baremScan.missing.length === 0 ? (
                    <p className="text-xs font-semibold text-[var(--match-text)]">
                      ✓ Đã phủ đủ 100% từ khóa lõi của câu này!
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {baremScan.missing.map((item) => (
                        <span
                          key={item.keyword}
                          className="miss-pill inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold"
                        >
                          <X className="h-3 w-3 shrink-0" />
                          <span>{item.keyword}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bucket 3: Mốc / từ khóa ăn điểm cao */}
                {(baremScan.bonusHit.length > 0 || baremScan.bonusMissing.length > 0) && (
                  <div className="space-y-1.5 border-t border-[var(--border)] pt-3">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[var(--brass-text)] uppercase">
                      <Sparkles className="h-3 w-3" />
                      3. Mốc năm &amp; cụm neo ăn điểm cao ({baremScan.bonusHit.length}/
                      {baremScan.bonusHit.length + baremScan.bonusMissing.length})
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {baremScan.bonusHit.map((b) => (
                        <span
                          key={`bh-${b.keyword}`}
                          className="match-pill font-mono-archival inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                        >
                          <Check className="h-3 w-3" /> {b.keyword}
                        </span>
                      ))}
                      {baremScan.bonusMissing.map((b) => (
                        <span
                          key={`bm-${b.keyword}`}
                          className="unseen-pill font-mono-archival inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                        >
                          + {b.keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="border-t border-[var(--border)] pt-2 text-[11px] italic text-[var(--text-muted)]">
                  * Lưu ý: {baremScan.disclaimer}
                </p>
              </div>
            )}
          </div>

          {/* Full Barem Panel */}
          {showBarem && (
            <div className="archival-card archival-brass-top p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-serif-editorial text-lg font-bold text-[var(--accent-text)]">
                    Đáp án chuẩn Barem — {activeExam.code || `Câu ${activeExam.number}`}
                  </h4>
                  {activeExam.pillarTag && (
                    <span className="brass-pill font-mono-archival rounded px-2 py-0.5 text-xs font-bold">
                      {activeExam.pillarTag}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[var(--text-muted)]">
                  Tích từng ý đạt được để tính điểm
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {activeExam.baremSections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="text-sm font-bold text-[var(--text-primary)]">{sec.title}</h5>
                      <span className="font-mono-archival rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-bold text-[var(--accent-text)]">
                        {sec.score}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {sec.items.map((item, iIdx) => {
                        const key = `${activeExam.id}-${sIdx}-${iIdx}`;
                        const checked = Boolean(checkedBarem[key]);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleBaremItem(key)}
                            className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition ${
                              checked
                                ? 'border-[var(--match-border)] bg-[var(--match-bg)]/65'
                                : 'border-[var(--border)] bg-[var(--bg-subtle)]/50 hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {checked ? (
                                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--match-text)]" />
                              ) : (
                                <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                              )}
                              <span className="text-xs leading-relaxed text-[var(--text-primary)]">
                                {renderHighlightedBaremText(item.text)}
                              </span>
                            </div>

                            {item.points && (
                              <span className="brass-pill font-mono-archival shrink-0 rounded px-2 py-0.5 text-xs font-bold">
                                +{item.points}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {activeExam.quickMemory && (
                  <div className="rounded-lg border border-[var(--match-border)] bg-[var(--match-bg)]/55 p-3.5 font-mono-archival text-xs font-bold leading-relaxed text-[var(--text-primary)]">
                    {activeExam.quickMemory}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
