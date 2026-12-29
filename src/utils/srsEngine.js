// Pure SM-2 Lite / Leitner Decay SRS Engine + 17-Day Sprint Priority Calculator
// 100% backward-compatible with legacy history_lab_lesson_mastery & history_lab_glossary_status keys.

import { matchesExamScope } from './scopeFilter.js';

export const EXAM_DATE_ISO = '2027-01-06';
export const SRS_STORAGE_KEY = 'history_lab_srs_v1';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

// Tight intervals tuned for a 17-day exam sprint (days): 1d -> 2d -> 4d -> 7d -> 12d
const SOLID_INTERVAL_DAYS = [1, 2, 4, 7, 12];

export function toSrsLevel(status) {
  if (status === 'solid' || status === 'mastered') return 'solid';
  if (status === 'fuzzy' || status === 'shaky' || status === 'review') return 'fuzzy';
  return 'unseen';
}

export function toLessonLegacyStatus(srsLevel) {
  const norm = toSrsLevel(srsLevel);
  if (norm === 'solid') return 'mastered';
  if (norm === 'fuzzy') return 'shaky';
  return 'unseen';
}

export function toGlossaryLegacyStatus(srsLevel) {
  const norm = toSrsLevel(srsLevel);
  if (norm === 'solid') return 'mastered';
  if (norm === 'fuzzy') return 'review';
  return 'unseen';
}

export function createDefaultSrsEntry(level = 'unseen', nowMs = Date.now()) {
  const norm = toSrsLevel(level);
  if (norm === 'solid') {
    return {
      level: 'solid',
      streak: 1,
      lapses: 0,
      lastReviewedAt: nowMs,
      nextReviewAt: nowMs + SOLID_INTERVAL_DAYS[0] * DAY_MS,
      wrongCount: 0,
    };
  }
  if (norm === 'fuzzy') {
    return {
      level: 'fuzzy',
      streak: 0,
      lapses: 1,
      lastReviewedAt: nowMs,
      nextReviewAt: nowMs + 12 * HOUR_MS,
      wrongCount: 1,
    };
  }
  return {
    level: 'unseen',
    streak: 0,
    lapses: 0,
    lastReviewedAt: null,
    nextReviewAt: null,
    wrongCount: 0,
  };
}

/**
 * Safely hydrate SRS store on top of existing legacy localStorage maps.
 * Never throws on malformed data and keeps legacy progress 100% intact.
 */
export function hydrateSrsStore({
  rawSrsStore = {},
  lessonMastery = {},
  glossaryStatus = {},
  lessons = [],
  glossary = [],
  nowMs = Date.now(),
}) {
  const safeRaw = rawSrsStore && typeof rawSrsStore === 'object' ? rawSrsStore : {};
  const next = {};

  for (const lesson of lessons) {
    const key = `lesson:${lesson.id}`;
    const existing = safeRaw[key];
    const legacyLevel = toSrsLevel(lessonMastery?.[lesson.id] || 'unseen');

    if (existing && typeof existing === 'object' && toSrsLevel(existing.level) === legacyLevel) {
      next[key] = {
        level: legacyLevel,
        streak: Number.isFinite(existing.streak) ? existing.streak : legacyLevel === 'solid' ? 1 : 0,
        lapses: Number.isFinite(existing.lapses) ? existing.lapses : 0,
        lastReviewedAt: existing.lastReviewedAt ?? null,
        nextReviewAt: existing.nextReviewAt ?? null,
        wrongCount: Number.isFinite(existing.wrongCount) ? existing.wrongCount : 0,
      };
    } else {
      next[key] = createDefaultSrsEntry(legacyLevel, nowMs);
    }
  }

  for (const term of glossary) {
    const key = `glossary:${term.id}`;
    const existing = safeRaw[key];
    const legacyLevel = toSrsLevel(glossaryStatus?.[term.id] || 'unseen');

    if (existing && typeof existing === 'object' && toSrsLevel(existing.level) === legacyLevel) {
      next[key] = {
        level: legacyLevel,
        streak: Number.isFinite(existing.streak) ? existing.streak : legacyLevel === 'solid' ? 1 : 0,
        lapses: Number.isFinite(existing.lapses) ? existing.lapses : 0,
        lastReviewedAt: existing.lastReviewedAt ?? null,
        nextReviewAt: existing.nextReviewAt ?? null,
        wrongCount: Number.isFinite(existing.wrongCount) ? existing.wrongCount : 0,
      };
    } else {
      next[key] = createDefaultSrsEntry(legacyLevel, nowMs);
    }
  }

  return next;
}

