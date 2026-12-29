import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const STRICT_LESSONS = process.argv.includes('--strict-lessons');

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function readJson(filename) {
  const fullPath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing file: src/data/${filename}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (err) {
    fail(`Invalid JSON in src/data/${filename}: ${err.message}`);
    return null;
  }
}

function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

const glossary = readJson('glossary.json');
const timeline = readJson('timeline.json');
const comparisons = readJson('comparisons.json');
const examBank = readJson('examBank.json');
const microLessons = readJson('microLessons.json');
const lessonRelations = readJson('lessonRelations.json');

const glossaryIds = new Set((glossary || []).map((x) => x.id));
const timelineIds = new Set((timeline || []).map((x) => x.id));
const comparisonIds = new Set((comparisons || []).map((x) => x.id));
const examIds = new Set((examBank || []).map((x) => x.id));
const lessonIds = new Set((microLessons || []).map((x) => x.id));

// 1. Verify glossary.json (47 items)
if (Array.isArray(glossary)) {
  if (glossary.length !== 47) {
    fail(`glossary.json: expected 47 items, found ${glossary.length}`);
  }
  for (const item of glossary) {
    if (!isNonEmptyString(item.plainMeaning)) {
      fail(`glossary.json [${item.id}]: missing plainMeaning`);
    }
    if (!isNonEmptyString(item.examUsage)) {
      fail(`glossary.json [${item.id}]: missing examUsage`);
    }
    if (!Array.isArray(item.aliases) || item.aliases.length === 0) {
      fail(`glossary.json [${item.id}]: missing or empty aliases array`);
    }
  }
}

// 2. Verify timeline.json (72 items)
if (Array.isArray(timeline)) {
  if (timeline.length !== 72) {
    fail(`timeline.json: expected 72 items, found ${timeline.length}`);
  }
  for (const item of timeline) {
    if (!isNonEmptyString(item.memoryCue)) {
      fail(`timeline.json [${item.id}]: missing memoryCue`);
    }
    const cc = item.causalChain;
    if (!cc || !isNonEmptyString(cc.context) || !isNonEmptyString(cc.action) || !isNonEmptyString(cc.impact)) {
      fail(`timeline.json [${item.id}]: incomplete causalChain`);
    }
  }
}

// 3. Verify comparisons.json (18 items)
if (Array.isArray(comparisons)) {
  if (comparisons.length !== 18) {
    fail(`comparisons.json: expected 18 items, found ${comparisons.length}`);
  }
  const validGrades = new Set(['10', '11', '12', 'MIX']);
  for (const item of comparisons) {
    if (!isNonEmptyString(item.quickTakeaway)) {
      fail(`comparisons.json [${item.id}]: missing quickTakeaway`);
    }
    if (!validGrades.has(item.grade)) {
      fail(`comparisons.json [${item.id}]: invalid grade "${item.grade}" (expected 10|11|12|MIX)`);
    }
  }
}

// 4. Verify examBank.json (52 items: 40 Grade 11 [3+4+7+14+5+7] + 12 Grade 10/12, exact 3.00 barem sum)
if (Array.isArray(examBank)) {
  if (examBank.length !== 52) {
    fail(`examBank.json: expected 52 items, found ${examBank.length}`);
  }
  const g11Exams = examBank.filter((e) => e.grade === '11');
  if (g11Exams.length !== 40) {
    fail(`examBank.json: expected 40 Grade 11 supplementary questions, found ${g11Exams.length}`);
  }
  const expectedTopicDist = { CĐ1: 3, CĐ2: 4, CĐ3: 7, CĐ4: 14, CĐ5: 5, CĐ6: 7 };
  for (const [tc, count] of Object.entries(expectedTopicDist)) {
    const actual = g11Exams.filter((e) => e.topicCode === tc).length;
    if (actual !== count) {
      fail(`examBank.json [${tc}]: expected ${count} questions, found ${actual}`);
    }
  }
  for (const ex of g11Exams) {
    if (!isNonEmptyString(ex.pillarTag)) {
      fail(`examBank.json [${ex.id}]: missing pillarTag`);
    }
    if (!isNonEmptyString(ex.quickMemory) || !ex.quickMemory.startsWith('Nhớ nhanh:')) {
      fail(`examBank.json [${ex.id}]: quickMemory must start with "Nhớ nhanh:"`);
    }
  }
  for (const item of examBank) {
    let baremSum = 0;
    for (const sec of item.baremSections || []) {
      for (const bi of sec.items || []) {
        const val = Number.parseFloat(String(bi.points || '').replace(/đ/g, '').replace(',', '.'));
        if (!Number.isNaN(val)) baremSum += val;
      }
    }
    if (Math.abs(baremSum - 3.0) > 0.001) {
      fail(`examBank.json [${item.id}]: barem total must equal 3.00đ (found ${baremSum.toFixed(3)})`);
    }
    if (!Array.isArray(item.lessonIds) || item.lessonIds.length < 1) {
      fail(`examBank.json [${item.id}]: lessonIds must have >= 1 item`);
    } else {
      for (const lid of item.lessonIds) {
        if (!lessonIds.has(lid)) {
          fail(`examBank.json [${item.id}]: broken lessonId reference "${lid}"`);
        }
        if (lessonRelations?.[lid] && !(lessonRelations[lid].examIds || []).includes(item.id)) {
          fail(`Symmetry error: examBank [${item.id}] references "${lid}" but lessonRelations.${lid}.examIds is missing "${item.id}"`);
        }
      }
    }
    if (!Array.isArray(item.requiredKeywords) || item.requiredKeywords.length < 5 || item.requiredKeywords.length > 12) {
      fail(`examBank.json [${item.id}]: requiredKeywords must have 5..12 items (found ${item.requiredKeywords?.length ?? 0})`);
    }
  }
}

