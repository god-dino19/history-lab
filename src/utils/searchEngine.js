// Pure Instant Vietnamese Diacritic-Insensitive Global Search Engine
// Ranked by: exact title/code -> title match -> keyword/alias match -> body match.

import { normalizeForMatch, stripVietnameseDiacritics } from './baremEngine.js';

function prep(text = '') {
  const norm = normalizeForMatch(text, { expandAbbreviations: false });
  return {
    norm,
    ascii: stripVietnameseDiacritics(norm),
  };
}

export function buildSearchIndex({
  microLessons = [],
  glossary = [],
  timeline = [],
  comparisons = [],
  examBank = [],
} = {}) {
  const items = [];

  // Quick utility jumps (Error Notebook, Print Pack, Strategy)
  items.push(
    {
      uid: 'action:errors',
      kind: 'errors',
      id: 'errors',
      badge: 'Công cụ • Điểm yếu',
      title: 'Sổ tay Lỗi hay nhầm (Error Notebook)',
      subtitle: 'Tổng hợp từ khóa Barem hụt, mốc Cloze sai và thuật ngữ Mơ hồ để ôn dứt điểm',
      _title: prep('Sổ tay Lỗi hay nhầm Error Notebook'),
      _keywords: prep('lỗi sai hay nhầm ôn lỗi barem hụt mơ hồ'),
      _body: prep('sổ tay lỗi tổng hợp điểm yếu lịch sử ôn lại toàn bộ lỗi'),
    },
    {
      uid: 'action:print',
      kind: 'print',
      id: 'print',
      badge: 'Công cụ • A4 PDF',
      title: 'Bản in A4 Tờ phao, Ma trận & Sổ tay lỗi',
      subtitle: 'Tối ưu khổ giấy A4 đen trắng — không tốn mực, đọc lướt đêm trước ngày thi',
      _title: prep('Bản in A4 Tờ phao Ma trận Sổ tay lỗi PDF'),
      _keywords: prep('in ấn print pdf a4 tờ phao đêm trước thi'),
      _body: prep('bản in tờ phao tổng hợp ma trận so sánh sổ tay lỗi mốc năm'),
    },
    {
      uid: 'action:strategy',
      kind: 'strategy',
      id: 'strategy',
      badge: 'Công cụ • Phòng thi',
      title: 'Sổ tay Chiến thuật, UI/UX Giấy thi & Chống dính chữ',
      subtitle: 'Khối 3 tầng, 4 khuôn mẫu dàn ý, quy tắc trình bày chữ tay và 3 ý liên hệ vạn năng',
      _title: prep('Sổ tay Chiến thuật UI UX Giấy thi chống dính chữ'),
      _keywords: prep('chiến thuật trình bày chữ xấu viết tay 3 tầng liên hệ'),
      _body: prep('quy tắc trình bày giấy thi chống dính nét mở bài thân bài kết bài'),
    },
  );

  for (const l of microLessons) {
    const kwText = [
      l.code,
      `bài ${l.code}`,
      `lớp ${l.grade}`,
      ...(l.step4BaremTraps?.keywords || []),
    ].join(' ');
    const bodyText = [
      l.topicTitle,
      l.oneLineHook,
      l.memoryFormula,
      ...(l.cheatSheet?.corePoints || []),
      l.step1Overview,
    ].join(' ');

    items.push({
      uid: `lesson:${l.id}`,
      kind: 'lesson',
      id: l.id,
      grade: l.grade,
      badge: `Bài ${l.code} • Lớp ${l.grade}`,
      title: l.title,
      subtitle: l.oneLineHook || l.topicTitle,
      _title: prep(`${l.code} ${l.title}`),
      _keywords: prep(kwText),
      _body: prep(bodyText),
    });
  }

  for (const e of examBank) {
    const kwText = [`đề ${e.number}`, `câu ${e.number}`, e.type, ...(e.requiredKeywords || [])].join(' ');
    const bodyText = [
      e.sourceExcerpt || '',
      ...(e.baremSections || []).map((s) => `${s.title} ${(s.items || []).map((it) => it.text).join(' ')}`),
    ].join(' ');

    items.push({
      uid: `exam:${e.id}`,
      kind: 'exam',
      id: e.id,
      badge: `Đề #${e.number} • ${e.maxScore}`,
      title: e.questionTask,
      subtitle: `${e.type} • ${(e.requiredKeywords || []).slice(0, 4).join(', ')}`,
      _title: prep(`đề ${e.number} câu ${e.number} ${e.questionTask}`),
      _keywords: prep(kwText),
      _body: prep(bodyText),
    });
  }

  for (const g of glossary) {
    items.push({
      uid: `glossary:${g.id}`,
      kind: 'glossary',
      id: g.id,
      grade: g.grade,
      badge: g.gradeLabel,
      title: g.term,
      subtitle: g.plainMeaning || g.definition,
      _title: prep(g.term),
      _keywords: prep(`${g.term} ${(g.aliases || []).join(' ')}`),
      _body: prep(`${g.plainMeaning || ''} ${g.definition || ''} ${g.examUsage || ''}`),
    });
  }

  for (const t of timeline) {
    items.push({
      uid: `timeline:${t.id}`,
      kind: 'timeline',
      id: t.id,
      grade: t.grade,
      badge: `${t.year} • Lớp ${t.grade}`,
      title: t.title,
      subtitle: t.memoryCue || t.summary,
      _title: prep(`${t.year} ${t.title}`),
      _keywords: prep(`${t.year} ${t.memoryCue || ''}`),
      _body: prep(`${t.summary || ''} ${t.causalChain?.action || ''} ${t.causalChain?.impact || ''}`),
    });
  }

  for (const c of comparisons) {
    const cleanTitle = c.title.replace(/^Cặp \d+:\s*/, '');
    const rowBody = (c.rows || []).map((r) => `${r.criterion} ${r.sideA} ${r.sideB}`).join(' ');
    items.push({
      uid: `compare:${c.id}`,
      kind: 'compare',
      id: c.id,
      grade: c.grade,
      badge: `Cặp #${c.number}`,
      title: cleanTitle,
      subtitle: c.quickTakeaway || c.similarities,
      _title: prep(`${c.title} ${c.headerA} ${c.headerB}`),
      _keywords: prep(`${c.headerA} ${c.headerB} ${c.quickTakeaway || ''}`),
      _body: prep(`${c.similarities || ''} ${rowBody}`),
    });
  }

  return items;
}

