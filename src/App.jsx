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

const NAV_MODULES = [
  { id: 'lessons', label: 'Bài học nhỏ', short: 'Bài học', icon: BookOpen },
  { id: 'strategy', label: 'Chiến thuật', short: 'Chiến thuật', icon: ScrollText },
  { id: 'timeline', label: 'Niên biểu', short: 'Niên biểu', icon: Calendar },
  { id: 'compare', label: 'So sánh', short: 'So sánh', icon: Columns3 },
  { id: 'glossary', label: 'Thuật ngữ 3D', short: 'Thuật ngữ', icon: BookMarked },
  { id: 'exam', label: 'Luyện đề & Barem', short: 'Luyện đề', icon: FileCheck2 },
];

export default function App() {
  const lab = useHistoryLab();
  const [activeTab, setActiveTab] = useState('lessons');

  const activeLevelObj = EXAM_LEVELS.find((l) => l.id === lab.level) || EXAM_LEVELS[0];

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Streamlined Archival Editorial Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-ink)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-15 flex-wrap items-center justify-between gap-2 py-2 lg:flex-nowrap lg:py-0">
            {/* Left: Crimson Square Seal + Title + GDPT 2018 Badge */}
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-crimson)] font-serif-editorial text-base font-bold text-[#FAF7F2] shadow-xs select-none">
                H
              </div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-serif-editorial text-base font-semibold tracking-tight whitespace-nowrap sm:text-lg">
                  History Lab
                </h1>
                <span className="font-mono-archival hidden rounded border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] 2xl:inline-block">
                  GDPT 2018
                </span>
              </div>
            </div>

            {/* Center: 6-Module Navigation (Desktop inline) */}
            <nav
              className="hidden h-15 items-center gap-0.5 xl:flex"
              aria-label="6 Phân hệ History Lab"
            >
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
                    className={`inline-flex h-full shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-2 text-xs font-semibold whitespace-nowrap transition ${
                      active
                        ? 'border-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right: 3-Tier Level Switcher + Theme Toggle */}
            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              <div
                className="flex items-center rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-0.5"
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
                      title={`${lv.label} (${lv.shortLabel}) — ${lv.description}`}
                      className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition ${
                        selected
                          ? 'bg-[var(--accent-crimson)] text-white shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {lv.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={lab.toggleDarkMode}
                title={`${lab.darkMode ? 'Chuyển sang nền giấy sáng' : 'Chuyển sang Chế độ Đọc đêm'} • Đang chọn: ${activeLevelObj.label}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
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

          {/* Mobile / Tablet / Compact-Desktop Module Navigation */}
          <nav
            className="-mb-px flex gap-1 overflow-x-auto border-t border-[var(--border-ink)]/60 xl:hidden"
            aria-label="6 Phân hệ History Lab"
          >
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
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold whitespace-nowrap transition sm:text-sm ${
                    active
                      ? 'border-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden md:inline">{mod.label}</span>
                  <span className="md:hidden">{mod.short}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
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
      <footer className="mt-12 border-t border-[var(--border-ink)] bg-[var(--bg-surface)] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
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
