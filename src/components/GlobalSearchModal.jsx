import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  Columns3,
  FileCheck2,
  Search,
  X,
} from 'lucide-react';
import microLessons from '../data/microLessons.json';
import glossaryData from '../data/glossary.json';
import timelineData from '../data/timeline.json';
import comparisonsData from '../data/comparisons.json';
import examBank from '../data/examBank.json';

const CATEGORY_META = {
  lesson: { label: 'Bài học', icon: BookOpen, badgeClass: 'crimson-pill' },
  exam: { label: 'Đề thi & Barem', icon: FileCheck2, badgeClass: 'emerald-pill' },
  glossary: { label: 'Thuật ngữ', icon: BookMarked, badgeClass: 'barem-pill' },
  timeline: { label: 'Niên biểu', icon: Calendar, badgeClass: 'barem-pill' },
  compare: { label: 'So sánh', icon: Columns3, badgeClass: 'crimson-pill' },
};

const SEARCH_INDEX = (() => {
  const items = [];

  for (const l of microLessons) {
    items.push({
      uid: `lesson:${l.id}`,
      kind: 'lesson',
      id: l.id,
      badge: `Bài ${l.code} • Lớp ${l.grade}`,
      title: l.title,
      subtitle: l.oneLineHook || l.topicTitle,
      searchText: `${l.code} ${l.title} ${l.topicTitle} ${l.oneLineHook || ''} ${(l.step4BaremTraps?.keywords || []).join(' ')}`.toLowerCase(),
    });
  }

  for (const e of examBank) {
    items.push({
      uid: `exam:${e.id}`,
      kind: 'exam',
      id: e.id,
      badge: `Đề #${e.number} • ${e.maxScore}`,
      title: e.questionTask,
      subtitle: `${e.type} • ${(e.requiredKeywords || []).slice(0, 4).join(', ')}`,
      searchText: `đề ${e.number} ${e.type} ${e.questionTask} ${e.sourceExcerpt || ''} ${(e.requiredKeywords || []).join(' ')}`.toLowerCase(),
    });
  }

  for (const g of glossaryData) {
    items.push({
      uid: `glossary:${g.id}`,
      kind: 'glossary',
      id: g.id,
      badge: g.gradeLabel,
      title: g.term,
      subtitle: g.plainMeaning || g.definition,
      searchText: `${g.term} ${(g.aliases || []).join(' ')} ${g.plainMeaning || ''} ${g.definition}`.toLowerCase(),
    });
  }

  for (const t of timelineData) {
    items.push({
      uid: `timeline:${t.id}`,
      kind: 'timeline',
      id: t.id,
      badge: `${t.year} • Lớp ${t.grade}`,
      title: t.title,
      subtitle: t.memoryCue || t.summary,
      searchText: `${t.year} ${t.title} ${t.memoryCue || ''} ${t.summary}`.toLowerCase(),
    });
  }

  for (const c of comparisonsData) {
    items.push({
      uid: `compare:${c.id}`,
      kind: 'compare',
      id: c.id,
      badge: `Cặp #${c.number}`,
      title: c.title.replace(/^Cặp \d+:\s*/, ''),
      subtitle: c.quickTakeaway || c.similarities,
      searchText: `${c.title} ${c.quickTakeaway || ''} ${c.similarities}`.toLowerCase(),
    });
  }

  return items;
})();

function GlobalSearchDialog({ onClose, onSelect }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Default quick picks across all 5 categories
      return [
        ...SEARCH_INDEX.filter((x) => x.kind === 'lesson').slice(0, 4),
        ...SEARCH_INDEX.filter((x) => x.kind === 'exam').slice(0, 2),
        ...SEARCH_INDEX.filter((x) => x.kind === 'glossary').slice(0, 2),
        ...SEARCH_INDEX.filter((x) => x.kind === 'timeline').slice(0, 2),
        ...SEARCH_INDEX.filter((x) => x.kind === 'compare').slice(0, 2),
      ];
    }

    const terms = q.split(/\s+/).filter(Boolean);
    return SEARCH_INDEX.filter((item) => terms.every((t) => item.searchText.includes(t))).slice(
      0,
      24,
    );
  }, [query]);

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

      <div className="archival-card relative z-10 flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-2.5 border-b border-[var(--border-ink)] bg-[var(--bg-surface)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Tìm trong 19 bài học, 30 thuật ngữ, 47 mốc năm, 8 so sánh, 18 đề thi..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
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
                const meta = CATEGORY_META[item.kind];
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
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? 'bg-[var(--bg-subtle)] ring-1 ring-[var(--accent-crimson)]'
                        : 'hover:bg-[var(--bg-subtle)]/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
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
                        active ? 'text-[var(--accent-crimson)]' : 'text-[var(--text-muted)]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 px-4 py-2 text-[11px] text-[var(--text-muted)]">
          <span>↑↓ Di chuyển • Enter Mở ngay • Esc Đóng</span>
          <span className="font-mono-archival">19 Bài • 30 Từ • 47 Mốc • 8 Cặp • 18 Đề</span>
        </div>
      </div>
    </div>
  );
}

export default function GlobalSearchModal({ open, onClose, onSelect }) {
  if (!open) return null;
  return <GlobalSearchDialog onClose={onClose} onSelect={onSelect} />;
}
