import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  Layers,
  Pause,
  PenTool,
  Play,
  Puzzle,
  RotateCcw,
  ScrollText,
  X,
} from 'lucide-react';
import strategyData from '../data/strategy.json';

const TIMER_PRESETS = [
  { label: '20p', seconds: 20 * 60 },
  { label: '30p', seconds: 30 * 60 },
  { label: '45p', seconds: 45 * 60 },
];

const ANTI_MESSY_WRITING_TACTICS = [
  {
    code: '01',
    rule: 'Ngắt dòng trắng sau mỗi luận điểm',
    why: 'Tách rõ Mở bài – từng luận điểm Thân bài – Kết bài để giám khảo quét ý trong 2 giây.',
  },
  {
    code: '02',
    rule: 'Lùi đầu dòng rõ (~1,5 cm) & giới hạn ≤ 12 dòng/đoạn',
    why: 'Tránh khối chữ đặc kín khiến chữ xấu bị bết nét và mất ý giữa đoạn.',
  },
  {
    code: '03',
    rule: 'Mở đầu ý bằng Từ khóa dẫn / Mốc năm trước dấu ":"',
    why: 'Ví dụ: "1950 (Chiến dịch Biên giới): ..." — đặt ăn điểm ngay sát lề trái.',
  },
  {
    code: '04',
    rule: 'Không viết tắt tùy tiện tiếng Việt (CMT8, KCCP, ko, đc)',
    why: 'Chỉ viết tắt các danh từ quốc tế chuẩn SGK: ASEAN, WTO, EU, NATO, UNCLOS 1982.',
  },
  {
    code: '05',
    rule: 'Sai chữ nào gạch đúng 1 nét ngang thanh mảnh',
    why: 'Cấm bút xóa và tuyệt đối không tô đen bôi bẩn — giữ mặt giấy sạch dù viết nhanh.',
  },
];

const CAUSAL_STEPS = [
  {
    step: '01',
    title: 'Bối cảnh',
    desc: 'Tình hình kinh tế, chính trị, xã hội trong nước & quốc tế tạo ra yêu cầu lịch sử.',
  },
  {
    step: '02',
    title: 'Quyết sách',
    desc: 'Chủ trương, đường lối, chiến lược hoặc cải cách được đề ra để giải quyết mâu thuẫn.',
  },
  {
    step: '03',
    title: 'Bước ngoặt',
    desc: 'Sự kiện then chốt, trận quyết chiến hoặc mốc thời gian làm xoay chuyển cục diện.',
  },
  {
    step: '04',
    title: 'Hệ quả',
    desc: 'Kết quả trực tiếp, ý nghĩa lịch sử, bài học kinh nghiệm và tác động lâu dài.',
  },
];

const UNIVERSAL_LINK_BULLETS = [
  {
    id: 'link-1',
    label: '1. Nhận thức & bản lĩnh pháp lý / không gian mạng',
    text: 'Trang bị tri thức lịch sử xác thực và cơ sở pháp lý quốc tế (như UNCLOS 1982), chủ động đấu tranh phản bác các luận điệu xuyên tạc, bảo vệ chủ quyền và lợi ích quốc gia trên không gian mạng.',
  },
  {
    id: 'link-2',
    label: '2. Học tập KH–CN, ngoại ngữ & đổi mới sáng tạo',
    text: 'Tích cực học tập, làm chủ khoa học – công nghệ số (AI, dữ liệu lớn), ngoại ngữ và rèn tư duy đổi mới sáng tạo để đóng góp trực tiếp vào công cuộc chuyển đổi số quốc gia (Nghị quyết 57-NQ/TW).',
  },
  {
    id: 'link-3',
    label: '3. Trách nhiệm cộng đồng, đại đoàn kết & bản sắc',
    text: 'Phát huy truyền thống đại đoàn kết dân tộc, sống có trách nhiệm với cộng đồng và chủ động bảo tồn, quảng bá bản sắc văn hóa Việt Nam ra thế giới theo phương châm "hòa nhập nhưng không hòa tan".',
  },
];

