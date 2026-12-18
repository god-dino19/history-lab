import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  FileCheck2,
  Moon,
  ScrollText,
  Search,
  Sun,
  Upload,
  Zap,
} from 'lucide-react';
import { EXAM_LEVELS, useHistoryLab } from './hooks/useHistoryLab';
import MicroLessonsModule from './modules/MicroLessonsModule';
import ExamWorkbenchModule from './modules/ExamWorkbenchModule';
import ActiveRecallArena from './modules/ActiveRecallArena';
import StrategyDrawer from './components/StrategyDrawer';
import GlobalSearchModal from './components/GlobalSearchModal';

const SPACES = [
  { id: 'lessons', label: 'Học theo bài', short: 'Học bài', icon: BookOpen },
  { id: 'exam', label: 'Luyện đề & Barem', short: 'Luyện đề', icon: FileCheck2 },
  { id: 'arena', label: 'Trạm Ôn nhanh', short: 'Ôn nhanh', icon: Zap },
];

export default function App() {
  const lab = useHistoryLab();
  const [activeSpace, setActiveSpace] = useState('lessons');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Deep-linking states across spaces
  const [lessonNav, setLessonNav] = useState({ id: null, nonce: 0 });
  const [examNav, setExamNav] = useState({ id: null, nonce: 0 });
  const [arenaNav, setArenaNav] = useState({ tab: 'glossary', nonce: 0 });

  const activeLevelObj = EXAM_LEVELS.find((l) => l.id === lab.level) || EXAM_LEVELS[0];

  // Count items needing review ('shaky' lessons + 'review' glossary terms)
  const reviewBadgeCount = useMemo(() => {
    const shakyLessons = Object.values(lab.lessonMastery || {}).filter(
      (st) => st === 'shaky',
    ).length;
    const reviewTerms = Object.values(lab.glossaryStatus || {}).filter(
      (st) => st === 'review',
    ).length;
    return shakyLessons + reviewTerms;
  }, [lab.lessonMastery, lab.glossaryStatus]);

  // Global keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateToLesson = useCallback((lessonId) => {
    setLessonNav((prev) => ({ id: lessonId, nonce: prev.nonce + 1 }));
    setActiveSpace('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToExam = useCallback((examId) => {
    setExamNav((prev) => ({ id: examId, nonce: prev.nonce + 1 }));
    setActiveSpace('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToArena = useCallback((tab) => {
    setArenaNav((prev) => ({ tab, nonce: prev.nonce + 1 }));
    setActiveSpace('arena');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchSelect = useCallback(
    (item) => {
      if (!item) return;
      if (item.kind === 'lesson') {
        navigateToLesson(item.id);
      } else if (item.kind === 'exam') {
        navigateToExam(item.id);
      } else if (item.kind === 'glossary') {
        navigateToArena('glossary');
      } else if (item.kind === 'timeline') {
        navigateToArena('timeline');
      } else if (item.kind === 'compare') {
        navigateToArena('compare');
      }
    },
    [navigateToArena, navigateToExam, navigateToLesson],
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Streamlined Archival Editorial Top Header (3 Spaces) */}
      <header className="no-print sticky top-0 z-30 border-b border-[var(--border-ink)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-15 flex-wrap items-center justify-between gap-2 py-2 lg:flex-nowrap lg:py-0">
            {/* Left: Crimson Square Seal + Title */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveSpace('lessons');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex cursor-pointer items-center gap-2 text-left"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-crimson)] font-serif-editorial text-base font-bold text-[#FAF7F2] shadow-xs select-none">
                  H
                </div>
                <div className="flex items-center gap-1.5">
                  <h1 className="font-serif-editorial text-base font-semibold tracking-tight whitespace-nowrap sm:text-lg">
                    History Lab
                  </h1>
                  <span className="font-mono-archival hidden rounded border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] 2xl:inline-block">
                    v2.0 • GDPT 2018
                  </span>
                </div>
              </button>
            </div>

            {/* Center: 3 Main Learning Spaces (Desktop inline) */}
            <nav
              className="hidden h-15 items-center gap-1 lg:flex"
              aria-label="3 Không gian học tập History Lab"
            >
              {SPACES.map((sp) => {
                const Icon = sp.icon;
                const active = activeSpace === sp.id;
                const showBadge = sp.id === 'arena' && reviewBadgeCount > 0;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => {
                      setActiveSpace(sp.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`inline-flex h-full shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3 text-xs font-semibold whitespace-nowrap transition ${
                      active
                        ? 'border-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{sp.label}</span>
                    {showBadge && (
                      <span className="barem-pill font-mono-archival ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums">
                        {reviewBadgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: Search Ctrl+K + Level Switcher + Strategy Drawer + Theme Toggle */}
            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              {/* Global Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title="Tìm kiếm nhanh toàn hệ thống (Ctrl+K)"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              >
                <Search className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                <span className="hidden xl:inline">Tìm nhanh</span>
                <kbd className="font-mono-archival hidden rounded border border-[var(--border-ink)] bg-[var(--bg-surface)] px-1 py-0.2 text-[10px] text-[var(--text-muted)] sm:inline-block">
                  Ctrl+K
                </kbd>
              </button>

              {/* 3-Tier Level Switcher */}
              <div
                className="flex items-center rounded-lg border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-0.5"
                role="group"
                aria-label="Chọn cấp độ thi HSG"
              >
                {EXAM_LEVELS.map((lv) => {
                  const selected = lab.level === lv.id;
                  const shortText =
                    lv.id === 'CAP_TRUONG' ? 'Trường' : lv.id === 'CAP_CUM' ? 'Cụm' : 'Tỉnh';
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
                      <span className="hidden sm:inline">{lv.label}</span>
                      <span className="sm:hidden">{shortText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Strategy Drawer Trigger */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                title="Mở Sổ tay Chiến thuật, UI/UX Giấy thi & Đồng hồ bấm giờ"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--accent-bronze-border)] bg-[var(--accent-bronze-bg)]/65 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[var(--accent-bronze)] transition hover:bg-[var(--accent-bronze-bg)]"
              >
                <ScrollText className="h-3.5 w-3.5" />
                <span>Sổ tay</span>
              </button>

              {/* Dark/Light Mode Toggle */}
              <button
                type="button"
                onClick={lab.toggleDarkMode}
                title={`${lab.darkMode ? 'Chuyển sang nền giấy sáng' : 'Chuyển sang Chế độ Đọc đêm'} • Đang chọn: ${activeLevelObj.label}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {lab.darkMode ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                    <span className="hidden md:inline">Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                    <span className="hidden md:inline">Đêm</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet 3-Space Navigation */}
          <nav
            className="-mb-px flex gap-1 overflow-x-auto border-t border-[var(--border-ink)]/60 lg:hidden"
            aria-label="3 Không gian học tập History Lab"
          >
            {SPACES.map((sp) => {
              const Icon = sp.icon;
              const active = activeSpace === sp.id;
              const showBadge = sp.id === 'arena' && reviewBadgeCount > 0;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => {
                    setActiveSpace(sp.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold whitespace-nowrap transition sm:text-sm ${
                    active
                      ? 'border-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{sp.label}</span>
                  {showBadge && (
                    <span className="barem-pill font-mono-archival rounded-full px-1.5 py-0.2 text-[10px] font-bold">
                      {reviewBadgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {activeSpace === 'lessons' && (
          <MicroLessonsModule
            key={`lessons-${lessonNav.nonce}`}
            level={lab.level}
            examScope={lab.examScope}
            setExamScope={lab.setExamScope}
            lessonViewMode={lab.lessonViewMode}
            setLessonViewMode={lab.setLessonViewMode}
            lessonMastery={lab.lessonMastery}
            setLessonMasteryStatus={lab.setLessonMasteryStatus}
            initialLessonId={lessonNav.id}
            onNavigateToExam={navigateToExam}
          />
        )}

        {activeSpace === 'exam' && (
          <ExamWorkbenchModule
            key={`exam-${examNav.nonce}`}
            level={lab.level}
            examDrafts={lab.examDrafts}
            updateExamDraft={lab.updateExamDraft}
            initialExamId={examNav.id}
            onNavigateToLesson={navigateToLesson}
            onOpenStrategyDrawer={() => setDrawerOpen(true)}
          />
        )}

        {activeSpace === 'arena' && (
          <ActiveRecallArena
            key={`arena-${arenaNav.nonce}`}
            level={lab.level}
            examScope={lab.examScope}
            initialSubTab={arenaNav.tab}
            glossaryStatus={lab.glossaryStatus}
            setTermStatus={lab.setTermStatus}
          />
        )}
      </main>

      {/* Slide-over Strategy Drawer */}
      <StrategyDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        uiuxChecklist={lab.uiuxChecklist}
        toggleChecklistItem={lab.toggleChecklistItem}
      />

      {/* Global Search Modal (Ctrl+K / Cmd+K) */}
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={handleSearchSelect}
      />

      {/* Archival Footer */}
      <footer className="no-print mt-12 border-t border-[var(--border-ink)] bg-[var(--bg-surface)] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          <div className="font-serif-editorial">
            <strong className="text-[var(--text-primary)]">History Lab v2.0</strong> — Hệ thống
            Nghiên cứu &amp; Ôn thi HSG Lịch sử THPT (GDPT 2018, 2024–2026)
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
