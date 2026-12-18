import { useEffect, useMemo, useRef, useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp, X } from 'lucide-react';
import glossaryData from '../data/glossary.json';

const WORD_CHAR_RE = /[\p{L}\p{N}]/u;

// Build sorted dictionary entries (longest phrase first) once at module load
const GLOSSARY_ENTRIES = (() => {
  const list = [];
  const seenPhrase = new Set();

  for (const item of glossaryData) {
    const rawCandidates = [
      item.term,
      item.term.replace(/"/g, ''),
      ...(Array.isArray(item.aliases) ? item.aliases : []),
    ];

    for (const raw of rawCandidates) {
      const cleaned = (raw || '').trim();
      if (cleaned.length < 3) continue;
      const lower = cleaned.toLowerCase();
      const key = `${item.id}::${lower}`;
      if (seenPhrase.has(key)) continue;
      seenPhrase.add(key);
      list.push({
        phraseLower: lower,
        length: lower.length,
        termObj: item,
      });
    }
  }

  return list.sort((a, b) => b.length - a.length);
})();

function isWordChar(ch) {
  return Boolean(ch) && WORD_CHAR_RE.test(ch);
}

function tokenizeParagraph(text, usedTermIds) {
  if (!text) return [];
  const lowerText = text.toLowerCase();
  const matches = [];

  for (const entry of GLOSSARY_ENTRIES) {
    if (usedTermIds.has(entry.termObj.id)) continue;

    let searchFrom = 0;
    while (searchFrom < lowerText.length) {
      const idx = lowerText.indexOf(entry.phraseLower, searchFrom);
      if (idx === -1) break;

      const endIdx = idx + entry.length;
      const prevChar = idx > 0 ? lowerText[idx - 1] : '';
      const nextChar = endIdx < lowerText.length ? lowerText[endIdx] : '';

      const validBoundary = !isWordChar(prevChar) && !isWordChar(nextChar);
      const overlapsExisting = matches.some((m) => idx < m.end && endIdx > m.start);

      if (validBoundary && !overlapsExisting) {
        matches.push({
          start: idx,
          end: endIdx,
          matchedText: text.slice(idx, endIdx),
          termObj: entry.termObj,
        });
        usedTermIds.add(entry.termObj.id);
        break; // At most once per term per text block
      }

      searchFrom = idx + 1;
    }
  }

  if (matches.length === 0) {
    return [{ type: 'text', value: text }];
  }

  matches.sort((a, b) => a.start - b.start);
  const tokens = [];
  let cursor = 0;

  for (const m of matches) {
    if (m.start > cursor) {
      tokens.push({ type: 'text', value: text.slice(cursor, m.start) });
    }
    tokens.push({
      type: 'term',
      value: m.matchedText,
      termObj: m.termObj,
    });
    cursor = m.end;
  }

  if (cursor < text.length) {
    tokens.push({ type: 'text', value: text.slice(cursor) });
  }

  return tokens;
}

export default function GlossaryHighlighter({ text = '', className = '' }) {
  const [activePopover, setActivePopover] = useState(null); // { termObj, x, y, showAbove, expanded }
  const containerRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const lines = useMemo(() => {
    const rawLines = String(text || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const usedTermIds = new Set();
    return rawLines.map((line) => ({
      isBullet: line.startsWith('- '),
      tokens: tokenizeParagraph(line.startsWith('- ') ? line.slice(2) : line, usedTermIds),
    }));
  }, [text]);

  useEffect(() => {
    if (!activePopover) return undefined;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setActivePopover(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActivePopover(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [activePopover]);

  const openForElement = (el, termObj, pinned = false) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    const rect = el.getBoundingClientRect();
    const popoverWidth = Math.min(320, window.innerWidth - 24);
    const desiredLeft = rect.left + rect.width / 2 - popoverWidth / 2;
    const clampedLeft = Math.max(12, Math.min(desiredLeft, window.innerWidth - popoverWidth - 12));
    const showAbove = rect.bottom + 210 > window.innerHeight && rect.top > 180;
    const topPos = showAbove ? rect.top - 8 : rect.bottom + 8;

    setActivePopover((prev) => ({
      termObj,
      left: clampedLeft,
      top: topPos,
      width: popoverWidth,
      showAbove,
      pinned: pinned || (prev?.termObj?.id === termObj.id ? prev.pinned : false),
      expanded: prev?.termObj?.id === termObj.id ? prev.expanded : false,
    }));
  };

  const scheduleClose = () => {
    if (activePopover?.pinned) return;
    closeTimeoutRef.current = window.setTimeout(() => {
      setActivePopover((prev) => (prev?.pinned ? prev : null));
    }, 180);
  };

  return (
    <div ref={containerRef} className={`space-y-2 ${className}`}>
      {lines.map((line, lIdx) => (
        <p
          key={lIdx}
          className={`leading-relaxed ${line.isBullet ? 'flex items-start gap-2' : ''}`}
        >
          {line.isBullet && (
            <span className="font-mono-archival mt-1 shrink-0 text-xs font-bold text-[var(--accent-bronze)]">
              •
            </span>
          )}
          <span>
            {line.tokens.map((tok, tIdx) => {
              if (tok.type === 'text') {
                return <span key={tIdx}>{tok.value}</span>;
              }
              const isOpen = activePopover?.termObj?.id === tok.termObj.id;
              return (
                <button
                  key={`${tok.termObj.id}-${tIdx}`}
                  type="button"
                  onMouseEnter={(e) => openForElement(e.currentTarget, tok.termObj, false)}
                  onMouseLeave={scheduleClose}
                  onClick={(e) => {
                    e.stopPropagation();
                    openForElement(e.currentTarget, tok.termObj, true);
                  }}
                  className={`inline cursor-pointer rounded-xs border-b border-dashed px-0.5 font-medium transition ${
                    isOpen
                      ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)] text-[var(--accent-bronze)]'
                      : 'border-[var(--accent-bronze)] text-[var(--text-primary)] hover:bg-[var(--accent-bronze-bg)]/60'
                  }`}
                  title={`Thuật ngữ: ${tok.termObj.term}`}
                >
                  {tok.value}
                </button>
              );
            })}
          </span>
        </p>
      ))}

      {activePopover && (
        <div
          role="dialog"
          aria-label={`Giải nghĩa thuật ngữ ${activePopover.termObj.term}`}
          onMouseEnter={() => {
            if (closeTimeoutRef.current) {
              window.clearTimeout(closeTimeoutRef.current);
              closeTimeoutRef.current = null;
            }
          }}
          onMouseLeave={scheduleClose}
          style={{
            position: 'fixed',
            left: `${activePopover.left}px`,
            top: `${activePopover.top}px`,
            width: `${activePopover.width}px`,
            transform: activePopover.showAbove ? 'translateY(-100%)' : 'none',
            zIndex: 60,
          }}
          className="archival-card border-[var(--accent-bronze-border)] p-3.5 text-left shadow-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <BookMarked className="h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
              <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                {activePopover.termObj.term}
              </span>
              <span className="barem-pill font-mono-archival rounded px-1.5 py-0.5 text-[10px] font-semibold">
                {activePopover.termObj.gradeLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActivePopover(null)}
              className="cursor-pointer rounded p-0.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              aria-label="Đóng giải nghĩa"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed font-medium text-[var(--text-primary)]">
            {activePopover.termObj.plainMeaning || activePopover.termObj.definition}
          </p>

          {activePopover.expanded && (
            <div className="mt-2.5 space-y-2 border-t border-[var(--border-ink)] pt-2 text-xs leading-relaxed">
              <p className="text-[var(--text-secondary)]">{activePopover.termObj.definition}</p>
              {activePopover.termObj.examUsage && (
                <div className="rounded-lg border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)]/50 px-2.5 py-1.5 text-[11px] text-[var(--text-primary)]">
                  <strong className="text-[var(--accent-emerald)]">Câu mẫu ăn điểm: </strong>
                  {activePopover.termObj.examUsage}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              setActivePopover((prev) =>
                prev ? { ...prev, pinned: true, expanded: !prev.expanded } : null,
              )
            }
            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[var(--accent-bronze)] hover:underline"
          >
            {activePopover.expanded ? (
              <>
                <ChevronUp className="h-3 w-3" /> Thu gọn định nghĩa
              </>
            ) : (
              <>
                <ChevronDown className="h-3 w-3" /> Xem định nghĩa đầy đủ &amp; câu mẫu
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