const SOURCE_DECODE_STEPS = [
  {
    step: 'Bước 1',
    title: 'Xác định bối cảnh tư liệu',
    detail: 'Nhận diện văn kiện/tác giả, mốc thời gian ra đời và hoàn cảnh lịch sử trực tiếp sản sinh ra đoạn trích.',
  },
  {
    step: 'Bước 2',
    title: 'Nhặt từ khóa dẫn chứng trong đoạn trích',
    detail: 'Trích nguyên văn 2–3 cụm từ đắt giá trong ngoặc kép từ đề bài để giải mã nghĩa đen và bản chất lịch sử.',
  },
  {
    step: 'Bước 3',
    title: 'Liên kết kiến thức nền & rút nhận xét',
    detail: 'Dùng sự kiện/kết quả trong SGK bổ sung phần đoạn trích chưa nói hết, sau đó chốt tầm vóc và giá trị tư liệu.',
  },
];

const DRAWER_TABS = [
  { id: 'quick', label: 'Lắp ghép & 3 Tầng' },
  { id: 'uiux', label: 'Chống dính chữ & UI/UX' },
  { id: 'roadmap', label: 'Lộ trình & Khuôn mẫu' },
];

function getPacingPhase(elapsedPct) {
  if (elapsedPct < 15) return { label: 'Lập dàn ý (15%)', tone: 'grade-12-pill' };
  if (elapsedPct < 90) return { label: 'Viết ý chính (75%)', tone: 'grade-11-pill' };
  return { label: 'Soát mốc năm (10%)', tone: 'crit-pill' };
}