// 5. Verify lessonRelations.json (26 keys matching microLessons, 0 broken refs)
if (lessonRelations && typeof lessonRelations === 'object' && !Array.isArray(lessonRelations)) {
  const relKeys = Object.keys(lessonRelations);
  if (relKeys.length !== 26) {
    fail(`lessonRelations.json: expected 26 lesson keys, found ${relKeys.length}`);
  }
  for (const lid of lessonIds) {
    if (!(lid in lessonRelations)) {
      fail(`lessonRelations.json: missing key for lesson "${lid}"`);
    }
  }
  for (const [lid, rel] of Object.entries(lessonRelations)) {
    if (!lessonIds.has(lid)) {
      fail(`lessonRelations.json: unknown lesson key "${lid}"`);
    }
    const checks = [
      ['timelineIds', timelineIds],
      ['comparisonIds', comparisonIds],
      ['examIds', examIds],
      ['glossaryIds', glossaryIds],
    ];
    for (const [field, validSet] of checks) {
      if (!Array.isArray(rel[field])) {
        fail(`lessonRelations.json [${lid}]: ${field} must be an array`);
        continue;
      }
      for (const refId of rel[field]) {
        if (!validSet.has(refId)) {
          fail(`lessonRelations.json [${lid}]: broken ${field} reference "${refId}"`);
        }
      }
    }
    for (const eid of rel.examIds || []) {
      const exObj = (examBank || []).find((e) => e.id === eid);
      if (exObj && !(exObj.lessonIds || []).includes(lid)) {
        fail(`Symmetry error: lessonRelations.${lid}.examIds includes "${eid}" but examBank [${eid}].lessonIds omits "${lid}"`);
      }
    }
  }
} else {
  fail('lessonRelations.json: root must be an object');
}

