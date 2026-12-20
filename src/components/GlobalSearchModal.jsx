import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  Columns3,
  FileCheck2,
  Printer,
  ScrollText,
  Search,
  X,
} from 'lucide-react';
import microLessons from '../data/microLessons.json';
import glossaryData from '../data/glossary.json';
import timelineData from '../data/timeline.json';
import comparisonsData from '../data/comparisons.json';
import examBank from '../data/examBank.json';
import { buildSearchIndex, searchIndex } from '../utils/searchEngine';

const CATEGORY_META = {
  lesson: { label: 'Bài học', icon: BookOpen, badgeClass: 'grade-11-pill' },
  exam: { label: 'Đề thi & Barem', icon: FileCheck2, badgeClass: 'match-pill' },
  glossary: { label: 'Thuật ngữ', icon: BookMarked, badgeClass: 'brass-pill' },
  timeline: { label: 'Niên biểu', icon: Calendar, badgeClass: 'grade-12-pill' },
  compare: { label: 'So sánh', icon: Columns3, badgeClass: 'accent-pill' },
  errors: { label: 'Sổ tay lỗi', icon: AlertCircle, badgeClass: 'crit-pill' },
  print: { label: 'Bản in A4', icon: Printer, badgeClass: 'brass-pill' },
  strategy: { label: 'Chiến thuật', icon: ScrollText, badgeClass: 'grade-12-pill' },
};

const SEARCH_INDEX = buildSearchIndex({
  microLessons,
  glossary: glossaryData,
  timeline: timelineData,
  comparisons: comparisonsData,
  examBank,
});

function GlobalSearchDialog({ onClose, onSelect }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, []);

  const results = useMemo(() => searchIndex(SEARCH_INDEX, query, { limit: 24 }), [query]);

  const safeIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && results[safeIndex]) {
        e.preventDefault();
        onSelect(results[safeIndex]);
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose, onSelect, results, safeIndex]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-14 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh toàn hệ thống"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        style={{ boxShadow: 'var(--shadow-overlay)' }}
        className="archival-card archival-accent-top relative z-10 flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden"
      >
        {/* Search Input */}
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Tìm không dấu (vd: chien tranh lanh, dien bien phu, hoi ty, so tay loi, in a4)..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            aria-label="Đóng tìm kiếm"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--text-muted)]">
              Không tìm thấy nội dung khớp với từ khóa <strong>&ldquo;{query}&rdquo;</strong>.
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((item, idx) => {
                const meta = CATEGORY_META[item.kind] || CATEGORY_META.lesson;
                const Icon = meta.icon;
                const active = idx === safeIndex;

                return (
                  <button
                    key={item.uid}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onSelect(item);
                      onClose();
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition ${
                      active
                        ? 'bg-[var(--bg-subtle)] ring-1 ring-[var(--border-strong)]'
                        : 'hover:bg-[var(--bg-subtle)]/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`${meta.badgeClass} font-mono-archival rounded px-1.5 py-0.5 text-[10px] font-bold`}
                          >
                            {meta.label}
                          </span>
                          <span className="font-mono-archival text-[10px] text-[var(--text-muted)]">
                            {item.badge}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                          {item.title}
                        </div>
                        <div className="line-clamp-1 text-[11px] text-[var(--text-secondary)]">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 transition ${
                        active ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-2 text-[11px] text-[var(--text-muted)]">
          <span>↑↓ Di chuyển • Enter Mở ngay • Esc Đóng • Hỗ trợ gõ không dấu</span>
          <span className="font-mono-archival">
            {microLessons.length} Bài • {glossaryData.length} Từ • {timelineData.length} Mốc •{' '}
            {comparisonsData.length} Cặp • {examBank.length} Đề
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GlobalSearchModal({ open, onClose, onSelect }) {
  if (!open) return null;
  return <GlobalSearchDialog onClose={onClose} onSelect={onSelect} />;
}
