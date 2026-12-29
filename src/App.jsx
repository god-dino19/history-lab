import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  DatabaseBackup,
  Download,
  FileCheck2,
  Moon,
  Printer,
  ScrollText,
  Search,
  Sun,
  Upload,
  Zap,
} from 'lucide-react';
import { EXAM_LEVELS, useHistoryLab } from './hooks/useHistoryLab';
import microLessons from './data/microLessons.json';
import timelineData from './data/timeline.json';
import comparisonsData from './data/comparisons.json';
import glossaryData from './data/glossary.json';
import examBank from './data/examBank.json';
import MicroLessonsModule from './modules/MicroLessonsModule';

// Lazy-load heavy sub-modules to keep initial bundle lean
const ExamWorkbenchModule = lazy(() => import('./modules/ExamWorkbenchModule'));
const ActiveRecallArena = lazy(() => import('./modules/ActiveRecallArena'));
const ErrorNotebookModule = lazy(() => import('./modules/ErrorNotebookModule'));
const PrintPackView = lazy(() => import('./modules/PrintPackView'));
const StrategyDrawer = lazy(() => import('./components/StrategyDrawer'));
const GlobalSearchModal = lazy(() => import('./components/GlobalSearchModal'));

const SPACES = [
  { id: 'lessons', label: 'Học theo bài', short: 'Học bài', icon: BookOpen },
  { id: 'exam', label: 'Luyện đề & Barem', short: 'Luyện đề', icon: FileCheck2 },
  { id: 'arena', label: 'Trạm Ôn nhanh', short: 'Ôn nhanh', icon: Zap },
  { id: 'errors', label: 'Sổ tay lỗi', short: 'Lỗi sai', icon: AlertCircle },
];

function ModuleFallback() {
  return (
    <div className="archival-card flex min-h-48 items-center justify-center p-8 text-xs font-semibold text-[var(--text-muted)]">
      Đang tải không gian học tập...
    </div>
  );
}