export function searchIndex(index = [], rawQuery = '', { limit = 24 } = {}) {
  const qNorm = normalizeForMatch(rawQuery, { expandAbbreviations: false });
  if (!qNorm) {
    return [
      ...index.filter((x) => x.kind === 'errors' || x.kind === 'print'),
      ...index.filter((x) => x.kind === 'lesson').slice(0, 4),
      ...index.filter((x) => x.kind === 'exam').slice(0, 2),
      ...index.filter((x) => x.kind === 'glossary').slice(0, 2),
      ...index.filter((x) => x.kind === 'timeline').slice(0, 2),
      ...index.filter((x) => x.kind === 'compare').slice(0, 2),
    ].slice(0, limit);
  }

  const qAscii = stripVietnameseDiacritics(qNorm);
  const termsNorm = qNorm.split(' ').filter(Boolean);
  const termsAscii = qAscii.split(' ').filter(Boolean);

  const scored = [];

  for (const item of index) {
    const combinedNorm = `${item._title.norm} ${item._keywords.norm} ${item._body.norm}`;
    const combinedAscii = `${item._title.ascii} ${item._keywords.ascii} ${item._body.ascii}`;

    const allInAscii = termsAscii.every((t) => combinedAscii.includes(t));
    if (!allInAscii) continue;

    let score = 0;

    // 1. Exact title match (accented or ascii)
    if (item._title.norm === qNorm) score += 130;
    else if (item._title.ascii === qAscii) score += 120;
    else if (item._title.norm.startsWith(qNorm)) score += 95;
    else if (item._title.ascii.startsWith(qAscii)) score += 88;
    else if (item._title.norm.includes(qNorm)) score += 82;
    else if (item._title.ascii.includes(qAscii)) score += 74;
    else if (termsNorm.every((t) => item._title.norm.includes(t))) score += 68;
    else if (termsAscii.every((t) => item._title.ascii.includes(t))) score += 60;

    // 2. Keyword / alias match
    if (item._keywords.norm.includes(qNorm)) score += 50;
    else if (item._keywords.ascii.includes(qAscii)) score += 44;
    else if (termsAscii.every((t) => item._keywords.ascii.includes(t))) score += 32;

    // 3. Body match
    if (item._body.norm.includes(qNorm)) score += 22;
    else if (item._body.ascii.includes(qAscii)) score += 18;
    else score += 10;

    // Small bonus for exact accented match across combined fields
    if (termsNorm.every((t) => combinedNorm.includes(t))) {
      score += 5;
    }

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.uid.localeCompare(b.item.uid));
  return scored.slice(0, limit).map((s) => s.item);
}
