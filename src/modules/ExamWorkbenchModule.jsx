import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  Pause,
  Play,
  Quote,
  RotateCcw,
  Scale,
  ScanSearch,
  ScrollText,
  Square,
  X,
} from 'lucide-react';
import examBank from '../data/examBank.json';
import microLessons from '../data/microLessons.json';
import { levelRank } from '../hooks/useHistoryLab';

const LEVEL_LABELS = {
  CAP_TRUONG: 'Cấp Trường',
  CAP_CUM: 'Cấp Cụm',
  CAP_TINH: 'Cấp Tỉnh/TP',
};

function parseVietnameseScore(ptStr) {
  if (!ptStr) return 0;
  const cleaned = ptStr.replace(/đ/g, '').replace(',', '.').trim();
  const num = Number.parseFloat(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

function normalizeForMatch(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[–—\-_,.;:!?()[\]{}"'“”‘’/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Highlight quoted terms or prefix labels before ":" as barem keywords
function renderHighlightedBaremText(text) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx < 48) {
    const head = text.slice(0, colonIdx + 1);
    const tail = text.slice(colonIdx + 1);
    return (
      <>
        <strong className="barem-pill mr-1 rounded px-1.5 py-0.5 font-semibold">{head}</strong>
        {tail}
      </>
    );
  }
  return text;
}

function getOutlineTemplateByType(questionType = '') {
  const t = questionType.toLowerCase();

  if (t.includes('so sánh')) {
    const isHybridLink = t.includes('liên hệ');
    const fields = [
      {
        key: 'compare_opening',
        badge: 'Bước 1',
        title: 'Mở bài — Giới thiệu đối tượng A & B',
        placeholder:
          'Nêu ngắn gọn bối cảnh ra đời, vị trí lịch sử của hai đối tượng và khẳng định vừa có nét chung vừa có điểm khác biệt...',
      },
      {
        key: 'compare_similar',
        badge: 'Bước 2',
        title: 'Điểm giống nhau',
        placeholder:
          'Gạch đầu dòng 2–3 nét tương đồng về mục tiêu cốt lõi, bối cảnh lịch sử, động lực hoặc ý nghĩa...',
      },
      {
        key: 'compare_table',
        badge: 'Bước 3',
        title: 'Bảng tiêu chí khác nhau (Tiêu chí | A | B)',
        placeholder:
          'Phác nhanh các tiêu chí đối chiếu ngang: Lãnh đạo | Lực lượng | Hình thức/Quy mô | Tính chất | Kết quả...',
      },
      {
        key: 'compare_causes',
        badge: 'Bước 4',
        title: isHybridLink
          ? '3 nguyên nhân khác biệt & Liên hệ thực tiễn'
          : '3 nguyên nhân dẫn đến sự khác biệt',
        placeholder: isHybridLink
          ? '1) Điều kiện lịch sử - xã hội; 2) Lực lượng lãnh đạo; 3) Bối cảnh quốc tế + Rút ra liên hệ hiện nay...'
          : '1) Điều kiện lịch sử - xã hội; 2) Giai cấp/Lực lượng lãnh đạo; 3) Tương quan lực lượng & Bối cảnh quốc tế...',
      },
    ];
    return {
      templateLabel: 'Khuôn mẫu Dạng 2: So sánh đa chiều (4 bước cứng)',
      fields,
    };
  }

  if (t.includes('tư liệu')) {
    const isHybridLink = t.includes('liên hệ');
    return {
      templateLabel: 'Khuôn mẫu Dạng 3: Khai thác tư liệu lịch sử (3 bước)',
      fields: [
        {
          key: 'source_decode',
          badge: 'Bước 1',
          title: 'Giải mã nguồn tư liệu (Mở bài)',
          placeholder:
            'Xác định đoạn trích thuộc văn kiện nào, tác giả/cơ quan nào ban hành và ra đời trong bối cảnh lịch sử nào...',
        },
        {
          key: 'source_keywords',
          badge: 'Bước 2',
          title: 'Bóc tách từ khóa ngay trên đề',
          placeholder:
            'Nhặt các cụm từ đắt giá trong ngoặc kép của tư liệu, giải thích nghĩa đen & nghĩa bóng lịch sử để trả lời trực diện...',
        },
        {
          key: 'source_expand',
          badge: 'Bước 3',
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
      templateLabel: 'Khuôn mẫu Dạng 4: Liên hệ thực tiễn & Bài học (3 vế)',
      fields: [
        {
          key: 'link_past',
          badge: 'Vế 1',
          title: 'Bài học kinh nghiệm từ quá khứ',
          placeholder:
            'Chốt 2–3 bài học cốt lõi rút ra trực tiếp từ sự kiện (lấy dân làm gốc, chớp thời cơ, kết hợp nội lực – ngoại lực...)',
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
          badge: 'Vế 3',
          title: 'Hành động cụ thể của thế hệ trẻ',
          placeholder:
            'Nêu 2–3 việc làm thiết thực của học sinh/sinh viên (làm chủ công nghệ/AI, giữ bản sắc văn hóa, phản bác tin giả...)',
        },
      ],
    };
  }

  const isHybridLink = t.includes('liên hệ');
  return {
    templateLabel: 'Khuôn mẫu Dạng 1: Phân tích – Hệ thống hóa (Hệ 2 trục)',
    fields: [
      {
        key: 'analyze_axis_v',
        badge: 'Trục dọc',
        title: 'Chia giai đoạn & Chốt từ khóa bản chất (Mở đoạn)',
        placeholder:
          'Tách quá trình thành 2–3 chặng thời gian rõ ràng và chốt thẳng các từ khóa barem cho từng chặng...',
      },
      {
        key: 'analyze_axis_h',
        badge: 'Trục ngang',
        title: 'Bóc tách 4 mặt P-M-E-D & Dẫn chứng cốt lõi',
        placeholder:
          'Rà đủ Chính trị (P) – Quân sự (M) – Kinh tế (E) – Ngoại giao (D), mỗi ý gắn 1–2 sự kiện/mốc năm chính xác...',
      },
      {
        key: 'analyze_conclusion',
        badge: 'Kết luận',
        title: isHybridLink
          ? 'Ý nghĩa lịch sử & Liên hệ thực tiễn 2024–2026'
          : 'Ý nghĩa, Quy luật lịch sử & Kết bài',
        placeholder: isHybridLink
          ? 'Chốt tác động cục diện, quy luật lịch sử và liên hệ thực tiễn xây dựng/bảo vệ Tổ quốc hiện nay...'
          : 'Chốt tác động cục diện, ý nghĩa lịch sử lâu dài và trả lời trực tiếp lệnh hỏi của đề bài...',
      },
    ],
  };
}

export default function ExamWorkbenchModule({
  level,
  examDrafts,
  updateExamDraft,
  initialExamId = null,
  onNavigateToLesson,
  onOpenStrategyDrawer,
}) {
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [selectedExamId, setSelectedExamId] = useState(
    initialExamId && examBank.some((e) => e.id === initialExamId)
      ? initialExamId
      : examBank[0]?.id || 'exam-1',
  );
  const [showBarem, setShowBarem] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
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

  const examTypes = useMemo(() => {
    return [...new Set(examBank.map((q) => q.type))];
  }, []);

  const filteredQuestions = useMemo(() => {
    const globalRank = levelRank(level);
    return examBank.filter((q) => {
      if (levelFilter === 'GLOBAL' && levelRank(q.level) > globalRank) return false;
      if (
        levelFilter !== 'ALL' &&
        levelFilter !== 'GLOBAL' &&
        q.level !== levelFilter
      ) {
        return false;
      }
      if (typeFilter !== 'ALL' && q.type !== typeFilter) return false;
      return true;
    });
  }, [levelFilter, typeFilter, level]);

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

  const keywordScan = useMemo(() => {
    const required = Array.isArray(activeExam.requiredKeywords) ? activeExam.requiredKeywords : [];
    const combinedDraft = normalizeForMatch(
      outlineConfig.fields.map((f) => draft[f.key] || '').join(' '),
    );
    const items = required.map((kw) => {
      const normKw = normalizeForMatch(kw);
      const matched = Boolean(normKw) && combinedDraft.includes(normKw);
      return { keyword: kw, matched };
    });
    const matchedCount = items.filter((i) => i.matched).length;
    const total = items.length;
    const percent = total > 0 ? Math.round((matchedCount / total) * 100) : 0;
    return { items, matchedCount, total, percent };
  }, [activeExam, draft, outlineConfig.fields]);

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

  return (
    <div className="space-y-8">
      {/* Editorial Header & Filters */}
      <section className="space-y-5 border-b border-[var(--border-ink)] pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
              <FileCheck2 className="h-3.5 w-3.5" />
              Phân hệ 6 • Phòng Luyện đề &amp; Soi Barem 0,25đ
            </p>
            <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Ngân hàng 18 đề tự luận chuẩn GDPT 2018
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              <option value="ALL">Tất cả 18 câu</option>
              <option value="GLOBAL">Phù hợp cấp độ Header ({LEVEL_LABELS[level]})</option>
              <option value="CAP_TRUONG">Chỉ Cấp Trường</option>
              <option value="CAP_CUM">Chỉ Cấp Cụm</option>
              <option value="CAP_TINH">Chỉ Cấp Tỉnh/TP</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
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
                }}
                className={`font-mono-archival cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                    : 'border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                Câu {q.number}
              </button>
            );
          })}
        </div>
      </section>

      {/* Split-Screen Workbench */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT: Prompt & Source Excerpt */}
        <section className="archival-card flex flex-col justify-between p-6 lg:sticky lg:top-28 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-archival rounded bg-[var(--accent-crimson)] px-2.5 py-0.5 text-xs font-bold text-white">
                Câu {activeExam.number}
              </span>
              <span className="barem-pill rounded px-2.5 py-0.5 text-xs font-semibold">
                {LEVEL_LABELS[activeExam.level]}
              </span>
              <span className="font-mono-archival rounded border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-semibold">
                {activeExam.maxScore}
              </span>
            </div>

            <div className="mt-2 text-xs font-semibold text-[var(--text-muted)]">
              {activeExam.type}
            </div>

            {activeExam.sourceExcerpt && (
              <blockquote className="mt-4 rounded-xl border-l-4 border-[var(--accent-crimson)] bg-[var(--bg-subtle)] p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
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
                {activeExam.sourceExcerpt
                  ? activeExam.questionTask
                      .replace(/^Đọc đoạn [^:]+:\s*"[^"]+"\s*/i, '')
                      .replace(/^\s*([a-zà-ỹ])/, (_, c) => c.toUpperCase())
                  : activeExam.questionTask}
              </p>
            </div>

            {activeExam.lessonIds?.length > 0 && onNavigateToLesson && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-ink)] pt-3">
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
                      className="crimson-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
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

          <div className="mt-6 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong>Quy trình luyện tập khuyến nghị:</strong> Lập dàn ý nhanh theo Khối lập luận 3
            tầng ở khung bên phải trong 5–8 phút, sau đó bấm{' '}
            <strong>&ldquo;Mở Barem Chấm Điểm&rdquo;</strong> và tự tích từng ý lẻ{' '}
            <span className="font-mono-archival font-semibold">0,25đ</span> để đo độ phủ từ khóa.
          </div>
        </section>

        {/* RIGHT: 3-Layer Outline + Barem Reveal */}
        <section className="space-y-5 lg:col-span-7">
          <div className="archival-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial text-lg font-bold">
                  Khung lập dàn ý — Tự động khớp Dạng bài
                </h3>
                <div className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-bronze)]">
                  {outlineConfig.templateLabel}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenStrategyDrawer && (
                  <button
                    type="button"
                    onClick={onOpenStrategyDrawer}
                    className="barem-pill inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85"
                  >
                    <ScrollText className="h-3.5 w-3.5" />
                    <span>📘 Mở Sổ tay 3 tầng &amp; Bộ khung Liên hệ</span>
                  </button>
                )}
                <span className="text-[11px] text-[var(--text-muted)]">
                  Tự động lưu
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {outlineConfig.fields.map((field) => (
                <div key={field.key}>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                    <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[11px]">
                      {field.badge}
                    </span>
                    {field.title}
                  </label>
                  <textarea
                    rows={3}
                    value={draft[field.key] || ''}
                    onChange={(e) => updateExamDraft(activeExam.id, field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-crimson)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <Clock className="h-4 w-4 text-[var(--accent-crimson)]" />
                <span>Đồng hồ luyện đề:</span>
                <span
                  className={`font-mono-archival rounded-md px-2 py-0.5 text-sm font-bold ${
                    secondsLeft === 0
                      ? 'bg-[var(--accent-crimson)] text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {formatClock(secondsLeft)}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {[15, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => applyPreset(mins)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      timerPresetSec === mins * 60
                        ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    {mins}p
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[var(--accent-crimson)] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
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
                  className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowScanner((s) => !s)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    showScanner || showBarem
                      ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)] text-[var(--accent-bronze)]'
                      : 'border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <ScanSearch className="h-4 w-4" />
                  <span>Quét Từ khóa Barem</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBarem((s) => !s)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-crimson)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--accent-crimson-hover)] sm:text-sm"
                >
                  {showBarem ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {showBarem ? 'Ẩn Barem' : 'Mở Barem (0,25đ)'}
                </button>
              </div>

              {showBarem && (
                <div className="emerald-pill font-mono-archival inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold tabular-nums">
                  <Scale className="h-4 w-4" />
                  Tự chấm: {selfScore.toFixed(2).replace('.', ',')} / 3,00 điểm
                </div>
              )}
            </div>

            {/* Barem Keyword Scanner Panel */}
            {(showScanner || showBarem) && keywordScan.total > 0 && (
              <div className="mt-5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                    <ScanSearch className="h-4 w-4 text-[var(--accent-bronze)]" />
                    <span>Bộ quét Từ khóa Barem tự động</span>
                  </div>
                  <span className="emerald-pill font-mono-archival rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                    Trúng {keywordScan.matchedCount} / {keywordScan.total} từ khóa ăn điểm ({keywordScan.percent}%)
                  </span>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--border-ink)]">
                  <div
                    className="h-full bg-[var(--accent-emerald)] transition-all duration-300"
                    style={{ width: `${keywordScan.percent}%` }}
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {keywordScan.items.map((item, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        item.matched ? 'emerald-pill' : 'crimson-pill'
                      }`}
                    >
                      {item.matched ? (
                        <Check className="h-3 w-3 shrink-0" />
                      ) : (
                        <X className="h-3 w-3 shrink-0" />
                      )}
                      <span>{item.keyword}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Barem Panel */}
          {showBarem && (
            <div className="archival-card border-[var(--accent-bronze-border)] p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-ink)] pb-3">
                <h4 className="font-serif-editorial text-lg font-bold text-[var(--accent-crimson)]">
                  Đáp án chuẩn Barem — Câu {activeExam.number}
                </h4>
                <span className="text-xs text-[var(--text-muted)]">
                  Tích từng ý đạt được để tính điểm
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {activeExam.baremSections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-bold text-[var(--text-primary)]">{sec.title}</h5>
                      <span className="font-mono-archival rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-bold text-[var(--accent-crimson)]">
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
                            className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                              checked
                                ? 'border-[var(--accent-emerald)]/50 bg-[var(--accent-emerald-bg)]/45'
                                : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {checked ? (
                                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                              ) : (
                                <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                              )}
                              <span className="text-xs leading-relaxed text-[var(--text-primary)]">
                                {renderHighlightedBaremText(item.text)}
                              </span>
                            </div>

                            {item.points && (
                              <span className="font-mono-archival shrink-0 rounded bg-[var(--accent-bronze-bg)] px-2 py-0.5 text-xs font-bold text-[var(--accent-bronze)]">
                                +{item.points}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