// 6. Optional --strict-lessons check (26 microLessons: 13 Grade 11 + 9 Grade 12 + 4 Grade 10/NC)
if (STRICT_LESSONS && Array.isArray(microLessons)) {
  if (microLessons.length !== 26) {
    fail(`microLessons.json: expected 26 lessons, found ${microLessons.length}`);
  }
  const g11Lessons = microLessons.filter((l) => l.grade === '11');
  if (g11Lessons.length !== 13) {
    fail(`microLessons.json: expected 13 Grade 11 lessons, found ${g11Lessons.length}`);
  }
  for (const lesson of microLessons) {
    const id = lesson.id;
    if (!isNonEmptyString(lesson.oneLineHook)) {
      fail(`microLessons.json [${id}]: missing oneLineHook`);
    } else if (lesson.grade === '11') {
      const wc = lesson.oneLineHook.trim().split(/\s+/).length;
      if (wc > 25) {
        fail(`microLessons.json [${id}]: Grade 11 oneLineHook exceeds 25 words (${wc})`);
      }
    }
    if (!isNonEmptyString(lesson.memoryFormula)) {
      fail(`microLessons.json [${id}]: missing memoryFormula`);
    }
    const cs = lesson.cheatSheet;
    if (!cs || !Array.isArray(cs.corePoints) || cs.corePoints.length < 3 || cs.corePoints.length > 5) {
      fail(`microLessons.json [${id}]: cheatSheet.corePoints must have 3..5 items`);
    } else {
      for (const pt of cs.corePoints) {
        if (typeof pt !== 'string' || !/\{\{.+?\}\}/.test(pt)) {
          fail(`microLessons.json [${id}]: cheatSheet.corePoints item missing {{...}} tag: "${pt}"`);
        }
      }
    }
    if (!cs || !Array.isArray(cs.examPatterns) || cs.examPatterns.length === 0) {
      fail(`microLessons.json [${id}]: cheatSheet.examPatterns must be a non-empty array`);
    }
    if (!Array.isArray(lesson.visualFlow) || lesson.visualFlow.length !== 4) {
      fail(`microLessons.json [${id}]: visualFlow must have exactly 4 steps`);
    }
    const traps = lesson.step4BaremTraps?.traps;
    if (!Array.isArray(traps) || traps.length === 0) {
      fail(`microLessons.json [${id}]: step4BaremTraps.traps must be a non-empty array`);
    } else {
      for (const t of traps) {
        if (!t || typeof t !== 'object' || !isNonEmptyString(t.mistake) || !isNonEmptyString(t.correction) || !isNonEmptyString(t.whyImportant)) {
          fail(`microLessons.json [${id}]: trap item must be object { mistake, correction, whyImportant }`);
        }
      }
    }
    const sp = lesson.examApplication?.sampleParagraph;
    if (!sp || typeof sp !== 'object' || !isNonEmptyString(sp.layer1Keyword) || !isNonEmptyString(sp.layer2Evidence) || !isNonEmptyString(sp.layer3Significance)) {
      fail(`microLessons.json [${id}]: examApplication.sampleParagraph must be object { layer1Keyword, layer2Evidence, layer3Significance }`);
    }
  }
}

// 7. Strict 6-Group Historical & Spelling Error Audit across positive content (excluding trap.mistake warnings)
const FORBIDDEN_PATTERNS = [
  'doanh nghiệp độc quyền duy nhất',
  'thành Tổng Bình',
  'tỉnh Tuy Phước',
  'bị chúa Nguyễn lật đổ',
  '15/1/1788',
  'Tết Kỷ Dậu (1780)',
  'Tết Kỉ Dậu (1780)',
  '5 quân đoàn',
  'trén rượu',
  'Ai tư vấn',
  'cách mạng sån',
  'chỗ nghĩa tư bản',
  'động quyền',
  'tang cường',
  'gia tang',
  'bành chướng',
  'xả sung',
  'CHXN',
  'xíu giục',
  'giáng giềng',
  'chóp thời cơ',
  'đàn trong',
  'đá u tranh',
  'đáu tranh',
  'xuát hiện',
  'cơ sở cho sự ra đời ủa',
];

const strippedLessons = (microLessons || []).map((l) => ({
  ...l,
  step4BaremTraps: {
    ...l.step4BaremTraps,
    traps: (l.step4BaremTraps?.traps || []).map((t) => ({
      correction: t.correction,
      whyImportant: t.whyImportant,
    })),
  },
}));

const auditMap = {
  'microLessons.json': JSON.stringify(strippedLessons),
  'examBank.json': JSON.stringify(examBank),
  'comparisons.json': JSON.stringify(comparisons),
  'timeline.json': JSON.stringify(timeline),
  'glossary.json': JSON.stringify(glossary),
};

for (const [fname, content] of Object.entries(auditMap)) {
  for (const pat of FORBIDDEN_PATTERNS) {
    if (content.includes(pat)) {
      fail(`${fname}: contains forbidden unedited source error/typo "${pat}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\n[verifyData] FAILED with ${errors.length} error(s):`);
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

console.log(
  `[verifyData] PASS 100%! Checked: glossary (${glossary.length}), timeline (${timeline.length}), comparisons (${comparisons.length}), examBank (${examBank.length} incl. 40 L11), lessonRelations (${Object.keys(lessonRelations).length})` +
    (STRICT_LESSONS ? `, microLessons strict (${microLessons.length} incl. 13 L11)` : '') +
    ', 6-group historical & spelling audit (0 errors).',
);
