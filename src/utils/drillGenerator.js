// Deterministic Active Recall Drill Generator + Error Notebook Aggregator
// Generates Cloze Date/Entity drills and Timeline Ordering rounds purely from verified src/data/*

import { matchKeywordInText, normalizeForMatch, stripVietnameseDiacritics } from './baremEngine.js';
import { matchesExamScope } from './scopeFilter.js';

export const ERROR_NOTEBOOK_KEY = 'history_lab_error_notebook_v1';

// Deterministic Mulberry32 PRNG for reproducible tests & clean reshuffling
export function createSeededRng(seed = 1) {
  let a = (Number(seed) || 1) >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(items = [], seed = 1) {
  const arr = [...items];
  const rng = createSeededRng(seed);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Parse chronological anchor years from verified timeline.json year strings.
 * Marks vague century/era strings as approximate so Timeline Ordering stays 100% unambiguous.
 */
export function parseTimelineYearSpan(yearStr = '') {
  const raw = String(yearStr || '').trim();
  const lower = raw.toLowerCase();
  const isApproximate =
    lower.includes('thế kỷ') || lower.includes('tcn') || lower.includes('đầu thế') || lower.includes('nửa sau');

  if (isApproximate) {
    return {
      raw,
      startYear: null,
      endYear: null,
      monthHint: 0,
      isApproximate: true,
    };
  }

  // Extract all 3- or 4-digit years (e.g. 938, 1010, 1945, 2026)
  const years = (raw.match(/\b(?:9\d{2}|1\d{3}|20\d{2})\b/g) || []).map(Number);
  if (years.length === 0) {
    return { raw, startYear: null, endYear: null, monthHint: 0, isApproximate: true };
  }

  const startYear = Math.min(...years);
  const endYear = Math.max(...years);

  // Extract optional month/day precision for same-year ordering (e.g. 02/1945 vs 08–09/1945)
  let monthHint = 0;
  const dmy = raw.match(/(\d{1,2})\/(\d{1,2})\/(1\d{3}|20\d{2})/);
  const my = raw.match(/(\d{1,2})\/(1\d{3}|20\d{2})/);
  const mRange = raw.match(/(\d{1,2})[–-](\d{1,2})\/(1\d{3}|20\d{2})/);
  if (dmy) {
    monthHint = Number(dmy[2]) * 100 + Number(dmy[1]);
  } else if (mRange) {
    monthHint = Number(mRange[1]) * 100;
  } else if (my) {
    monthHint = Number(my[1]) * 100;
  }

  return {
    raw,
    startYear,
    endYear,
    monthHint,
    isApproximate: false,
  };
}

function buildReverseLessonMap(lessonRelations = {}) {
  const timelineToLesson = new Map();
  const glossaryToLesson = new Map();

  for (const [lessonId, rel] of Object.entries(lessonRelations || {})) {
    for (const tid of rel.timelineIds || []) {
      if (!timelineToLesson.has(tid)) timelineToLesson.set(tid, lessonId);
    }
    for (const gid of rel.glossaryIds || []) {
      if (!glossaryToLesson.has(gid)) glossaryToLesson.set(gid, lessonId);
    }
  }

  return { timelineToLesson, glossaryToLesson };
}

function maskTermInText(text = '', term = '') {
  if (!text || !term) return text;
  const cleanTerm = term.replace(/"/g, '').trim();
  if (cleanTerm.length < 3) return text;
  const escaped = cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(escaped, 'gi'), '[ ... ]');
}

/**
 * Generate Cloze Date & Entity Recall drills purely from verified timeline & glossary data.
 * Each item supports BOTH 4-option multiple choice (with plausible same-era distractors)
 * AND typed recall mode.
 */
export function generateClozeDrills({
  timeline = [],
  glossary = [],
  lessonRelations = {},
  gradeFilter = 'ALL',
  limit = 12,
  seed = 1,
}) {
  const { timelineToLesson, glossaryToLesson } = buildReverseLessonMap(lessonRelations);
  const rng = createSeededRng(seed);

  const scopedTimeline = timeline.filter(
    (t) => matchesExamScope(t, gradeFilter) && t.year && t.title,
  );
  const scopedGlossary = glossary.filter(
    (g) => matchesExamScope(g, gradeFilter) && g.term && (g.plainMeaning || g.definition),
  );

  // Pre-compute numeric anchor for smart same-era distractor picking
  const timelineMeta = timeline.map((t) => ({
    item: t,
    span: parseTimelineYearSpan(t.year),
  }));

  const drills = [];

  // 1. Timeline Year Cloze prompts (guess exact year/span for verified event)
  for (const tl of scopedTimeline) {
    const span = parseTimelineYearSpan(tl.year);
    const anchorYear = span.startYear ?? 1900;

    // Pick 3 plausible distractors from closest-era distinct verified timeline items
    const distractorCandidates = timelineMeta
      .filter((m) => m.item.id !== tl.id && m.item.year.trim() !== tl.year.trim())
      .map((m) => ({
        year: m.item.year,
        dist:
          m.span.startYear !== null && span.startYear !== null
            ? Math.abs(m.span.startYear - anchorYear)
            : 2000,
        sameGrade: m.item.grade === tl.grade ? 0 : 1,
      }))
      .sort((a, b) => a.dist - b.dist || a.sameGrade - b.sameGrade);

    const pickedDistractors = [];
    const usedYears = new Set([tl.year.trim()]);
    // Pick from top 8 closest era items using rng for variety without losing plausibility
    const nearPool = seededShuffle(distractorCandidates.slice(0, 10), seed + tl.id.length * 17);
    for (const cand of nearPool) {
      if (pickedDistractors.length >= 3) break;
      if (!usedYears.has(cand.year.trim())) {
        usedYears.add(cand.year.trim());
        pickedDistractors.push(cand.year);
      }
    }
    if (pickedDistractors.length < 3) continue;

    // Mask explicit years from title so we don't leak the answer inside the prompt
    const cleanTitle = tl.title.replace(/\s*\([^)]*\d{3,4}[^)]*\)/g, '').trim();
    const cleanAction = (tl.causalChain?.action || '').replace(/\s*\([^)]*\d{3,4}[^)]*\)/g, '').trim();

    const options = seededShuffle(
      [tl.year, ...pickedDistractors],
      seed + Math.floor(rng() * 10000),
    );

    drills.push({
      id: `cloze-tl-${tl.id}`,
      kind: 'timeline-year',
      refId: tl.id,
      grade: tl.grade,
      scope: tl.scope,
      lessonId: timelineToLesson.get(tl.id) || null,
      prompt: `Sự kiện «${cleanTitle}» gắn với mốc thời gian nào?`,
      clue: cleanAction || tl.causalChain?.context || '',
      answer: tl.year,
      acceptedAnswers: [tl.year],
      options,
      explanation: `${tl.year}: ${tl.title} — ${tl.causalChain?.impact || tl.summary}`,
    });
  }

  // 2. Glossary Concept Cloze prompts (guess exact historical term from plainMeaning/definition)
  for (const term of scopedGlossary) {
    const sameGradeOthers = glossary.filter((g) => g.id !== term.id && g.grade === term.grade);
    const otherGradeOthers = glossary.filter((g) => g.id !== term.id && g.grade !== term.grade);
    const pool = [
      ...seededShuffle(sameGradeOthers, seed + term.id.length * 31),
      ...seededShuffle(otherGradeOthers, seed + term.id.length * 53),
    ];

    const pickedDistractors = [];
    const usedTerms = new Set([term.term.trim().toLowerCase()]);
    for (const cand of pool) {
      if (pickedDistractors.length >= 3) break;
      const key = cand.term.trim().toLowerCase();
      if (!usedTerms.has(key)) {
        usedTerms.add(key);
        pickedDistractors.push(cand.term);
      }
    }
    if (pickedDistractors.length < 3) continue;

    const maskedMeaning = maskTermInText(term.plainMeaning || term.definition, term.term);
    const options = seededShuffle(
      [term.term, ...pickedDistractors],
      seed + Math.floor(rng() * 10000),
    );

    drills.push({
      id: `cloze-gl-${term.id}`,
      kind: 'glossary-term',
      refId: term.id,
      grade: term.grade,
      scope: 'CONCEPT',
      lessonId: glossaryToLesson.get(term.id) || null,
      prompt: `Khái niệm lịch sử nào tương ứng với mô tả: «${maskedMeaning}»?`,
      clue: term.gradeLabel || `Lớp ${term.grade}`,
      answer: term.term,
      acceptedAnswers: [term.term, term.term.replace(/"/g, ''), ...(term.aliases || [])],
      options,
      explanation: `${term.term}: ${term.definition}`,
    });
  }

  // Interleave timeline + glossary evenly before slicing
  const tlDrills = seededShuffle(
    drills.filter((d) => d.kind === 'timeline-year'),
    seed * 7 + 3,
  );
  const glDrills = seededShuffle(
    drills.filter((d) => d.kind === 'glossary-term'),
    seed * 11 + 5,
  );

  const interleaved = [];
  const maxLen = Math.max(tlDrills.length, glDrills.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (tlDrills[i]) interleaved.push(tlDrills[i]);
    if (glDrills[i]) interleaved.push(glDrills[i]);
  }

  return interleaved.slice(0, Math.max(1, Math.min(limit, interleaved.length)));
}

/**
 * Grade a typed Cloze answer safely:
 * - For timeline-year: enforces strict exact numeric match (1946 NEVER matches 1945!).
 * - For glossary-term: accepts canonical Vietnamese tone variants & aliases via baremEngine.
 */
export function evaluateClozeTypedAnswer(drill, userInput = '') {
  const cleaned = String(userInput || '').trim();
  if (!cleaned || !drill) return false;

  if (drill.kind === 'timeline-year') {
    const normInput = normalizeForMatch(cleaned, { expandAbbreviations: false });
    const normAns = normalizeForMatch(drill.answer, { expandAbbreviations: false });
    if (normInput === normAns) return true;

    // Allow matching the exact full 4-digit year(s) in order, e.g. typing "1995" for "28/07/1995"
    // or "1947 1950" for "1947 & 1950", while STRICTLY rejecting any wrong year like "1994" or "1946".
    const ansYears = (drill.answer.match(/\b(?:9\d{2}|1\d{3}|20\d{2})\b/g) || []);
    const inputNumbers = (cleaned.match(/\b\d{3,4}\b/g) || []);
    if (ansYears.length > 0 && inputNumbers.length === ansYears.length) {
      return ansYears.every((y, idx) => inputNumbers[idx] === y);
    }
    return false;
  }

  // Glossary term typed answer
  const accepted = Array.isArray(drill.acceptedAnswers) ? drill.acceptedAnswers : [drill.answer];
  for (const ans of accepted) {
    if (!ans) continue;
    const normAns = normalizeForMatch(ans);
    const normIn = normalizeForMatch(cleaned);
    if (normIn === normAns) return true;
    if (
      normAns.length >= 5 &&
      stripVietnameseDiacritics(normIn) === stripVietnameseDiacritics(normAns)
    ) {
      return true;
    }
    if (normIn.length >= normAns.length && matchKeywordInText(cleaned, ans).matched) {
      return true;
    }
  }
  return false;
}

/**
 * Generate a strictly unambiguous, non-overlapping Timeline Ordering round (4–6 events)
 * purely from verified timeline.json entries.
 */
export function generateTimelineOrderingRound({
  timeline = [],
  lessonRelations = {},
  mode = 'sync', // 'sync' (VN <-> TG đồng đại) | 'grade'
  gradeFilter = 'ALL',
  count = 5,
  seed = 1,
}) {
  const { timelineToLesson } = buildReverseLessonMap(lessonRelations);

  // Filter to events with unambiguous numeric start/end years
  const validPool = timeline
    .filter((t) => matchesExamScope(t, gradeFilter))
    .map((t) => ({
      item: t,
      span: parseTimelineYearSpan(t.year),
      lessonId: timelineToLesson.get(t.id) || null,
    }))
    .filter((x) => !x.span.isApproximate && x.span.startYear !== null && x.span.endYear !== null);

  // Fallback to full timeline if grade filter has too few non-overlapping items
  const candidatePool =
    validPool.length >= 4
      ? validPool
      : timeline
          .map((t) => ({
            item: t,
            span: parseTimelineYearSpan(t.year),
            lessonId: timelineToLesson.get(t.id) || null,
          }))
          .filter((x) => !x.span.isApproximate && x.span.startYear !== null);

  const targetCount = Math.max(4, Math.min(6, count, candidatePool.length));

  const isNonOverlapping = (chosen, cand) => {
    for (const c of chosen) {
      const a = c.span;
      const b = cand.span;
      // Strictly separated year spans OR strictly separated single-year month hints
      const strictlyBefore =
        a.endYear < b.startYear ||
        (a.startYear === a.endYear &&
          b.startYear === b.endYear &&
          a.startYear === b.startYear &&
          a.monthHint > 0 &&
          b.monthHint > 0 &&
          a.monthHint < b.monthHint);
      const strictlyAfter =
        b.endYear < a.startYear ||
        (a.startYear === a.endYear &&
          b.startYear === b.endYear &&
          a.startYear === b.startYear &&
          a.monthHint > 0 &&
          b.monthHint > 0 &&
          b.monthHint < a.monthHint);
      if (!strictlyBefore && !strictlyAfter) return false;
    }
    return true;
  };

  const chosen = [];
  if (mode === 'sync') {
    const vnPool = seededShuffle(
      candidatePool.filter((x) => x.item.scope === 'VN'),
      seed * 13 + 7,
    );
    const tgPool = seededShuffle(
      candidatePool.filter((x) => x.item.scope === 'TG'),
      seed * 19 + 11,
    );

    const targetTg = Math.min(Math.floor(targetCount / 2), tgPool.length);
    for (const cand of tgPool) {
      if (chosen.length >= targetTg) break;
      if (isNonOverlapping(chosen, cand)) chosen.push(cand);
    }
    for (const cand of vnPool) {
      if (chosen.length >= targetCount) break;
      if (isNonOverlapping(chosen, cand)) chosen.push(cand);
    }
    // Top up from remaining pool if still short
    for (const cand of [...tgPool, ...vnPool]) {
      if (chosen.length >= targetCount) break;
      if (!chosen.some((x) => x.item.id === cand.item.id) && isNonOverlapping(chosen, cand)) {
        chosen.push(cand);
      }
    }
  } else {
    const shuffledPool = seededShuffle(candidatePool, seed * 23 + 17);
    for (const cand of shuffledPool) {
      if (chosen.length >= targetCount) break;
      if (isNonOverlapping(chosen, cand)) chosen.push(cand);
    }
  }

  // Sort ground-truth chronologically
  const ordered = [...chosen].sort(
    (a, b) => a.span.startYear - b.span.startYear || a.span.monthHint - b.span.monthHint,
  );

  const cards = ordered.map((x, idx) => ({
    id: x.item.id,
    year: x.item.year,
    startYear: x.span.startYear,
    // Strip explicit parenthetical years from card label so the drill tests true memory!
    displayTitle: x.item.title.replace(/\s*\([^)]*\d{3,4}[^)]*\)/g, '').trim(),
    fullTitle: x.item.title,
    grade: x.item.grade,
    scope: x.item.scope,
    summary: x.item.causalChain?.impact || x.item.summary,
    lessonId: x.lessonId,
    correctIndex: idx,
  }));

  const correctIds = cards.map((c) => c.id);

  // Shuffle cards and ensure the starting sequence is NOT already solved
  let shuffledCards = seededShuffle(cards, seed * 31 + 3);
  if (
    shuffledCards.length > 1 &&
    shuffledCards.every((c, idx) => c.id === correctIds[idx])
  ) {
    shuffledCards = [...shuffledCards.slice(1), shuffledCards[0]];
  }

  return {
    seed,
    mode,
    cards: shuffledCards,
    correctOrder: cards,
    correctIds,
  };
}