/**
 * SM-2 Lite / Leitner update for a single review outcome.
 */
export function recordSrsReview(prevEntry, outcome, nowMs = Date.now()) {
  const prev = prevEntry && typeof prevEntry === 'object' ? prevEntry : createDefaultSrsEntry('unseen', nowMs);
  const nextLevel = toSrsLevel(outcome);

  if (nextLevel === 'solid') {
    const nextStreak = (prev.streak || 0) + 1;
    const intervalIdx = Math.min(nextStreak - 1, SOLID_INTERVAL_DAYS.length - 1);
    const intervalDays = SOLID_INTERVAL_DAYS[intervalIdx];
    return {
      level: 'solid',
      streak: nextStreak,
      lapses: prev.lapses || 0,
      lastReviewedAt: nowMs,
      nextReviewAt: nowMs + intervalDays * DAY_MS,
      wrongCount: prev.wrongCount || 0,
    };
  }

  if (nextLevel === 'fuzzy') {
    return {
      level: 'fuzzy',
      streak: 0,
      lapses: (prev.lapses || 0) + 1,
      lastReviewedAt: nowMs,
      nextReviewAt: nowMs + 12 * HOUR_MS,
      wrongCount: (prev.wrongCount || 0) + 1,
    };
  }

  // 'unseen' / reset or failed completely
  const wasSeen = prev.lastReviewedAt !== null && prev.level !== 'unseen';
  return {
    level: 'unseen',
    streak: 0,
    lapses: wasSeen ? (prev.lapses || 0) + 1 : prev.lapses || 0,
    lastReviewedAt: wasSeen ? nowMs : null,
    nextReviewAt: wasSeen ? nowMs + 4 * HOUR_MS : null,
    wrongCount: wasSeen ? (prev.wrongCount || 0) + 1 : prev.wrongCount || 0,
  };
}

export function isSrsItemDue(entry, nowMs = Date.now()) {
  if (!entry || entry.level === 'unseen') return false;
  if (entry.level === 'fuzzy') {
    return entry.nextReviewAt === null || entry.nextReviewAt <= nowMs;
  }
  return typeof entry.nextReviewAt === 'number' && entry.nextReviewAt <= nowMs;
}

/**
 * Deterministic daily priority scorer combining:
 * 1) Due-for-review urgency
 * 2) Fuzzy weakness + wrongCount
 * 3) Selected exam tier weight (CAP_TRUONG / CAP_CUM / CAP_TINH)
 * 4) Grade 11 core bonus
 */
export function computeItemPriority(
  item,
  srsEntry,
  { level = 'CAP_TRUONG', examScope = 'ALL', hasCapTinhExam = false, hasComparison = false, nowMs = Date.now() } = {},
) {
  const entry = srsEntry || createDefaultSrsEntry('unseen', nowMs);
  let score = 0;

  // 1. Due urgency
  const isDue = isSrsItemDue(entry, nowMs);
  if (isDue) {
    const overdueHours = entry.nextReviewAt ? Math.max(0, (nowMs - entry.nextReviewAt) / HOUR_MS) : 0;
    score += 45 + Math.min(25, Math.floor(overdueHours / 4));
  }

  // 2. Mastery state weakness
  if (entry.level === 'fuzzy') {
    score += 38 + Math.min(20, (entry.wrongCount || 0) * 4);
  } else if (entry.level === 'unseen') {
    score += 24;
  } else {
    // Solid and not yet due
    score += 2;
  }

  // 3. Exam tier & grade weighting (scaled down for already-solid, not-yet-due items so unseen items always rank higher)
  const isFreshSolid = entry.level === 'solid' && !isDue;
  let contextBonus = 0;

  if (level === 'CAP_TRUONG') {
    if (item.grade === '11' || item.grade === '12') contextBonus += 10;
  } else if (level === 'CAP_CUM') {
    if (hasComparison) contextBonus += 12;
    if (item.grade === '11' || item.grade === '12') contextBonus += 8;
  } else if (level === 'CAP_TINH') {
    if (hasCapTinhExam) contextBonus += 16;
    if (hasComparison) contextBonus += 8;
  }

  // 4. Lớp 11 HSG core bonus
  if (item.grade === '11') {
    contextBonus += 12;
  } else if (item.grade === '12') {
    contextBonus += 6;
  }

  // 5. Active scope alignment bonus
  if (examScope && examScope !== 'ALL' && matchesExamScope(item, examScope)) {
    contextBonus += examScope === 'TRUONG_0601' || examScope === 'CUM_2702' ? 14 : 8;
  }

  score += isFreshSolid ? Math.round(contextBonus * 0.25) : contextBonus;

  return Math.round(score);
}

