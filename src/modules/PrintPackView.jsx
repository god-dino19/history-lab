import { useMemo, useState } from 'react';
import { ArrowLeft, CheckSquare, Printer, Square } from 'lucide-react';
import microLessons from '../data/microLessons.json';
import comparisonsData from '../data/comparisons.json';
import timelineData from '../data/timeline.json';
import ClozeText from '../components/ClozeText';

const SCOPE_LABELS = {
  '11': 'Lớp 11 (Trọng tâm HSG)',
  '12': 'Lớp 12',
  '10': 'Lớp 10 & Nâng cao',
  ALL: 'Toàn bộ 19 bài (Lớp 10–11–12)',
};

export default function PrintPackView({
  examScope = '11',
  setExamScope,
  initialFocus = 'all', // 'all' | 'cheatsheet' | 'comparisons' | 'errors'
  unifiedErrors = [],
  onClose,
}) {
  const [includeCheatSheets, setIncludeCheatSheets] = useState(
    initialFocus === 'all' || initialFocus === 'cheatsheet',
  );
  const [includeComparisons, setIncludeComparisons] = useState(
    initialFocus === 'all' || initialFocus === 'comparisons',
  );
  const [includeErrorsAndDates, setIncludeErrorsAndDates] = useState(
    initialFocus === 'all' || initialFocus === 'errors',
  );

  const scopedLessons = useMemo(() => {
    return [...microLessons]
      .filter((l) => (examScope === 'ALL' ? true : l.grade === examScope))
      .sort((a, b) => a.order - b.order);
  }, [examScope]);

  const scopedComparisons = useMemo(() => {
    return comparisonsData.filter((c) => {
      if (examScope === 'ALL') return true;
      if (c.grade === examScope) return true;
      if (c.grade === 'MIX' && (examScope === '11' || examScope === '12')) return true;
      return false;
    });
  }, [examScope]);

  const coreMilestones = useMemo(() => {
    return timelineData.filter(
      (t) =>
        (examScope === 'ALL' || t.grade === examScope) &&
        (t.level === 'CAP_TRUONG' || t.level === 'CAP_CUM'),
    );
  }, [examScope]);

  const scopeLabel = SCOPE_LABELS[examScope] || SCOPE_LABELS.ALL;

  return (
    <div className="space-y-6">
      {/* Control Bar (Hidden when printing) */}
      <section className="no-print archival-card archival-accent-top space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Quay lại
            </button>
            <div>
              <h2 className="font-serif-editorial text-base font-bold text-[var(--text-primary)] sm:text-lg">
                Gói In A4 Đêm Trước Ngày Thi (Đen trắng tiết kiệm mực)
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                Tự động ép nền trắng – chữ đen sắc nét (kể cả khi đang bật Chế độ Đêm), ẩn toàn bộ thanh điều hướng.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs"
          >
            <Printer className="h-4 w-4" />
            <span>In / Lưu PDF khổ A4</span>
          </button>
        </div>

        {/* Section & Scope Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <div className="flex flex-wrap gap-2">
            {[
              {
                label: `(a) Tờ phao Bài học (${scopedLessons.length})`,
                active: includeCheatSheets,
                toggle: () => setIncludeCheatSheets((v) => !v),
              },
              {
                label: `(b) Ma trận So sánh (${scopedComparisons.length})`,
                active: includeComparisons,
                toggle: () => setIncludeComparisons((v) => !v),
              },
              {
                label: `(c) Sổ tay lỗi (${unifiedErrors.length}) & Mốc năm (${coreMilestones.length})`,
                active: includeErrorsAndDates,
                toggle: () => setIncludeErrorsAndDates((v) => !v),
              },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={opt.toggle}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  opt.active
                    ? 'match-pill'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {opt.active ? <CheckSquare className="h-3.5 w-3.5" /> : <Square className="h-3.5 w-3.5" />}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          {setExamScope && (
            <select
              value={examScope}
              onChange={(e) => setExamScope(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <option value="11">Phạm vi: Lớp 11 (Trọng tâm)</option>
              <option value="12">Phạm vi: Lớp 12</option>
              <option value="10">Phạm vi: Lớp 10 &amp; Nâng cao</option>
              <option value="ALL">Phạm vi: Tất cả 19 bài</option>
            </select>
          )}
        </div>
      </section>

      {/* Printable Document Header */}
      <div className="border-b-2 border-[var(--border-strong)] pb-3 text-center">
        <h1 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
          GÓI ÔN TẬP A4 — HSG LỊCH SỬ THPT (CT GDPT 2018)
        </h1>
        <p className="font-mono-archival mt-1 text-xs text-[var(--text-secondary)]">
          Phạm vi: {scopeLabel} • Mục tiêu kỳ thi: 06/01/2027 • History Lab
        </p>
      </div>

      {/* SECTION A: Lesson Cheat-Sheets */}
      {includeCheatSheets && (
        <section className="space-y-4">
          <h2 className="font-serif-editorial border-b border-[var(--border)] pb-1.5 text-lg font-bold text-[var(--text-primary)]">
            PHẦN A — TỜ PHAO CỐT LÕI ({scopedLessons.length} BÀI)
          </h2>
          {scopedLessons.map((lesson) => (
            <article key={lesson.id} className="print-lesson-card archival-card space-y-2 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-1.5">
                <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-primary)] sm:text-base">
                  <span className="font-mono-archival mr-1.5 text-[var(--accent-text)]">[{lesson.code}]</span>
                  {lesson.title}
                </h3>
                <span className="font-mono-archival text-[11px] text-[var(--text-muted)]">Lớp {lesson.grade}</span>
              </div>

              {lesson.memoryFormula && (
                <div className="rounded border border-[var(--brass-border)] bg-[var(--brass-soft)]/35 px-2.5 py-1 font-mono-archival text-xs font-semibold text-[var(--text-primary)]">
                  Công thức: {lesson.memoryFormula}
                </div>
              )}

              {lesson.cheatSheet?.corePoints?.length > 0 && (
                <ul className="space-y-1 text-xs leading-relaxed text-[var(--text-primary)]">
                  {lesson.cheatSheet.corePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="font-mono-archival font-bold">{idx + 1}.</span>
                      <ClozeText text={pt} mode="highlight" tokenPrefix={`print-pack-${lesson.id}-${idx}`} />
                    </li>
                  ))}
                </ul>
              )}

              {lesson.step4BaremTraps?.keywords?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 pt-0.5 text-[11px]">
                  <strong>Từ khóa Barem:</strong>
                  {lesson.step4BaremTraps.keywords.map((kw, i) => (
                    <span key={i} className="brass-pill rounded px-1.5 py-0.5 font-semibold">
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {lesson.step4BaremTraps?.traps?.length > 0 && (
                <div className="border-t border-[var(--border)] pt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  <strong>Né bẫy: </strong>
                  {lesson.step4BaremTraps.traps.map((t, i) => (
                    <span key={i} className="mr-2">
                      ({i + 1}) {typeof t === 'string' ? t : `${t.mistake} → ${t.correction}`}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {/* SECTION B: Comparison Matrices */}
      {includeComparisons && (
        <section className={`space-y-4 ${includeCheatSheets ? 'print-page-break' : ''}`}>
          <h2 className="font-serif-editorial border-b border-[var(--border)] pb-1.5 text-lg font-bold text-[var(--text-primary)]">
            PHẦN B — MA TRẬN SO SÁNH ĐA CHIỀU ({scopedComparisons.length} CẶP)
          </h2>
          {scopedComparisons.map((comp) => (
            <article key={comp.id} className="print-section-card archival-card space-y-2.5 p-4">
              <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-primary)] sm:text-base">
                {comp.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Điểm giống: </strong>
                {comp.similarities}
              </p>
              <div className="overflow-x-auto rounded border border-[var(--border)]">
                <table className="archival-table text-xs">
                  <thead>
                    <tr>
                      <th className="w-1/5">Tiêu chí</th>
                      <th className="w-2/5">{comp.headerA}</th>
                      <th className="w-2/5">{comp.headerB}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comp.rows.map((r, i) => (
                      <tr key={i}>
                        <td className="font-semibold">{r.criterion}</td>
                        <td>{r.sideA}</td>
                        <td>{r.sideB}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">3 nguyên nhân khác biệt: </strong>
                {comp.threeCauses.map((c, idx) => `(${idx + 1}) ${c}`).join(' · ')}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* SECTION C: Error Notebook & Core Timeline Milestones */}
      {includeErrorsAndDates && (
        <section
          className={`space-y-4 ${includeCheatSheets || includeComparisons ? 'print-page-break' : ''}`}
        >
          <h2 className="font-serif-editorial border-b border-[var(--border)] pb-1.5 text-lg font-bold text-[var(--text-primary)]">
            PHẦN C — SỔ TAY LỖI HAY NHẦM &amp; MỐC NĂM CỐT LÕI
          </h2>

          {/* Active Errors */}
          <div className="print-section-card archival-card space-y-2.5 p-4">
            <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
              1. Điểm yếu cá nhân đang cần chốt ({unifiedErrors.length} mục)
            </h3>
            {unifiedErrors.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Hiện chưa có lỗi tồn đọng trong Sổ tay lỗi.
              </p>
            ) : (
              <ul className="space-y-1.5 text-xs leading-relaxed">
                {unifiedErrors.map((err, i) => (
                  <li key={err.id} className="border-b border-[var(--border)]/60 pb-1.5 last:border-b-0">
                    <strong className="font-mono-archival mr-1.5">#{i + 1}</strong>
                    <strong>{err.title}</strong> (sai {err.missCount} lần) —{' '}
                    <span>{err.expectedAnswer || err.context}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Core Timeline Table */}
          <div className="print-section-card archival-card space-y-2.5 p-4">
            <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
              2. Bảng Mốc năm Cốt lõi ({coreMilestones.length} mốc)
            </h3>
            <div className="overflow-x-auto rounded border border-[var(--border)]">
              <table className="archival-table text-xs">
                <thead>
                  <tr>
                    <th className="w-1/5">Mốc năm</th>
                    <th className="w-1/3">Sự kiện</th>
                    <th>Hệ quả &amp; Từ khóa nhớ nhanh</th>
                  </tr>
                </thead>
                <tbody>
                  {coreMilestones.map((tl) => (
                    <tr key={tl.id}>
                      <td className="font-mono-archival font-bold">{tl.year}</td>
                      <td className="font-semibold">{tl.title}</td>
                      <td>{tl.causalChain?.impact || tl.memoryCue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
