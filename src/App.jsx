import { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Calendar,
  Columns3,
  Download,
  FileCheck2,
  Moon,
  ScrollText,
  Sun,
  Upload,
} from 'lucide-react';
import { EXAM_LEVELS, useHistoryLab } from './hooks/useHistoryLab';
import StrategyModule from './modules/StrategyModule';
import MicroLessonsModule from './modules/MicroLessonsModule';
import TimelineModule from './modules/TimelineModule';
import ComparisonModule from './modules/ComparisonModule';
import GlossaryModule from './modules/GlossaryModule';
import ExamWorkbenchModule from './modules/ExamWorkbenchModule';
import microLessons from './data/microLessons.json';

const NAV_MODULES = [
  { id: 'lessons', label: 'Bài học nhỏ', short: 'Bài học', icon: BookOpen },
  { id: 'strategy', label: 'Chiến thuật & Giấy thi', short: 'Chiến thuật', icon: ScrollText },
  { id: 'timeline', label: 'Niên biểu', short: 'Niên biểu', icon: Calendar },
  { id: 'compare', label: 'Ma trận So sánh', short: 'So sánh', icon: Columns3 },
  { id: 'glossary', label: 'Từ điển 3D', short: 'Thuật ngữ', icon: BookMarked },
  { id: 'exam', label: 'Luyện đề & Barem', short: 'Luyện đề', icon: FileCheck2 },
];

export default function App() {
  const lab = useHistoryLab();
  const [activeTab, setActiveTab] = useState('lessons');

  const activeLevelObj = EXAM_LEVELS.find((l) => l.id === lab.level) || EXAM_LEVELS[0];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Archival Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-ink)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Top Brand + Level Switcher + Theme Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            {/* Brand Seal */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-crimson)] font-serif-editorial text-lg font-bold text-[#FAF7F2] shadow-sm">
                H
              </div>
              <div>
                <h1 className="font-serif-editorial text-base font-bold leading-tight tracking-tight sm:text-lg">
                  History Lab
                </h1>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Nghiên cứu &amp; Ôn thi HSG Lịch sử THPT • GDPT 2018
                </p>
              </div>
            </div>

            {/* Global Level Switcher (3 nấc) */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="flex items-center rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-1"
                role="group"
                aria-label="Chọn cấp độ thi HSG"
              >
                {EXAM_LEVELS.map((lv) => {
                  const selected = lab.level === lv.id;
                  return (
                    <button
                      key={lv.id}
                      type="button"
                      onClick={() => lab.setLevel(lv.id)}
                      title={lv.description}
                      className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 ${
                        selected
                          ? 'bg-[var(--accent-crimson)] text-white shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{lv.label}</span>
                      <span
                        className={`ml-1 hidden text-[10px] md:inline ${
                          selected ? 'text-white/85' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        ({lv.shortLabel})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dark Archival Toggle */}
              <button
                type="button"
                onClick={lab.toggleDarkMode}
                title={lab.darkMode ? 'Chuyển sang nền giấy sáng' : 'Chuyển sang Chế độ Đọc đêm'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
              >
                {lab.darkMode ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                    <span className="hidden sm:inline">Giấy sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                    <span className="hidden sm:inline">Đọc đêm</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Module Navigation Bar */}
          <nav className="-mb-px flex gap-1 overflow-x-auto pb-0" aria-label="6 Phân hệ History Lab">
            {NAV_MODULES.map((mod) => {
              const Icon = mod.icon;
              const active = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(mod.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'border-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{mod.label}</span>
                  <span className="md:hidden">{mod.short}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Subtle Active Level Context Strip */}
      <div className="border-b border-[var(--border-ink)] bg-[var(--bg-subtle)]/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-2">
            <span className="barem-pill font-mono-archival rounded px-2 py-0.5 text-[11px] font-bold">
              {activeLevelObj.label}
            </span>
            <span className="text-[var(--text-secondary)]">{activeLevelObj.description}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-24 h-1.5 rounded-full bg-[var(--border-ink)] overflow-hidden hidden sm:block">
              <div
                className="h-full rounded-full bg-[var(--accent-crimson)] transition-all duration-300"
                style={{ width: `${Math.round((lab.completedLessons.length / microLessons.length) * 100)}%` }}
              />
            </div>
            <div className="font-mono-archival tabular-nums text-[11px] text-[var(--text-muted)]">
              Hoàn thành: <strong className="text-[var(--text-primary)]">{lab.completedLessons.length}</strong>/{microLessons.length} bài nhỏ
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        {activeTab === 'strategy' && (
          <StrategyModule
            uiuxChecklist={lab.uiuxChecklist}
            toggleChecklistItem={lab.toggleChecklistItem}
          />
        )}
        {activeTab === 'lessons' && (
          <MicroLessonsModule
            level={lab.level}
            setLevel={lab.setLevel}
            completedLessons={lab.completedLessons}
            toggleLessonComplete={lab.toggleLessonComplete}
          />
        )}
        {activeTab === 'timeline' && <TimelineModule level={lab.level} />}
        {activeTab === 'compare' && <ComparisonModule />}
        {activeTab === 'glossary' && (
          <GlossaryModule
            glossaryStatus={lab.glossaryStatus}
            setTermStatus={lab.setTermStatus}
          />
        )}
        {activeTab === 'exam' && (
          <ExamWorkbenchModule
            level={lab.level}
            examDrafts={lab.examDrafts}
            updateExamDraft={lab.updateExamDraft}
          />
        )}
      </main>

      {/* Archival Footer */}
      <footer className="mt-10 border-t border-[var(--border-ink)] bg-[var(--bg-surface)] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:px-6">
          <div className="font-serif-editorial">
            <strong className="text-[var(--text-primary)]">History Lab</strong> — Hệ thống Nghiên
            cứu &amp; Ôn thi HSG Lịch sử THPT (GDPT 2018, 2024–2026)
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-archival hidden md:inline">
              19 Bài học nhỏ • 47 Mốc niên biểu • 8 Ma trận • 30 Thuật ngữ • 18 Đề chuẩn Barem
            </span>
            <button
              type="button"
              onClick={lab.exportData}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
              Sao lưu JSON
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]">
              <Upload className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              Khôi phục
              <input
                type="file"
                accept=".json,application/json"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  file.text().then((txt) => {
                    try {
                      lab.importData(txt);
                    } catch {
                      // ignore invalid JSON
                    }
                  });
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </div>
      </footer>
    </div>
  );
}
