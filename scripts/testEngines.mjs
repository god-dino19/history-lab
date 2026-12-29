import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  buildMTKOutliner,
  classifyExamType,
  matchKeywordInText,
  normalizeForMatch,
  scanExamDraft,
} from '../src/utils/baremEngine.js';
import {
  buildDailySprintQueue,
  computeItemPriority,
  computeReadinessMetrics,
  EXAM_DATE_ISO,
  getExamCountdown,
  hydrateSrsStore,
  recordSrsReview,
} from '../src/utils/srsEngine.js';
import {
  buildUnifiedErrorList,
  evaluateClozeTypedAnswer,
  evaluateTimelineOrder,
  generateClozeDrills,
  generateTimelineOrderingRound,
  markErrorResolved,
  parseTimelineYearSpan,
  recordErrorEntry,
} from '../src/utils/drillGenerator.js';
import { buildSearchIndex, searchIndex } from '../src/utils/searchEngine.js';
import { matchesExamScope } from '../src/utils/scopeFilter.js';

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const loadJson = (name) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8'));

const microLessons = loadJson('microLessons.json');
const glossary = loadJson('glossary.json');
const timeline = loadJson('timeline.json');
const comparisons = loadJson('comparisons.json');
const examBank = loadJson('examBank.json');
const lessonRelations = loadJson('lessonRelations.json');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err.message}`);
    process.exitCode = 1;
  }
}

console.log('\n=== 1. baremEngine Tests ===');

test('normalizeForMatch handles NFC/NFD and old/new Vietnamese tones without corrupting closed syllables', () => {
  const nfc = 'Hòa bình, tọa đàm, thủy quân, ký hiệp ước, quý tộc mới, học sinh toàn quốc'.normalize('NFC');
  const nfd = 'Hoà bình, toạ đàm, thuỷ quân, kí hiệp ước, quí tộc mới, hs toàn quốc'.normalize('NFD');
  assert.equal(normalizeForMatch(nfc), normalizeForMatch(nfd));
  assert.ok(normalizeForMatch('toàn quốc, lính kính, lịch sử').includes('toàn'));
  assert.ok(normalizeForMatch('toàn quốc, lính kính, lịch sử').includes('lính'));
  assert.ok(normalizeForMatch('toàn quốc, lính kính, lịch sử').includes('kính'));
  assert.equal(normalizeForMatch('Quy chế Hồi tị'), normalizeForMatch('Quy chế Hồi tỵ'));
});

test('matchKeywordInText STRICTLY rejects wrong years and wrong numbers (1946 NEVER matches 1945)', () => {
  assert.equal(matchKeywordInText('Cách mạng tháng Tám năm 1946 thành công', '1945').matched, false);
  assert.equal(matchKeywordInText('Cách mạng tháng Tám năm 1945 thành công', '1945').matched, true);
  assert.equal(matchKeywordInText('Chiến thắng Bạch Đằng năm 939 mở ra độc lập', 'Bạch Đằng năm 938').matched, false);
  assert.equal(matchKeywordInText('Chiến thắng Bạch Đằng (938) mở ra độc lập', 'Bạch Đằng năm 938').matched, true);
  assert.equal(matchKeywordInText('Công ước UNCLOS 1983 quy định vùng biển', 'UNCLOS 1982').matched, false);
  assert.equal(matchKeywordInText('Công ước Luật biển 1982 quy định vùng biển', 'UNCLOS 1982').matched, true);
  assert.equal(matchKeywordInText('Lê Thánh Tông chia 12 Đạo thừa tuyên', '13 Đạo thừa tuyên').matched, false);
  assert.equal(matchKeywordInText('Minh Mạng chia cả nước thành 29 tỉnh', '30 tỉnh').matched, false);
  assert.equal(
    matchKeywordInText('Việt Nam có 15 Đối tác Chiến lược Toàn diện', '16 Đối tác Chiến lược Toàn diện').matched,
    false,
  );
  assert.equal(
    matchKeywordInText('Việt Nam có 16 Đối tác Chiến lược Toàn diện', '16 Đối tác Chiến lược Toàn diện').matched,
    true,
  );
});

test('matchKeywordInText matches curated aliases and realistic Vietnamese student paraphrases', () => {
  assert.equal(matchKeywordInText('Cách mạng công nghiệp 4.0 dùng AI, IoT và Big Data', 'Trí tuệ nhân tạo').matched, true);
  assert.equal(matchKeywordInText('Cách mạng công nghiệp 4.0 dùng AI, IoT và Big Data', 'Internet vạn vật').matched, true);
  assert.equal(matchKeywordInText('Cách mạng công nghiệp 4.0 dùng AI, IoT và Big Data', 'Dữ liệu lớn').matched, true);
  assert.equal(matchKeywordInText('Bộ Chính trị ban hành NQ 57 đặt mục tiêu 30% GDP', 'Nghị quyết 57-NQ/TW').matched, true);
  assert.equal(matchKeywordInText('Nhà nước áp dụng luật hồi tị để chống bè phái', 'quy chế Hồi tỵ').matched, true);
  assert.equal(matchKeywordInText('Vùng EEZ 200 hải lý thuộc quyền chủ quyền', 'Vùng đặc quyền kinh tế').matched, true);
  assert.equal(matchKeywordInText('Lê Lợi thể hiện tư tưởng nhân nghĩa giữ hòa hiếu', 'tư tưởng nhân đạo chiến lược').matched, true);
  assert.equal(matchKeywordInText('Đại hội 6 mở ra công cuộc đổi mới toàn diện', 'Đại hội VI').matched, true);
  assert.equal(matchKeywordInText('Đông Ti-mo gia nhập ASEAN', 'Timor-Leste').matched, true);
});

test('scanExamDraft returns 0 band for empty draft and >= 85% coverage when fed each exam barem text', () => {
  for (const exam of examBank) {
    const emptyScan = scanExamDraft(exam, '');
    assert.equal(emptyScan.matchedCount, 0);
    assert.equal(emptyScan.estimatedBand, 0);
    assert.equal(emptyScan.linkedLessonId, exam.lessonIds[0]);

    const baremText = exam.baremSections
      .map((s) => `${s.title}: ${s.items.map((i) => i.text).join(' ')}`)
      .join('\n');
    const fullScan = scanExamDraft(exam, baremText);
    assert.ok(
      fullScan.percent >= 85,
      `Exam ${exam.id} barem self-scan too low: ${fullScan.percent}% (missing: ${fullScan.missing.map((m) => m.keyword).join(', ')})`,
    );
    assert.ok(fullScan.estimatedBand >= 7 && fullScan.estimatedBand <= 10);

    const cat = classifyExamType(exam);
    assert.ok(['analysis', 'compare', 'evaluation', 'connection'].includes(cat.code));
    const mtk = buildMTKOutliner(exam);
    assert.equal(mtk.body.sections.length, exam.baremSections.length);
  }
});

console.log('\n=== 2. srsEngine Tests ===');

test('hydrateSrsStore cleanly migrates legacy localStorage keys and survives malformed inputs', () => {
  const now = new Date('2026-12-20T09:00:00+07:00').getTime();
  const hydrated = hydrateSrsStore({
    rawSrsStore: null,
    lessonMastery: { 'lesson-11-1': 'mastered', 'lesson-11-2': 'shaky' },
    glossaryStatus: { 'term-10': 'review', 'term-11': 'mastered' },
    lessons: microLessons,
    glossary,
    nowMs: now,
  });
  assert.equal(hydrated['lesson:lesson-11-1'].level, 'solid');
  assert.equal(hydrated['lesson:lesson-11-2'].level, 'fuzzy');
  assert.equal(hydrated['lesson:lesson-11-3'].level, 'unseen');
  assert.equal(hydrated['glossary:term-10'].level, 'fuzzy');
  assert.equal(hydrated['glossary:term-11'].level, 'solid');
});

test('recordSrsReview advances SM-2 Lite intervals on solid and resets on fuzzy', () => {
  const t0 = new Date('2026-12-20T08:00:00+07:00').getTime();
  const DAY = 24 * 60 * 60 * 1000;
  const r1 = recordSrsReview(null, 'solid', t0);
  assert.equal(r1.streak, 1);
  assert.equal(r1.nextReviewAt, t0 + 1 * DAY);

  const r2 = recordSrsReview(r1, 'solid', t0 + DAY);
  assert.equal(r2.streak, 2);
  assert.equal(r2.nextReviewAt, t0 + 3 * DAY); // +2d

  const r3 = recordSrsReview(r2, 'solid', t0 + 3 * DAY);
  assert.equal(r3.streak, 3);
  assert.equal(r3.nextReviewAt, t0 + 7 * DAY); // +4d

  const lapse = recordSrsReview(r3, 'fuzzy', t0 + 7 * DAY);
  assert.equal(lapse.level, 'fuzzy');
  assert.equal(lapse.streak, 0);
  assert.equal(lapse.lapses, 1);
  assert.equal(lapse.nextReviewAt, t0 + 7 * DAY + 12 * 60 * 60 * 1000);
});

test('computeItemPriority ranks due > fuzzy > unseen L11 > unseen L10 > solid non-due', () => {
  const now = new Date('2026-12-22T10:00:00+07:00').getTime();
  const dueSolid = computeItemPriority(
    { grade: '11' },
    { level: 'solid', nextReviewAt: now - 3600_000, wrongCount: 0 },
    { level: 'CAP_TRUONG', nowMs: now },
  );
  const fuzzy = computeItemPriority(
    { grade: '11' },
    { level: 'fuzzy', nextReviewAt: now + 3600_000, wrongCount: 1 },
    { level: 'CAP_TRUONG', nowMs: now },
  );
  const unseen11 = computeItemPriority(
    { grade: '11' },
    { level: 'unseen', nextReviewAt: null, wrongCount: 0 },
    { level: 'CAP_TRUONG', nowMs: now },
  );
  const unseen10 = computeItemPriority(
    { grade: '10' },
    { level: 'unseen', nextReviewAt: null, wrongCount: 0 },
    { level: 'CAP_TRUONG', nowMs: now },
  );
  const solidFresh = computeItemPriority(
    { grade: '11' },
    { level: 'solid', nextReviewAt: now + 86400_000 * 3, wrongCount: 0 },
    { level: 'CAP_TRUONG', nowMs: now },
  );
  assert.ok(dueSolid > unseen11);
  assert.ok(fuzzy > unseen11);
  assert.ok(unseen11 > unseen10);
  assert.ok(unseen10 > solidFresh);
});

test('getExamCountdown targets 2027-01-06 accurately and buildDailySprintQueue populates 15m/45m queues', () => {
  assert.equal(EXAM_DATE_ISO, '2027-01-06');
  assert.equal(getExamCountdown('2026-12-20').daysUntilExam, 17);
  assert.equal(getExamCountdown('2027-01-05').daysUntilExam, 1);
  assert.equal(getExamCountdown('2027-01-06').daysUntilExam, 0);
  assert.equal(getExamCountdown('2027-01-06').isExamDay, true);

  const now = new Date('2026-12-20T09:00:00+07:00').getTime();
  const srsStore = hydrateSrsStore({
    lessonMastery: { 'lesson-11-1': 'mastered', 'lesson-11-4': 'shaky' },
    glossaryStatus: { 'term-19': 'review' },
    lessons: microLessons,
    glossary,
    nowMs: now,
  });
  const metrics = computeReadinessMetrics({ lessons: microLessons, glossary, srsStore, nowMs: now });
  assert.equal(metrics.totalItems, microLessons.length + glossary.length);
  assert.equal(metrics.solidCount, 1);
  assert.equal(metrics.fuzzyCount, 2);

  const q15 = buildDailySprintQueue({
    lessons: microLessons,
    glossary,
    exams: examBank,
    lessonRelations,
    srsStore,
    level: 'CAP_CUM',
    examScope: '11',
    mode: '15m',
    nowMs: now,
  });
  const q45 = buildDailySprintQueue({
    lessons: microLessons,
    glossary,
    exams: examBank,
    lessonRelations,
    srsStore,
    level: 'CAP_TINH',
    examScope: 'ALL',
    mode: '45m',
    nowMs: now,
  });
  assert.equal(q15.items.length, 3);
  assert.equal(q45.items.length, 6);
  assert.equal(q15.items[0].id, 'lesson-11-4'); // shaky Grade 11 lesson bubbles to #1
});

console.log('\n=== 3. drillGenerator & Error Notebook Tests ===');

test('generateClozeDrills produces valid, duplicate-free questions across all grades', () => {
  for (const gradeFilter of ['ALL', 'TRUONG_0601', 'CUM_2702', '11', '12', '10']) {
    const drills = generateClozeDrills({
      timeline,
      glossary,
      lessonRelations,
      gradeFilter,
      limit: 15,
      seed: 42,
    });
    assert.ok(drills.length >= 6, `Expected >= 6 cloze drills for scope ${gradeFilter}`);
    const ids = new Set();
    for (const d of drills) {
      assert.ok(!ids.has(d.id), `Duplicate cloze id ${d.id}`);
      ids.add(d.id);
      assert.ok(d.prompt.trim().length > 10);
      assert.equal(d.options.length, 4);
      assert.equal(new Set(d.options).size, 4, `Duplicate options in ${d.id}`);
      assert.ok(d.options.includes(d.answer), `Missing answer in options for ${d.id}`);
      assert.ok(d.lessonId, `Missing lessonId mapping for ${d.id}`);
    }
  }
});

test('evaluateClozeTypedAnswer grades exact years strictly and accepts Vietnamese term variants', () => {
  const tlDrill = { kind: 'timeline-year', answer: '28/07/1995' };
  assert.equal(evaluateClozeTypedAnswer(tlDrill, '28/07/1995'), true);
  assert.equal(evaluateClozeTypedAnswer(tlDrill, '1995'), true);
  assert.equal(evaluateClozeTypedAnswer(tlDrill, '1994'), false);
  assert.equal(evaluateClozeTypedAnswer(tlDrill, '1996'), false);

  const glDrill = {
    kind: 'glossary-term',
    answer: 'Quy chế "Hồi tỵ"',
    acceptedAnswers: ['Quy chế "Hồi tỵ"', 'Quy chế Hồi tỵ', 'hồi tỵ', 'quy chế hồi tỵ'],
  };
  assert.equal(evaluateClozeTypedAnswer(glDrill, 'hoi ty'), true);
  assert.equal(evaluateClozeTypedAnswer(glDrill, 'Quy chế hồi tị'), true);
  assert.equal(evaluateClozeTypedAnswer(glDrill, 'Vườn không nhà trống'), false);
});

test('generateTimelineOrderingRound guarantees strictly non-overlapping events across 12 seeds', () => {
  for (let seed = 1; seed <= 12; seed += 1) {
    const round = generateTimelineOrderingRound({
      timeline,
      lessonRelations,
      mode: seed % 2 === 0 ? 'sync' : 'grade',
      gradeFilter: 'ALL',
      count: 5,
      seed,
    });
    assert.equal(round.cards.length, 5);
    assert.equal(round.correctOrder.length, 5);
    // Initial cards must not already be sorted
    const alreadySorted = round.cards.every((c, idx) => c.id === round.correctIds[idx]);
    assert.equal(alreadySorted, false, `Seed ${seed} returned pre-sorted cards`);

    // Verify strictly non-overlapping chronological order
    for (let i = 1; i < round.correctOrder.length; i += 1) {
      const prevSpan = parseTimelineYearSpan(round.correctOrder[i - 1].year);
      const currSpan = parseTimelineYearSpan(round.correctOrder[i].year);
      assert.ok(
        prevSpan.endYear < currSpan.startYear ||
          (prevSpan.startYear === currSpan.startYear && prevSpan.monthHint < currSpan.monthHint),
        `Overlapping pair in seed ${seed}: ${prevSpan.raw} vs ${currSpan.raw}`,
      );
    }

    // Sync mode should include both VN and TG events
    if (round.mode === 'sync') {
      const scopes = new Set(round.cards.map((c) => c.scope));
      assert.ok(scopes.has('VN') && scopes.has('TG'), `Sync mode seed ${seed} did not mix VN and TG`);
    }

    // Perfect vs swapped evaluation
    const perfectEval = evaluateTimelineOrder(round.correctIds, round.correctOrder);
    assert.equal(perfectEval.isPerfect, true);
    const swapped = [round.correctIds[1], round.correctIds[0], ...round.correctIds.slice(2)];
    const wrongEval = evaluateTimelineOrder(swapped, round.correctOrder);
    assert.equal(wrongEval.isPerfect, false);
    assert.equal(wrongEval.correctPositions, 3);
  }
});

test('Error Notebook deduplicates, increments missCount, resolves, and merges fuzzy flashcards', () => {
  let store = {};
  store = recordErrorEntry(
    store,
    { source: 'barem', refId: 'exam-8::UNCLOS 1982', title: 'UNCLOS 1982', lessonId: 'lesson-11-6' },
    1000,
  );
  store = recordErrorEntry(
    store,
    { source: 'barem', refId: 'exam-8::UNCLOS 1982', title: 'UNCLOS 1982', lessonId: 'lesson-11-6' },
    2000,
  );
  assert.equal(Object.keys(store).length, 1);
  assert.equal(store['barem:exam-8::UNCLOS 1982'].missCount, 2);

  const list = buildUnifiedErrorList({
    errorStore: store,
    glossaryStatus: { 'term-22': 'review' },
    glossary,
    lessonRelations,
  });
  assert.equal(list.length, 2);
  assert.equal(list[0].id, 'barem:exam-8::UNCLOS 1982'); // sorted by missCount desc

  store = markErrorResolved(store, 'barem:exam-8::UNCLOS 1982', true);
  const activeOnly = buildUnifiedErrorList({
    errorStore: store,
    glossaryStatus: { 'term-22': 'review' },
    glossary,
    lessonRelations,
    includeResolved: false,
  });
  assert.equal(activeOnly.length, 1);
  assert.equal(activeOnly[0].source, 'flashcard');
});

console.log('\n=== 4. searchEngine Tests ===');

test('searchIndex handles Vietnamese diacritic-insensitive queries and ranks titles first', () => {
  const index = buildSearchIndex({ microLessons, glossary, timeline, comparisons, examBank });

  const coldWar = searchIndex(index, 'chien tranh lanh');
  assert.ok(coldWar.length > 0);
  assert.ok(
    coldWar.slice(0, 3).some((r) => r.title.toLowerCase().includes('chiến tranh lạnh')),
    'Top 3 results for "chien tranh lanh" must include Chiến tranh lạnh',
  );

  const dbp = searchIndex(index, 'dien bien phu');
  assert.ok(dbp.length > 0);
  assert.ok(
    dbp.slice(0, 3).some((r) => r.title.toLowerCase().includes('điện biên phủ')),
    'Top 3 results for "dien bien phu" must include Điện Biên Phủ',
  );

  const hoiTy = searchIndex(index, 'hoi ty');
  assert.ok(hoiTy.length > 0);
  assert.equal(hoiTy[0].kind, 'glossary');
  assert.ok(hoiTy[0].title.includes('Hồi tỵ'));

  const errorJump = searchIndex(index, 'so tay loi');
  assert.ok(errorJump.some((r) => r.kind === 'errors'));

  const printJump = searchIndex(index, 'in a4');
  assert.ok(printJump.some((r) => r.kind === 'print'));
});

test('examScope tags filter TRUONG_0601 (Bài 1,2,7,8), CUM_2702 (Bài 1..6) and Full 11 (Bài 1..13 + 40 exams) accurately', () => {
  const truongLessons = microLessons.filter((l) => matchesExamScope(l, 'TRUONG_0601')).map((l) => l.code);
  assert.deepEqual(truongLessons, ['11.1', '11.2', '11.7', '11.8']);

  const cumLessons = microLessons.filter((l) => matchesExamScope(l, 'CUM_2702')).map((l) => l.code);
  assert.deepEqual(cumLessons, ['11.1', '11.2', '11.3', '11.4', '11.5', '11.6']);

  const full11Lessons = microLessons.filter((l) => matchesExamScope(l, '11'));
  assert.equal(full11Lessons.length, 13);

  const truongExams = examBank.filter((e) => matchesExamScope(e, 'TRUONG_0601'));
  assert.equal(truongExams.length, 17); // 3 CĐ1 + 14 CĐ4

  const cumExams = examBank.filter((e) => matchesExamScope(e, 'CUM_2702'));
  assert.equal(cumExams.length, 14); // 3 CĐ1 + 4 CĐ2 + 7 CĐ3

  const full11Exams = examBank.filter((e) => matchesExamScope(e, '11'));
  assert.equal(full11Exams.length, 40); // 3 + 4 + 7 + 14 + 5 + 7
});

console.log(`\n[testEngines] Completed: ${passed} test groups passed.\n`);
