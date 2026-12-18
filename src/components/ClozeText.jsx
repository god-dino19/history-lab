import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { parseClozeSegments } from '../utils/cloze';

export default function ClozeText({
  text = '',
  mode = 'highlight', // 'highlight' | 'recall'
  tokenPrefix = 'cloze',
  revealedMap = null,
  onToggleToken = null,
  onProgress = null,
  className = '',
}) {
  const [internalRevealed, setInternalRevealed] = useState({});

  const segments = useMemo(() => parseClozeSegments(text, tokenPrefix), [text, tokenPrefix]);
  const clozeTokens = useMemo(
    () => segments.filter((s) => s.type === 'cloze'),
    [segments],
  );

  const activeMap = revealedMap || internalRevealed;

  useEffect(() => {
    if (!onProgress) return;
    const revealedCount = clozeTokens.filter((t) => Boolean(activeMap[t.id])).length;
    onProgress(revealedCount, clozeTokens.length);
  }, [activeMap, clozeTokens, onProgress]);

  const handleToggle = (tokenId) => {
    if (onToggleToken) {
      onToggleToken(tokenId);
    } else {
      setInternalRevealed((prev) => ({ ...prev, [tokenId]: !prev[tokenId] }));
    }
  };

  return (
    <span className={`leading-relaxed ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <span key={idx}>{seg.value}</span>;
        }

        if (mode !== 'recall') {
          return (
            <strong
              key={seg.id}
              className="barem-pill mx-0.5 inline-block rounded-md px-1.5 py-0.5 text-[0.92em] font-semibold"
            >
              {seg.value}
            </strong>
          );
        }

        const isRevealed = Boolean(activeMap[seg.id]);
        const approxRem = Math.max(4.5, Math.min(13.5, seg.value.length * 0.46));

        if (isRevealed) {
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => handleToggle(seg.id)}
              title="Bấm để che lại từ khóa này"
              className="emerald-pill mx-0.5 inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-[0.92em] font-semibold transition hover:opacity-85"
            >
              <Check className="h-3 w-3 shrink-0" />
              <span>{seg.value}</span>
            </button>
          );
        }

        return (
          <button
            key={seg.id}
            type="button"
            onClick={() => handleToggle(seg.id)}
            style={{ minWidth: `${approxRem}rem` }}
            title="Tự nhẩm trong đầu rồi bấm để lật từ khóa Barem"
            className="font-mono-archival mx-0.5 inline-flex cursor-pointer items-center justify-center rounded-md border border-dashed border-[var(--accent-bronze)] bg-[var(--accent-bronze-bg)]/70 px-2 py-0.5 text-xs font-bold text-[var(--accent-bronze)] transition hover:bg-[var(--accent-bronze-bg)]"
          >
            [ ? ••• ]
          </button>
        );
      })}
    </span>
  );
}