export function evaluateTimelineOrder(submittedIds = [], correctOrder = []) {
  const correctMap = new Map(correctOrder.map((c, idx) => [c.id, { ...c, correctIndex: idx }]));
  let correctPositions = 0;
  const diffs = submittedIds.map((id, submittedIndex) => {
    const info = correctMap.get(id);
    const isCorrect = info ? info.correctIndex === submittedIndex : false;
    if (isCorrect) correctPositions += 1;
    return {
      id,
      submittedIndex,
      correctIndex: info ? info.correctIndex : -1,
      isCorrect,
      year: info?.year || '',
      title: info?.fullTitle || '',
      lessonId: info?.lessonId || null,
      grade: info?.grade || '',
    };
  });

  return {
    isPerfect: submittedIds.length === correctOrder.length && correctPositions === correctOrder.length,
    correctPositions,
    total: correctOrder.length,
    diffs,
  };
}

// ============================================================
// ERROR NOTEBOOK AGGREGATOR (Deduplicated, Sortable Weakness Store)
// ============================================================

export function recordErrorEntry(store = {}, payload = {}, nowMs = Date.now()) {
  const source = payload.source || 'cloze';
  const refId = String(payload.refId || payload.title || '').trim();
  if (!refId) return store;

  const id = `${source}:${refId}`;
  const prev = store[id];

  return {
    ...store,
    [id]: {
      id,
      source,
      refId,
      title: payload.title || prev?.title || refId,
      context: payload.context || prev?.context || '',
      expectedAnswer: payload.expectedAnswer || prev?.expectedAnswer || '',
      lastWrongInput: payload.lastWrongInput ?? prev?.lastWrongInput ?? '',
      lessonId: payload.lessonId ?? prev?.lessonId ?? null,
      examId: payload.examId ?? prev?.examId ?? null,
      grade: payload.grade ?? prev?.grade ?? '',
      missCount: (prev?.missCount || 0) + 1,
      resolved: false,
      firstMissedAt: prev?.firstMissedAt || nowMs,
      lastMissedAt: nowMs,
    },
  };
}