/**
 * Parse YYYY-MM-DD as local calendar midnight to avoid timezone off-by-one shifts.
 */
function parseLocalMidnight(dateInput) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    const [y, m, d] = dateInput.split('-').map(Number);
    return new Date(y, m - 1, d).getTime();
  }
  const dt = new Date(dateInput);
  return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
}

export function getExamCountdown(nowInput = Date.now(), examDateIso = EXAM_DATE_ISO) {
  const todayStart = parseLocalMidnight(nowInput);
  const examStart = parseLocalMidnight(examDateIso);
  const diffDays = Math.round((examStart - todayStart) / DAY_MS);

  const [y, m, d] = examDateIso.split('-');
  const examDateLabel = `${d}/${m}/${y}`;

  return {
    daysUntilExam: Math.max(0, diffDays),
    fullStudyDaysLeft: Math.max(0, diffDays > 17 ? 17 : diffDays),
    rawDiffDays: diffDays,
    examDateIso,
    examDateLabel,
    isExamDay: diffDays === 0,
    isPast: diffDays < 0,
  };
}

export function computeReadinessMetrics({ lessons = [], glossary = [], srsStore = {}, nowMs = Date.now() }) {
  let lessonSolid = 0;
  let lessonFuzzy = 0;
  let lessonDue = 0;

  for (const l of lessons) {
    const entry = srsStore[`lesson:${l.id}`] || createDefaultSrsEntry('unseen', nowMs);
    if (entry.level === 'solid') lessonSolid += 1;
    else if (entry.level === 'fuzzy') lessonFuzzy += 1;
    if (isSrsItemDue(entry, nowMs)) lessonDue += 1;
  }

  let glossarySolid = 0;
  let glossaryFuzzy = 0;
  let glossaryDue = 0;

  for (const g of glossary) {
    const entry = srsStore[`glossary:${g.id}`] || createDefaultSrsEntry('unseen', nowMs);
    if (entry.level === 'solid') glossarySolid += 1;
    else if (entry.level === 'fuzzy') glossaryFuzzy += 1;
    if (isSrsItemDue(entry, nowMs)) glossaryDue += 1;
  }

  const totalItems = lessons.length + glossary.length;
  const solidCount = lessonSolid + glossarySolid;
  const fuzzyCount = lessonFuzzy + glossaryFuzzy;
  const unseenCount = Math.max(0, totalItems - solidCount - fuzzyCount);
  const dueCount = lessonDue + glossaryDue;
  const readinessPercent = totalItems > 0 ? Math.round((solidCount / totalItems) * 100) : 0;

  return {
    totalItems,
    solidCount,
    fuzzyCount,
    unseenCount,
    dueCount,
    readinessPercent,
    lessonSolid,
    lessonFuzzy,
    lessonTotal: lessons.length,
    glossarySolid,
    glossaryFuzzy,
    glossaryTotal: glossary.length,
  };
}

/**
 * Build a deterministic 15-min or 45-min daily sprint queue from real lessons, flashcards & essays.
 */