export default function StrategyDrawer({
  open,
  onClose,
  uiuxChecklist = {},
  toggleChecklistItem,
}) {
  const [drawerTab, setDrawerTab] = useState('quick');
  const [presetSeconds, setPresetSeconds] = useState(30 * 60);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [running, setRunning] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSelectPreset = (sec) => {
    setRunning(false);
    setPresetSeconds(sec);
    setSecondsLeft(sec);
  };

  const handleCopy = async (id, content) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  if (!open) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const timerPercent = Math.round(((presetSeconds - secondsLeft) / presetSeconds) * 100);
  const activePhase = getPacingPhase(timerPercent);
  const checkedCount = strategyData.examPaperUIUX.rules.filter(
    (r) => uiuxChecklist[r.id],
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Sổ tay Chiến thuật & UI/UX Giấy thi"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <aside
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border)] bg-[var(--bg-page)]"
        style={{ boxShadow: 'var(--shadow-overlay)' }}
      >
        {/* Drawer Header */}
        <div className="archival-accent-top flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-[var(--accent-text)]" />
            <div>
              <h2 className="font-serif-editorial text-base font-bold text-[var(--text-primary)] sm:text-lg">
                Sổ tay Chiến thuật &amp; Lắp ghép bài thi
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                Tra cứu nhanh từ mọi trang • Chia pha bấm giờ 15%–75%–10% &amp; Chống dính chữ
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Đóng sổ tay"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Compact Sticky Split-Pacing Timer Bar + Sub-Tabs */}
        <div className="border-b border-[var(--border)] bg-[var(--bg-surface)]/95 px-5 py-3">
          <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[var(--accent-text)]" />
                <span className="font-mono-archival text-lg font-bold tabular-nums text-[var(--text-primary)]">
                  {mins}:{secs}
                </span>
                <span className={`${activePhase.tone} font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold`}>
                  {activePhase.label}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {TIMER_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handleSelectPreset(p.seconds)}
                    className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-semibold transition ${
                      presetSeconds === p.seconds
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="btn-accent inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px]"
                >
                  {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {running ? 'Dừng' : 'Chạy'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(presetSeconds);
                  }}
                  className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg-surface)] p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                  title="Đặt lại đồng hồ"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* 15% - 75% - 10% Visual Split Track */}
            <div className="space-y-1">
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${timerPercent}%` }}
                />
                <span className="pointer-events-none absolute top-0 bottom-0 left-[15%] w-0.5 bg-[var(--bg-surface)]" />
                <span className="pointer-events-none absolute top-0 bottom-0 left-[90%] w-0.5 bg-[var(--bg-surface)]" />
              </div>
              <div className="font-mono-archival flex justify-between text-[10px] text-[var(--text-muted)]">
                <span>Dàn ý 15% ({Math.round((presetSeconds * 0.15) / 60)}p)</span>
                <span>Viết ý chính 75% ({Math.round((presetSeconds * 0.75) / 60)}p)</span>
                <span>Soát mốc 10% ({Math.round((presetSeconds * 0.1) / 60)}p)</span>
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex gap-1.5">
            {DRAWER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setDrawerTab(t.id)}
                className={`flex-1 cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  drawerTab === t.id
                    ? 'bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {drawerTab === 'quick' && (
            <>
              {/* Quick Assembly Kit */}
              <section className="archival-card archival-brass-top p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Puzzle className="h-4 w-4 text-[var(--brass)]" />
                    <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                      Bộ khung lắp ghép nhanh (Liên hệ &amp; Khai thác tư liệu)
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'all-links',
                        UNIVERSAL_LINK_BULLETS.map((b) => `- ${b.label}: ${b.text}`).join('\n'),
                      )
                    }
                    className="brass-pill inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                  >
                    {copiedId === 'all-links' ? (
                      <>
                        <Check className="h-3 w-3" /> Đã chép cả 3 ý
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy 3 ý Liên hệ
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  3 gạch đầu dòng chuẩn lắp vào cuối câu hỏi Liên hệ trách nhiệm thế hệ trẻ (2024–2026):
                </p>

                <div className="mt-3 space-y-2.5">
                  {UNIVERSAL_LINK_BULLETS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-[var(--brass-border)] bg-[var(--brass-soft)]/55 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--brass-text)]">{item.label}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.text)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-2.5 w-2.5 text-[var(--match-text)]" /> Đã copy
                            </>
                          ) : (
                            <>
                              <Copy className="h-2.5 w-2.5" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">{item.text}</p>
                    </div>
                  ))}
                </div>

                {/* 3 Steps for Historical Source Excerpt */}
                <div className="mt-4 border-t border-[var(--border)] pt-4">
                  <div className="text-xs font-bold tracking-wide text-[var(--accent-text)] uppercase">
                    3 bước bóc tách câu Khai thác tư liệu
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {SOURCE_DECODE_STEPS.map((st, idx) => (
                      <div
                        key={st.step}
                        className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-3"
                      >
                        <span className="accent-pill font-mono-archival shrink-0 rounded px-2 py-0.5 text-[11px] font-bold">
                          {st.step}
                        </span>
                        <div className="text-xs leading-relaxed">
                          <strong className="text-[var(--text-primary)]">{st.title}</strong>
                          {idx < SOURCE_DECODE_STEPS.length - 1 && (
                            <ArrowRight className="mx-1 inline h-3 w-3 text-[var(--accent-text)]" />
                          )}
                          <p className="mt-0.5 text-[var(--text-secondary)]">{st.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 3-Layer Argument Formula */}
              <section className="archival-card p-5">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[var(--accent-text)]" />
                  <h3 className="font-serif-editorial text-base font-bold">
                    {strategyData.argumentFormula.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {strategyData.argumentFormula.intro}
                </p>
                <div className="mt-3 space-y-2.5">
                  {strategyData.argumentFormula.layers.map((layer, idx) => (
                    <div
                      key={layer.title}
                      className="rounded-lg border border-[var(--match-border)] bg-[var(--match-bg)]/55 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="match-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold">
                          Tầng {idx + 1}
                        </span>
                        <h4 className="text-xs font-bold text-[var(--text-primary)]">{layer.title}</h4>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4-Step Causal Axis */}
              <section className="archival-card p-5">
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-[var(--accent-text)]" />
                  <h3 className="font-serif-editorial text-base font-bold">
                    Trục nhân quả 4 bước (Xương sống tư duy sử học)
                  </h3>
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {CAUSAL_STEPS.map((item) => (
                    <div key={item.step} className="archival-subtle rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-archival rounded bg-[var(--accent)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--accent-on)]">
                          {item.step}
                        </span>
                        <span className="font-serif-editorial text-xs font-bold">{item.title}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {drawerTab === 'uiux' && (
            <>
              {/* Dedicated Anti-Messy-Handwriting Tactical Card */}
              <section className="daily-queue-panel p-5">
                <div className="flex items-center gap-2">
                  <PenTool className="daily-queue-accent h-4 w-4" />
                  <h3 className="daily-queue-accent font-serif-editorial text-base font-bold">
                    5 nguyên tắc viết nhanh cho người chữ xấu (Anti-Messy-Handwriting)
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Giám khảo không chấm chữ đẹp — giám khảo chấm tốc độ nhận diện ý. Chỉ cần giữ đúng 5 quy tắc sau khi viết tốc độ cao:
                </p>
                <div className="mt-3 space-y-2">
                  {ANTI_MESSY_WRITING_TACTICS.map((item) => (
                    <div
                      key={item.code}
                      className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3"
                    >
                      <span className="grade-12-pill font-mono-archival shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold">
                        {item.code}
                      </span>
                      <div className="text-xs leading-relaxed">
                        <strong className="text-[var(--text-primary)]">{item.rule}</strong>
                        <p className="mt-0.5 text-[var(--text-secondary)]">{item.why}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="archival-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PenTool className="h-4 w-4 text-[var(--accent-text)]" />
                    <h3 className="font-serif-editorial text-base font-bold">
                      {strategyData.examPaperUIUX.title}
                    </h3>
                  </div>
                  <span className="brass-pill font-mono-archival rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                    Đã áp dụng: {checkedCount}/{strategyData.examPaperUIUX.rules.length}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  {strategyData.examPaperUIUX.intro}
                </p>

                <div className="mt-3.5 space-y-2.5">
                  {strategyData.examPaperUIUX.rules.map((rule) => {
                    const checked = Boolean(uiuxChecklist[rule.id]);
                    return (
                      <button
                        key={rule.id}
                        type="button"
                        onClick={() => toggleChecklistItem?.(rule.id)}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-lg border p-3.5 text-left transition ${
                          checked
                            ? 'border-[var(--match-border)] bg-[var(--match-bg)]/55'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)]/50 hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--match-text)]" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                        )}
                        <div>
                          <div className="text-xs font-bold text-[var(--text-primary)]">
                            {rule.title}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {rule.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="archival-card border-[var(--crit-border)] p-5">
                <div className="flex items-center gap-2 text-[var(--crit-text)]">
                  <AlertTriangle className="h-4 w-4" />
                  <h3 className="font-serif-editorial text-base font-bold">
                    7 lỗi trình bày mất điểm oan cần tránh
                  </h3>
                </div>
                <ol className="mt-3 space-y-2">
                  {strategyData.examPaperUIUX.mistakesToAvoid.map((mistake, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg border border-[var(--crit-border)] bg-[var(--crit-bg)]/55 p-2.5 text-xs leading-relaxed"
                    >
                      <span className="crit-pill font-mono-archival mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold">
                        {i + 1}
                      </span>
                      <span className="text-[var(--text-primary)]">{mistake}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          )}

          {drawerTab === 'roadmap' && (
            <>
              <section className="archival-card p-5">
                <h3 className="font-serif-editorial text-base font-bold">
                  {strategyData.roadmap.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {strategyData.roadmap.intro}
                </p>
                <div className="mt-3 space-y-3">
                  {strategyData.roadmap.stages.map((st) => (
                    <div
                      key={st.stage}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-3.5 text-xs leading-relaxed"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="text-sm text-[var(--accent-text)]">{st.stage}</strong>
                        <span className="brass-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-semibold">
                          {st.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[var(--text-primary)]">
                        <strong>Mục tiêu:</strong> {st.coreGoal}
                      </p>
                      <p className="mt-1 text-[var(--text-secondary)]">
                        <strong>Trọng tâm:</strong> {st.focus}
                      </p>
                      <p className="mt-1 font-medium text-[var(--match-text)]">
                        <strong>Đầu ra:</strong> {st.output}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {strategyData.outlineTemplates && (
                <section className="archival-card p-5">
                  <div className="flex items-center gap-2">
                    <BookOpenCheck className="h-4 w-4 text-[var(--accent-text)]" />
                    <h3 className="font-serif-editorial text-base font-bold">
                      {strategyData.outlineTemplates.title}
                    </h3>
                  </div>
                  <div className="mt-3 space-y-3">
                    {strategyData.outlineTemplates.templates.map((tpl) => (
                      <div
                        key={tpl.id}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-3.5 text-xs leading-relaxed"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="accent-pill font-mono-archival rounded px-2 py-0.5 text-[10px] font-bold">
                            {tpl.badge}
                          </span>
                        </div>
                        <h4 className="font-serif-editorial mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                          {tpl.name}
                        </h4>
                        <p className="mt-1 text-[var(--text-secondary)]">
                          <strong className="text-[var(--brass-text)]">Nguyên tắc: </strong>
                          {tpl.corePrinciple}
                        </p>
                        <p className="mt-1 text-[var(--text-primary)]">
                          <strong className="text-[var(--accent-text)]">Mở bài: </strong>
                          {tpl.opening}
                        </p>
                        <ul className="mt-1 space-y-1 text-[var(--text-secondary)]">
                          {tpl.body.map((b, i) => (
                            <li key={i}>• {b}</li>
                          ))}
                        </ul>
                        <p className="mt-1 text-[var(--text-primary)]">
                          <strong className="text-[var(--match-text)]">Kết bài: </strong>
                          {tpl.closing}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