export default function App() {
  const lab = useHistoryLab();
  const [activeSpace, setActiveSpace] = useState('lessons');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [backupPopoverOpen, setBackupPopoverOpen] = useState(false);
  const [backupNotice, setBackupNotice] = useState(null); // { ok: boolean, msg: string }
  const backupRef = useRef(null);

  // Deep-linking states across spaces
  const [lessonNav, setLessonNav] = useState({ id: null, nonce: 0 });
  const [examNav, setExamNav] = useState({ id: null, nonce: 0 });
  const [arenaNav, setArenaNav] = useState({ tab: 'glossary', targetId: null, nonce: 0 });
  const [printPackFocus, setPrintPackFocus] = useState(null); // null | 'all' | 'cheatsheet' | 'comparisons' | 'errors'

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

  // Close backup popover on outside click / Escape
  useEffect(() => {
    if (!backupPopoverOpen) return undefined;
    const handleOutside = (e) => {
      if (backupRef.current && !backupRef.current.contains(e.target)) {
        setBackupPopoverOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setBackupPopoverOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [backupPopoverOpen]);

  const navigateToLesson = useCallback((lessonId) => {
    setPrintPackFocus(null);
    setLessonNav((prev) => ({ id: lessonId, nonce: prev.nonce + 1 }));
    setActiveSpace('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToExam = useCallback((examId) => {
    setPrintPackFocus(null);
    setExamNav((prev) => ({ id: examId, nonce: prev.nonce + 1 }));
    setActiveSpace('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToArena = useCallback((tab, targetId = null) => {
    setPrintPackFocus(null);
    setArenaNav((prev) => ({ tab, targetId, nonce: prev.nonce + 1 }));
    setActiveSpace('arena');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openPrintPack = useCallback((focus = 'all') => {
    setPrintPackFocus(focus);
    setBackupPopoverOpen(false);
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
        navigateToArena('glossary', item.id);
      } else if (item.kind === 'timeline') {
        navigateToArena('timeline', item.id);
      } else if (item.kind === 'compare') {
        navigateToArena('compare', item.id);
      } else if (item.kind === 'errors') {
        setPrintPackFocus(null);
        setActiveSpace('errors');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (item.kind === 'print') {
        openPrintPack('all');
      } else if (item.kind === 'strategy') {
        setDrawerOpen(true);
      }
    },
    [navigateToArena, navigateToExam, navigateToLesson, openPrintPack],
  );

  const handleImportFile = (file) => {
    if (!file) return;
    file.text().then((txt) => {
      try {
        lab.importData(txt);
        setBackupNotice({ ok: true, msg: 'Đã khôi phục tiến độ thành công!' });
      } catch {
        setBackupNotice({ ok: false, msg: 'Tệp JSON không hợp lệ.' });
      }
      window.setTimeout(() => setBackupNotice(null), 3200);
    });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Archival Emerald Studio Top Header — Single-row on Desktop (≥1024px), compact on Mobile */}
      <header className="no-print sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-5 xl:px-8">
          <div className="flex h-14 items-center justify-between gap-2 lg:h-15 lg:gap-3">
            {/* Left: Deep Emerald Square Seal + Wordmark */}
            <button
              type="button"
              onClick={() => {
                setPrintPackFocus(null);
                setActiveSpace('lessons');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex shrink-0 cursor-pointer items-center gap-2 text-left whitespace-nowrap"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] font-serif-editorial text-base font-bold text-[var(--accent-on)] select-none">
                H
              </div>
              <span className="font-serif-editorial text-base font-bold tracking-tight whitespace-nowrap text-[var(--text-primary)] sm:text-lg">
                History Lab
              </span>
            </button>

            {/* Center: 4 Learning Spaces (Single-row inline on ≥1024px) */}
            <nav
              className="hidden h-full items-center gap-0.5 lg:flex"
              aria-label="4 Không gian học tập History Lab"
            >
              {SPACES.map((sp) => {
                const Icon = sp.icon;
                const active = !printPackFocus && activeSpace === sp.id;
                const badgeVal =
                  sp.id === 'errors'
                    ? lab.activeErrorCount
                    : sp.id === 'arena'
                      ? reviewBadgeCount
                      : 0;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => {
                      setPrintPackFocus(null);
                      setActiveSpace(sp.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`inline-flex h-full shrink-0 cursor-pointer items-center gap-1.5 border-b-[3px] px-2.5 text-xs whitespace-nowrap transition xl:px-3 ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]/70 font-bold text-[var(--accent-text)]'
                        : 'border-transparent font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden 2xl:inline">{sp.label}</span>
                    <span className="2xl:hidden">{sp.short}</span>
                    {badgeVal > 0 && (
                      <span
                        className={`${
                          sp.id === 'errors' ? 'crit-pill' : 'brass-pill'
                        } font-mono-archival ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums`}
                      >
                        {badgeVal}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: Search + 3-Tier Level Switcher (Desktop) + Strategy + Backup Popover + Theme */}
            <div className="flex shrink-0 items-center gap-1.5">
              {/* Global Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title="Tìm kiếm nhanh toàn hệ thống (Ctrl+K)"
                aria-label="Tìm kiếm nhanh"
                className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2 text-[11px] font-semibold whitespace-nowrap text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] xl:px-2.5"
              >
                <Search className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                <kbd className="font-mono-archival hidden rounded border border-[var(--border)] bg-[var(--bg-surface)] px-1 py-0.2 text-[10px] text-[var(--text-muted)] xl:inline-block">
                  Ctrl+K
                </kbd>
              </button>

              {/* 3-Tier Level Switcher — Single-row compact on md–lg, full on xl+ */}
              <div
                className="hidden items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 md:flex"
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
                      className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition xl:px-2.5 ${
                        selected
                          ? 'bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="hidden xl:inline">{lv.label}</span>
                      <span className="xl:hidden">{shortText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Strategy Drawer Trigger */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                title="Mở Sổ tay Chiến thuật, Chống dính chữ & Đồng hồ chia pha"
                className="grade-12-pill inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 text-[11px] font-bold whitespace-nowrap transition hover:brightness-95 xl:px-2.5"
              >
                <ScrollText className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Sổ tay</span>
              </button>

              {/* Compact Backup / Print Popover */}
              <div className="relative" ref={backupRef}>
                <button
                  type="button"
                  onClick={() => setBackupPopoverOpen((o) => !o)}
                  title="Sao lưu / Khôi phục tiến độ (.json) & In A4"
                  aria-label="Sao lưu và Cài đặt in"
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-[11px] font-semibold whitespace-nowrap text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  <DatabaseBackup className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                  <span className="hidden 2xl:inline">Sao lưu</span>
                </button>

                {backupPopoverOpen && (
                  <div
                    role="dialog"
                    aria-label="Sao lưu tiến độ và Bản in A4"
                    style={{ boxShadow: 'var(--shadow-overlay)' }}
                    className="archival-card archival-accent-top absolute right-0 mt-2 w-64 space-y-2.5 p-3.5 text-xs"
                  >
                    <div className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                      Sao lưu &amp; Bản in A4
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                      Lưu tiến độ SRS, Sổ tay lỗi và dàn ý luyện đề ra tệp `.json` để dùng lại khi đổi máy.
                    </p>

                    <div className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          lab.exportData();
                          setBackupNotice({ ok: true, msg: 'Đã tải tệp sao lưu .json!' });
                          window.setTimeout(() => setBackupNotice(null), 2600);
                        }}
                        className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                      >
                        <Download className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                        <span>Xuất tiến độ (.json)</span>
                      </button>

                      <label className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)]">
                        <Upload className="h-3.5 w-3.5 text-[var(--brass)]" />
                        <span>Nhập tiến độ (.json)</span>
                        <input
                          type="file"
                          accept=".json,application/json"
                          className="sr-only"
                          onChange={(e) => {
                            handleImportFile(e.target.files?.[0]);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => openPrintPack('all')}
                        className="brass-pill flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 font-bold"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Mở Gói In A4 Đêm Trước Thi</span>
                      </button>
                    </div>

                    {backupNotice && (
                      <div
                        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold ${
                          backupNotice.ok ? 'match-pill' : 'crit-pill'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        <span>{backupNotice.msg}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dark/Light Mode Toggle */}
              <button
                type="button"
                onClick={lab.toggleDarkMode}
                title={`${lab.darkMode ? 'Chuyển sang nền giấy sáng' : 'Chuyển sang Chế độ Đọc đêm'} • Đang chọn: ${activeLevelObj.label}`}
                aria-label={lab.darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
                className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-[11px] font-semibold whitespace-nowrap text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {lab.darkMode ? (
                  <>
                    <Sun className="h-3.5 w-3.5 shrink-0 text-[var(--brass)]" />
                    <span className="hidden sm:inline">Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                    <span className="hidden sm:inline">Đêm</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Compact Level Switcher Bar */}
      <div className="no-print border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3 py-2 md:hidden">
        <div
          className="mx-auto grid max-w-md grid-cols-3 gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-0.5"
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
                className={`cursor-pointer rounded-md px-2 py-1.5 text-[11px] whitespace-nowrap transition ${
                  selected
                    ? 'bg-[var(--accent)] font-bold text-[var(--accent-on)]'
                    : 'font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lv.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <Suspense fallback={<ModuleFallback />}>
          {printPackFocus ? (
            <PrintPackView
              examScope={lab.examScope}
              setExamScope={lab.setExamScope}
              initialFocus={printPackFocus}
              unifiedErrors={lab.unifiedErrors}
              onClose={() => setPrintPackFocus(null)}
            />
          ) : (
            <>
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
                  srsStore={lab.srsStore}
                  readiness={lab.readiness}
                  countdown={lab.countdown}
                  initialLessonId={lessonNav.id}
                  onNavigateToExam={navigateToExam}
                  onNavigateToArena={navigateToArena}
                  onOpenPrintPack={openPrintPack}
                />
              )}

              {activeSpace === 'exam' && (
                <ExamWorkbenchModule
                  key={`exam-${examNav.nonce}`}
                  level={lab.level}
                  examScope={lab.examScope}
                  setExamScope={lab.setExamScope}
                  examDrafts={lab.examDrafts}
                  updateExamDraft={lab.updateExamDraft}
                  initialExamId={examNav.id}
                  onNavigateToLesson={navigateToLesson}
                  onOpenStrategyDrawer={() => setDrawerOpen(true)}
                  logError={lab.logError}
                />
              )}

              {activeSpace === 'arena' && (
                <ActiveRecallArena
                  key={`arena-${arenaNav.nonce}`}
                  level={lab.level}
                  examScope={lab.examScope}
                  setExamScope={lab.setExamScope}
                  initialSubTab={arenaNav.tab}
                  initialTargetId={arenaNav.targetId}
                  glossaryStatus={lab.glossaryStatus}
                  setTermStatus={lab.setTermStatus}
                  logError={lab.logError}
                  onNavigateToLesson={navigateToLesson}
                />
              )}

              {activeSpace === 'errors' && (
                <ErrorNotebookModule
                  unifiedErrors={lab.unifiedErrors}
                  allErrorsWithResolved={lab.allErrorsWithResolved}
                  toggleErrorResolved={lab.toggleErrorResolved}
                  onNavigateToLesson={navigateToLesson}
                  onNavigateToExam={navigateToExam}
                  onOpenPrintPack={openPrintPack}
                />
              )}
            </>
          )}
        </Suspense>
      </main>

      {/* Slide-over Strategy Drawer (Lazy) */}
      {drawerOpen && (
        <Suspense fallback={null}>
          <StrategyDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            uiuxChecklist={lab.uiuxChecklist}
            toggleChecklistItem={lab.toggleChecklistItem}
          />
        </Suspense>
      )}

      {/* Global Search Modal Ctrl+K / Cmd+K (Lazy) */}
      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={handleSearchSelect}
          />
        </Suspense>
      )}

      {/* Archival Footer */}
      <footer className="no-print mt-12 border-t border-[var(--border)] bg-[var(--bg-surface)] py-6 pb-24 lg:pb-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          <div className="font-serif-editorial">
            <strong className="text-[var(--text-primary)]">History Lab</strong> — Hệ thống Ôn thi
            HSG Lịch sử THPT (GDPT 2018 • Mục tiêu 06/01/2027)
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-archival hidden md:inline">
              {microLessons.length} Bài học • {timelineData.length} Mốc niên biểu • {comparisonsData.length} Ma trận • {glossaryData.length} Thuật ngữ • {examBank.length} Câu tự luận
            </span>
            <button
              type="button"
              onClick={lab.exportData}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              Sao lưu JSON
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]">
              <Upload className="h-3.5 w-3.5 text-[var(--brass)]" />
              Khôi phục
              <input
                type="file"
                accept=".json,application/json"
                className="sr-only"
                onChange={(e) => {
                  handleImportFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </div>
      </footer>

      {/* Mobile High-Contrast Bottom Navigation (<1024px) — 4 Spaces */}
      <nav
        className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--bg-surface)]/98 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
        aria-label="Điều hướng 4 Không gian học tập"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {SPACES.map((sp) => {
            const Icon = sp.icon;
            const active = !printPackFocus && activeSpace === sp.id;
            const badgeVal =
              sp.id === 'errors'
                ? lab.activeErrorCount
                : sp.id === 'arena'
                  ? reviewBadgeCount
                  : 0;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  setPrintPackFocus(null);
                  setActiveSpace(sp.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 border-t-2 px-1 py-2 text-[11px] whitespace-nowrap transition ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50 font-bold text-[var(--accent-text)]'
                    : 'border-transparent font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="relative inline-flex">
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  {badgeVal > 0 && (
                    <span
                      className={`${
                        sp.id === 'errors' ? 'crit-pill' : 'brass-pill'
                      } font-mono-archival absolute -top-1.5 -right-3 rounded-full px-1 py-0 text-[9px] leading-tight font-bold tabular-nums`}
                    >
                      {badgeVal}
                    </span>
                  )}
                </span>
                <span>{sp.short}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
