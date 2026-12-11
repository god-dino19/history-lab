import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  ScrollText,
} from 'lucide-react';
import strategyData from '../data/strategy.json';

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

const TIMER_PRESETS = [
  { label: '25 phút', seconds: 25 * 60 },
  { label: '30 phút', seconds: 30 * 60 },
  { label: '15 phút (Dàn ý)', seconds: 15 * 60 },
];

export default function StrategyModule({ uiuxChecklist, toggleChecklistItem }) {
  const [presetSeconds, setPresetSeconds] = useState(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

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

  const handleSelectPreset = (sec) => {
    setRunning(false);
    setPresetSeconds(sec);
    setSecondsLeft(sec);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const timerPercent = Math.round(((presetSeconds - secondsLeft) / presetSeconds) * 100);

  const checkedCount = strategyData.examPaperUIUX.rules.filter(
    (r) => uiuxChecklist[r.id],
  ).length;

  return (
    <div className="space-y-8">
      {/* Editorial Header Banner */}
      <section className="flex flex-col justify-between gap-6 border-b border-[var(--border-ink)] pb-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono-archival inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-crimson)] uppercase">
            <ScrollText className="h-3.5 w-3.5" />
            Phân hệ 1 • Chiến thuật &amp; UI/UX Giấy thi
          </p>
          <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Tư duy hệ thống &amp; Chuẩn hóa bài làm tự luận GDPT 2018
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {strategyData.intro}
          </p>
        </div>

        {/* Writing Practice Timer */}
        <div className="archival-card w-full shrink-0 p-4 sm:w-80">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                <Clock className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                Đồng hồ luyện viết / câu
              </span>
              <span
                className={`font-mono-archival text-xs font-semibold ${
                  secondsLeft === 0
                    ? 'text-[var(--accent-crimson)]'
                    : secondsLeft <= 300
                      ? 'text-[var(--accent-bronze)]'
                      : 'text-[var(--text-muted)]'
                }`}
              >
                {secondsLeft === 0 ? 'Hết giờ!' : running ? 'Đang chạy' : 'Sẵn sàng'}
              </span>
            </div>

            <div className="font-mono-archival mt-2 text-center text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              {mins}:{secs}
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-ink)]">
              <div
                className="h-full bg-[var(--accent-crimson)] transition-all duration-300"
                style={{ width: `${timerPercent}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {TIMER_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => handleSelectPreset(p.seconds)}
                  className={`flex-1 cursor-pointer rounded-lg border px-2 py-1 text-xs font-medium transition ${
                    presetSeconds === p.seconds
                      ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-crimson)] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Tạm dừng' : 'Bắt đầu viết'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(presetSeconds);
                }}
                className="flex cursor-pointer items-center justify-center rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)]"
                title="Đặt lại đồng hồ"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
        </div>
      </section>

      {/* 4-Step Causal Axis & 3-Layer Argument Formula */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="archival-card p-6">
          <div className="flex items-center gap-2">
            <ArrowRight className="h-4 w-4 text-[var(--accent-crimson)]" />
            <h3 className="font-serif-editorial text-lg font-bold">
              Trục nhân quả 4 bước (Xương sống tư duy sử học)
            </h3>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Mọi sự kiện, chiến dịch hay cuộc cải cách đều được nén gọn theo chuỗi nhân quả liên hoàn:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {CAUSAL_STEPS.map((item) => (
              <div
                key={item.step}
                className="archival-subtle rounded-xl p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono-archival rounded bg-[var(--accent-crimson)] px-1.5 py-0.5 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <span className="font-serif-editorial text-sm font-bold">{item.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="archival-card p-6">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[var(--accent-crimson)]" />
            <h3 className="font-serif-editorial text-lg font-bold">
              {strategyData.argumentFormula.title}
            </h3>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {strategyData.argumentFormula.intro}
          </p>
          <div className="mt-4 space-y-3">
            {strategyData.argumentFormula.layers.map((layer, idx) => (
              <div
                key={layer.title}
                className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-xs font-bold">
                    Tầng {idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">{layer.title}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 12-Week Roadmap Table */}
      <section className="archival-card overflow-hidden p-6">
        <h3 className="font-serif-editorial text-xl font-bold">{strategyData.roadmap.title}</h3>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{strategyData.roadmap.intro}</p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--border-strong)] bg-[var(--bg-subtle)]">
                <th className="p-3 font-serif-editorial font-bold">Chặng / Giai đoạn</th>
                <th className="p-3 font-serif-editorial font-bold">Thời lượng</th>
                <th className="p-3 font-serif-editorial font-bold">Mục tiêu cốt lõi</th>
                <th className="p-3 font-serif-editorial font-bold">Trọng tâm &amp; Kỷ luật 45–60p/ngày</th>
                <th className="p-3 font-serif-editorial font-bold">Sản phẩm đầu ra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-ink)]">
              {strategyData.roadmap.stages.map((row) => (
                <tr key={row.stage} className="align-top transition hover:bg-[var(--bg-subtle)]/60">
                  <td className="p-3 font-semibold text-[var(--accent-crimson)]">{row.stage}</td>
                  <td className="font-mono-archival p-3 text-xs whitespace-nowrap text-[var(--text-secondary)]">
                    {row.duration}
                  </td>
                  <td className="p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    {row.coreGoal}
                  </td>
                  <td className="p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {row.focus}
                  </td>
                  <td className="p-3 text-xs font-medium text-[var(--text-primary)]">
                    {row.output}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4 Outline Templates */}
      {strategyData.outlineTemplates && (
        <section className="archival-card p-6">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-[var(--accent-crimson)]" />
            <h3 className="font-serif-editorial text-xl font-bold">
              {strategyData.outlineTemplates.title}
            </h3>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {strategyData.outlineTemplates.intro}
          </p>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {strategyData.outlineTemplates.templates.map((tpl) => (
              <article
                key={tpl.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)]/55 p-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="crimson-pill font-mono-archival rounded px-2.5 py-0.5 text-xs font-bold">
                      {tpl.badge}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--text-muted)]">
                      Chuẩn Mở – Thân – Kết
                    </span>
                  </div>

                  <h4 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                    {tpl.name}
                  </h4>

                  <div className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--accent-crimson)]">Dấu hiệu nhận diện:</strong>{' '}
                    {tpl.trigger}
                  </div>

                  <div className="rounded-lg border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/45 px-3 py-2 text-xs text-[var(--text-primary)]">
                    <strong className="text-[var(--accent-bronze)]">Nguyên tắc xương sống:</strong>{' '}
                    {tpl.corePrinciple}
                  </div>

                  <div className="space-y-2 pt-1 text-xs leading-relaxed">
                    <div className="rounded-lg bg-[var(--bg-surface)] p-3 border border-[var(--border-ink)]">
                      <span className="font-bold text-[var(--accent-crimson)]">Mở bài: </span>
                      <span className="text-[var(--text-primary)]">{tpl.opening}</span>
                    </div>

                    <div className="rounded-lg bg-[var(--bg-surface)] p-3 border border-[var(--border-ink)]">
                      <div className="font-bold text-[var(--accent-crimson)]">Thân bài:</div>
                      <ul className="mt-1.5 space-y-1.5 text-[var(--text-primary)]">
                        {tpl.body.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono-archival mt-0.5 text-[11px] font-bold text-[var(--accent-bronze)]">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg bg-[var(--bg-surface)] p-3 border border-[var(--border-ink)]">
                      <span className="font-bold text-[var(--accent-crimson)]">Kết bài: </span>
                      <span className="text-[var(--text-primary)]">{tpl.closing}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Exam Paper UI/UX Checklist + 7 Mistakes */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="archival-card p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PenTool className="h-4 w-4 text-[var(--accent-crimson)]" />
              <h3 className="font-serif-editorial text-xl font-bold">
                {strategyData.examPaperUIUX.title}
              </h3>
            </div>
            <span className="barem-pill font-mono-archival rounded-full px-3 py-1 text-xs font-semibold">
              Đã áp dụng: {checkedCount}/{strategyData.examPaperUIUX.rules.length}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {strategyData.examPaperUIUX.intro}
          </p>

          <div className="mt-4 space-y-3">
            {strategyData.examPaperUIUX.rules.map((rule) => {
              const checked = Boolean(uiuxChecklist[rule.id]);
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => toggleChecklistItem(rule.id)}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition ${
                    checked
                      ? 'border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald-bg)]/40'
                      : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-emerald)]" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
                  )}
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{rule.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {rule.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="archival-card border-[var(--accent-crimson-border)] p-6">
          <div className="flex items-center gap-2 text-[var(--accent-crimson)]">
            <AlertTriangle className="h-5 w-5" />
            <h3 className="font-serif-editorial text-lg font-bold">
              7 lỗi trình bày mất điểm oan
            </h3>
          </div>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            Kiểm tra nhanh trước khi nộp bài thi để không mất điểm trình bày hay bị nghi đánh dấu bài.
          </p>
          <ol className="mt-4 space-y-3">
            {strategyData.examPaperUIUX.mistakesToAvoid.map((mistake, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 p-3 text-xs leading-relaxed"
              >
                <span className="font-mono-archival mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-crimson)] text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-[var(--text-primary)]">{mistake}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