export function buildDailySprintQueue({
  lessons = [],
  glossary = [],
  exams = [],
  lessonRelations = {},
  srsStore = {},
  level = 'CAP_TRUONG',
  examScope = 'ALL',
  mode = '45m',
  nowMs = Date.now(),
}) {
  const examById = new Map(exams.map((e) => [e.id, e]));
  const isStrictExamScope = examScope === 'TRUONG_0601' || examScope === 'CUM_2702';
  const lessonPool = isStrictExamScope ? lessons.filter((l) => matchesExamScope(l, examScope)) : lessons;
  const glossaryPool = isStrictExamScope ? glossary.filter((g) => matchesExamScope(g, examScope)) : glossary;
  const examPool = isStrictExamScope ? exams.filter((e) => matchesExamScope(e, examScope)) : exams;

  const scoredLessons = (lessonPool.length > 0 ? lessonPool : lessons)
    .map((l) => {
      const entry = srsStore[`lesson:${l.id}`] || createDefaultSrsEntry('unseen', nowMs);
      const rel = lessonRelations[l.id] || {};
      const hasCapTinhExam = (rel.examIds || []).some((eid) => examById.get(eid)?.level === 'CAP_TINH');
      const hasComparison = (rel.comparisonIds || []).length > 0;
      const priority = computeItemPriority(l, entry, {
        level,
        examScope,
        hasCapTinhExam,
        hasComparison,
        nowMs,
      });
      const isDue = isSrsItemDue(entry, nowMs);
      const reason = isDue
        ? 'Đến hạn ôn SRS'
        : entry.level === 'fuzzy'
          ? 'Đang mơ hồ'
          : entry.level === 'unseen'
            ? l.grade === '11'
              ? 'Chưa học • Trọng tâm L11'
              : 'Chưa học'
            : 'Củng cố nhanh';

      return {
        kind: 'lesson',
        id: l.id,
        code: `Bài ${l.code}`,
        title: l.title,
        grade: l.grade,
        order: l.order || 999,
        estimatedMinutes: mode === '15m' ? 5 : Math.min(9, l.estimatedMinutes || 8),
        srsLevel: entry.level,
        isDue,
        priority,
        reason,
      };
    })
    .sort((a, b) => b.priority - a.priority || a.order - b.order);

  const scoredGlossary = (glossaryPool.length > 0 ? glossaryPool : glossary)
    .map((g, idx) => {
      const entry = srsStore[`glossary:${g.id}`] || createDefaultSrsEntry('unseen', nowMs);
      const priority = computeItemPriority(g, entry, {
        level,
        examScope,
        nowMs,
      });
      const isDue = isSrsItemDue(entry, nowMs);
      const reason = isDue
        ? 'Thẻ đến hạn SRS'
        : entry.level === 'fuzzy'
          ? 'Thuật ngữ mơ hồ'
          : 'Ôn nhanh thuật ngữ';
      return {
        kind: 'glossary',
        id: g.id,
        code: g.gradeLabel || `Lớp ${g.grade}`,
        title: g.term,
        grade: g.grade,
        order: idx,
        estimatedMinutes: 3,
        srsLevel: entry.level,
        isDue,
        priority,
        reason,
      };
    })
    .sort((a, b) => b.priority - a.priority || a.order - b.order);

  if (mode === '15m') {
    const topLessons = scoredLessons.slice(0, 2);
    const topCard = scoredGlossary.slice(0, 1);
    const queue = [...topLessons, ...topCard].sort((a, b) => b.priority - a.priority);
    return {
      mode: '15m',
      totalMinutes: queue.reduce((sum, x) => sum + x.estimatedMinutes, 0),
      items: queue,
    };
  }

  // 45m Sprint: 3 top lessons + 2 top glossary cards + 1 linked essay matching active tier
  const topLessons = scoredLessons.slice(0, 3);
  const topCards = scoredGlossary.slice(0, 2);

  // Pick a relevant essay linked to the #1 priority lesson or matching active exam tier
  const primaryLessonRel = topLessons[0] ? lessonRelations[topLessons[0].id] : null;
  let pickedExam = null;
  if (primaryLessonRel?.examIds?.length) {
    const candidateExams = primaryLessonRel.examIds
      .map((eid) => examById.get(eid))
      .filter((e) => e && (!isStrictExamScope || matchesExamScope(e, examScope)));
    pickedExam = candidateExams.find((e) => e.level === level) || candidateExams[0] || null;
  }
  const activeExams = examPool.length > 0 ? examPool : exams;
  if (!pickedExam) {
    pickedExam = activeExams.find((e) => e.level === level) || activeExams[0] || null;
  }

  const queue = [...topLessons, ...topCards];
  if (pickedExam) {
    queue.push({
      kind: 'exam',
      id: pickedExam.id,
      code: `Đề #${pickedExam.number}`,
      title: pickedExam.questionTask,
      grade: topLessons[0]?.grade || '11',
      order: pickedExam.number,
      estimatedMinutes: 15,
      srsLevel: 'unseen',
      isDue: false,
      priority: (topLessons[0]?.priority || 40) - 1,
      reason: `Lập dàn ý thực chiến (${pickedExam.type})`,
    });
  }

  return {
    mode: '45m',
    totalMinutes: queue.reduce((sum, x) => sum + x.estimatedMinutes, 0),
    items: queue,
  };
}