export function markErrorResolved(store = {}, entryId, resolved = true) {
  if (!store || !store[entryId]) return store;
  return {
    ...store,
    [entryId]: {
      ...store[entryId],
      resolved: Boolean(resolved),
    },
  };
}

export function buildUnifiedErrorList({
  errorStore = {},
  glossaryStatus = {},
  glossary = [],
  lessonRelations = {},
  includeResolved = false,
  sourceFilter = 'ALL',
  sortBy = 'missCount', // 'missCount' | 'recent'
}) {
  const { glossaryToLesson } = buildReverseLessonMap(lessonRelations);
  const map = new Map();

  for (const entry of Object.values(errorStore || {})) {
    if (!entry || !entry.id) continue;
    map.set(entry.id, entry);
  }

  // Merge active 'review' (Mơ hồ) flashcards from glossaryStatus cleanly
  for (const term of glossary) {
    if (glossaryStatus?.[term.id] === 'review') {
      const id = `flashcard:${term.id}`;
      const existing = map.get(id);
      map.set(id, {
        id,
        source: 'flashcard',
        refId: term.id,
        title: term.term,
        context: `Flashcard ${term.gradeLabel || `Lớp ${term.grade}`} • Đang gắn nhãn Mơ hồ`,
        expectedAnswer: term.plainMeaning || term.definition,
        lastWrongInput: existing?.lastWrongInput || '',
        lessonId: glossaryToLesson.get(term.id) || null,
        examId: null,
        grade: term.grade,
        missCount: existing?.missCount || 1,
        resolved: false,
        firstMissedAt: existing?.firstMissedAt || 0,
        lastMissedAt: existing?.lastMissedAt || 0,
      });
    }
  }

  return [...map.values()]
    .filter((item) => {
      if (!includeResolved && item.resolved) return false;
      if (sourceFilter !== 'ALL' && item.source !== sourceFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') {
        return (b.lastMissedAt || 0) - (a.lastMissedAt || 0) || (b.missCount || 0) - (a.missCount || 0);
      }
      return (b.missCount || 0) - (a.missCount || 0) || (b.lastMissedAt || 0) - (a.lastMissedAt || 0);
    });
}
