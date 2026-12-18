import fs from 'node:fs';
import path from 'node:path';

if (!process.argv.includes('--force')) {
  console.warn(
    '[parseHistoryData] Dữ liệu trong src/data/ đã được nâng cấp lên History Lab v2.0.\n' +
      'Để tránh ghi đè mất các trường v2.0, script mặc định sẽ dừng lại.\n' +
      'Nếu bạn thực sự muốn tái tạo lại toàn bộ từ "Tài liệu Sử.md", hãy chạy: node scripts/parseHistoryData.mjs --force',
  );
  process.exit(0);
}

const ROOT = process.cwd();
const SOURCE_PATH = path.join(ROOT, 'Tài liệu Sử.md');
const OUT_DIR = path.join(ROOT, 'src', 'data');

fs.mkdirSync(OUT_DIR, { recursive: true });

const raw = fs.readFileSync(SOURCE_PATH, 'utf8');
const lines = raw.split(/\r?\n/).map((l) => l.trimEnd());

function findLineIndex(prefix, from = 0) {
  return lines.findIndex((l, idx) => idx >= from && l.trim().startsWith(prefix));
}

const idxM1 = findLineIndex('MODULE 1:');
const idxM2 = findLineIndex('MODULE 2:');
const idxM3 = findLineIndex('MODULE 3:');
const idxM4 = findLineIndex('MODULE 4:');
const idxM5 = findLineIndex('MODULE 5:');
const idxM6 = findLineIndex('MODULE 6:');

if ([idxM1, idxM2, idxM3, idxM4, idxM5, idxM6].some((i) => i === -1)) {
  throw new Error('Could not locate all 6 MODULE markers in Tài liệu Sử.md');
}

// Clean stray LaTeX arrows like $\rightarrow$ into Unicode →
function cleanText(s) {
  return (s || '')
    .replace(/\$\\rightarrow\$/g, '→')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================
// MODULE 1: CHIẾN THUẬT & UI/UX GIẤY THI
// ============================================================
function parseModule1() {
  const m1Lines = lines.slice(idxM1 + 1, idxM2).map((l) => l.trim()).filter(Boolean);
  const intro = cleanText(m1Lines[0]);

  const idx11 = m1Lines.findIndex((l) => l.startsWith('1.1.'));
  const idx12 = m1Lines.findIndex((l) => l.startsWith('1.2.'));
  const idx13 = m1Lines.findIndex((l) => l.startsWith('1.3.'));

  const roadmapIntro = cleanText(m1Lines[idx11 + 1]);
  const roadmapTableRaw = m1Lines[idx11 + 2] || '';

  // Parse concatenated roadmap table (3 stages)
  const stageMarkers = [
    {
      stage: 'Chặng 1: Nạp khung nền',
      duration: 'Tuần 1–4 (28 ngày)',
      start: 'Chặng 1: Nạp khung nền',
      next: 'Chặng 2: Ghép ý nâng cao',
      goalPrefix: 'Nắm chắc trục thời gian',
      focusPrefix: 'Tuần 1:',
      outputPrefix: '12–15 tờ sơ đồ khung',
    },
    {
      stage: 'Chặng 2: Ghép ý nâng cao',
      duration: 'Tuần 5–8 (28 ngày)',
      start: 'Chặng 2: Ghép ý nâng cao',
      next: 'Chặng 3: Luyện đề & Phản xạ tư liệu',
      goalPrefix: 'Chuyển từ nhớ sự kiện',
      focusPrefix: 'Tuần 5:',
      outputPrefix: 'Sổ tay 25–30 khung dàn ý',
    },
    {
      stage: 'Chặng 3: Luyện đề & Phản xạ tư liệu',
      duration: 'Tuần 9–12 (28 ngày)',
      start: 'Chặng 3: Luyện đề & Phản xạ tư liệu',
      next: null,
      goalPrefix: 'Rèn tốc độ viết tay',
      focusPrefix: 'Tuần 9–10:',
      outputPrefix: 'Tối thiểu 3 bài thi thử',
    },
  ];

  const roadmapStages = stageMarkers.map((cfg) => {
    const sIdx = roadmapTableRaw.indexOf(cfg.start);
    const eIdx = cfg.next ? roadmapTableRaw.indexOf(cfg.next) : roadmapTableRaw.length;
    const chunk = sIdx !== -1 ? roadmapTableRaw.slice(sIdx, eIdx) : '';
    const gIdx = chunk.indexOf(cfg.goalPrefix);
    const fIdx = chunk.indexOf(cfg.focusPrefix);
    const oIdx = chunk.indexOf(cfg.outputPrefix);
    return {
      stage: cfg.stage,
      duration: cfg.duration,
      coreGoal: gIdx !== -1 && fIdx !== -1 ? cleanText(chunk.slice(gIdx, fIdx)) : '',
      focus: fIdx !== -1 && oIdx !== -1 ? cleanText(chunk.slice(fIdx, oIdx)) : '',
      output: oIdx !== -1 ? cleanText(chunk.slice(oIdx)) : '',
    };
  });

  // 1.2 Khối lập luận 3 tầng
  const argumentIntro = cleanText(m1Lines[idx12 + 1]);
  const argumentLayers = m1Lines.slice(idx12 + 2, idx13).map((l) => {
    const cleaned = cleanText(l);
    const sepIdx = cleaned.indexOf(':');
    return {
      title: sepIdx !== -1 ? cleaned.slice(0, sepIdx).trim() : cleaned,
      detail: sepIdx !== -1 ? cleaned.slice(sepIdx + 1).trim() : '',
    };
  });

  // 1.3 Quy chuẩn UI/UX giấy thi
  const uiuxIntro = cleanText(m1Lines[idx13 + 1]);
  const uiuxRaw = m1Lines.slice(idx13 + 2);
  const mistakesLine = uiuxRaw.find((l) => l.startsWith('7 lỗi trình bày')) || '';
  const uiuxRules = uiuxRaw
    .filter((l) => !l.startsWith('7 lỗi trình bày'))
    .map((l, i) => {
      const cleaned = cleanText(l);
      const sepIdx = cleaned.indexOf(':');
      return {
        id: `rule-${i + 1}`,
        title: sepIdx !== -1 ? cleaned.slice(0, sepIdx).trim() : `Quy tắc ${i + 1}`,
        detail: sepIdx !== -1 ? cleaned.slice(sepIdx + 1).trim() : cleaned,
      };
    });

  const mistakesText = cleanText(mistakesLine.replace(/^7 lỗi trình bày mất điểm oan cần tránh:\s*/, ''));
  const mistakesToAvoid = mistakesText
    .split(/\(\d+\)\s*/)
    .map((s) => s.replace(/;\s*$/, '').replace(/\.\s*$/, '').trim())
    .filter(Boolean);

  return {
    intro,
    roadmap: {
      title: cleanText(m1Lines[idx11]),
      intro: roadmapIntro,
      stages: roadmapStages,
    },
    argumentFormula: {
      title: cleanText(m1Lines[idx12]),
      intro: argumentIntro,
      layers: argumentLayers,
    },
    examPaperUIUX: {
      title: cleanText(m1Lines[idx13]),
      intro: uiuxIntro,
      rules: uiuxRules,
      mistakesToAvoid,
    },
  };
}

// ============================================================
// MODULE 2: 30 THUẬT NGỮ CỐT LÕI
// ============================================================
function parseModule2() {
  const m2Lines = lines.slice(idxM2 + 1, idxM3).map((l) => l.trim()).filter(Boolean);
  const terms = [];
  for (const line of m2Lines) {
    if (!line.includes('|')) continue;
    const parts = line.split('|').map((p) => cleanText(p));
    if (parts.length >= 3) {
      const gradeMatch = parts[1].match(/\d+/);
      terms.push({
        id: `term-${terms.length + 1}`,
        term: parts[0],
        gradeLabel: parts[1],
        grade: gradeMatch ? gradeMatch[0] : 'all',
        definition: parts.slice(2).join(' | '),
      });
    }
  }
  return terms;
}

// ============================================================
// MODULE 3: NIÊN BIỂU TƯƠNG TÁC
// ============================================================
function parseModule3() {
  const m3Lines = lines.slice(idxM3 + 1, idxM4).map((l) => l.trim()).filter(Boolean);
  const events = [];
  for (const line of m3Lines) {
    if (!line.includes('|')) continue;
    const parts = line.split('|').map((p) => cleanText(p));
    if (parts.length >= 6) {
      const gradeMatch = parts[1].match(/GRADE:\s*(\d+)/);
      const levelMatch = parts[2].match(/LEVEL:\s*(CAP_[A-Z]+)/);
      const scopeMatch = parts[3].match(/\[(VN|TG)\]/);
      const causalRaw = parts.slice(5).join(' | ');
      const causalParts = causalRaw.split('->').map((s) => s.trim());
      events.push({
        id: `tl-${events.length + 1}`,
        year: parts[0],
        grade: gradeMatch ? gradeMatch[1] : '12',
        level: levelMatch ? levelMatch[1] : 'CAP_TRUONG',
        scope: scopeMatch ? scopeMatch[1] : 'VN',
        title: parts[4],
        causalChain: {
          context: causalParts[0] || '',
          action: causalParts[1] || '',
          impact: causalParts[2] || '',
        },
        summary: causalRaw.replace(/\s*->\s*/g, ' → '),
      });
    }
  }
  return events;
}

// ============================================================
// MODULE 4: CHUYÊN ĐỀ PHÂN TẦNG -> MICRO-LESSONS
// ============================================================
const TOPIC_MAP = {
  '11.1': { topicId: 'topic-11-world', topicTitle: 'Thế giới Cận – Hiện đại & Khu vực Đông Nam Á', grade: '11', order: 1 },
  '11.2': { topicId: 'topic-11-world', topicTitle: 'Thế giới Cận – Hiện đại & Khu vực Đông Nam Á', grade: '11', order: 2 },
  '11.3': { topicId: 'topic-11-world', topicTitle: 'Thế giới Cận – Hiện đại & Khu vực Đông Nam Á', grade: '11', order: 3 },
  '11.4': { topicId: 'topic-11-vn', topicTitle: 'Bảo vệ Tổ quốc, Cải cách & Chủ quyền Biển Đông', grade: '11', order: 4 },
  '11.5': { topicId: 'topic-11-vn', topicTitle: 'Bảo vệ Tổ quốc, Cải cách & Chủ quyền Biển Đông', grade: '11', order: 5 },
  '11.6': { topicId: 'topic-11-vn', topicTitle: 'Bảo vệ Tổ quốc, Cải cách & Chủ quyền Biển Đông', grade: '11', order: 6 },
  '12.1': { topicId: 'topic-12-world', topicTitle: 'Thế giới sau 1945 & Cộng đồng ASEAN', grade: '12', order: 7 },
  '12.2': { topicId: 'topic-12-world', topicTitle: 'Thế giới sau 1945 & Cộng đồng ASEAN', grade: '12', order: 8 },
  '12.3': { topicId: 'topic-12-wars', topicTitle: 'Cách mạng tháng Tám & Các cuộc Kháng chiến (1945–nay)', grade: '12', order: 9 },
  '12.4': { topicId: 'topic-12-wars', topicTitle: 'Cách mạng tháng Tám & Các cuộc Kháng chiến (1945–nay)', grade: '12', order: 10 },
  '12.5': { topicId: 'topic-12-wars', topicTitle: 'Cách mạng tháng Tám & Các cuộc Kháng chiến (1945–nay)', grade: '12', order: 11 },
  '12.6': { topicId: 'topic-12-wars', topicTitle: 'Cách mạng tháng Tám & Các cuộc Kháng chiến (1945–nay)', grade: '12', order: 12 },
  '12.7': { topicId: 'topic-12-modern', topicTitle: 'Đổi mới 1986, Đối ngoại & Hồ Chí Minh', grade: '12', order: 13 },
  '12.8': { topicId: 'topic-12-modern', topicTitle: 'Đổi mới 1986, Đối ngoại & Hồ Chí Minh', grade: '12', order: 14 },
  '12.9': { topicId: 'topic-12-modern', topicTitle: 'Đổi mới 1986, Đối ngoại & Hồ Chí Minh', grade: '12', order: 15 },
  '10.1': { topicId: 'topic-10-vn', topicTitle: 'Văn minh Đại Việt & Cộng đồng các Dân tộc', grade: '10', order: 16 },
  '10.2': { topicId: 'topic-10-vn', topicTitle: 'Văn minh Đại Việt & Cộng đồng các Dân tộc', grade: '10', order: 17 },
  '10.3': { topicId: 'topic-10-adv', topicTitle: 'Cách mạng Công nghiệp & Chuyên đề Nâng cao', grade: '10', order: 18 },
  'NC': { topicId: 'topic-10-adv', topicTitle: 'Cách mạng Công nghiệp & Chuyên đề Nâng cao', grade: '10', order: 19 },
};

function parseModule4() {
  const m4Lines = lines.slice(idxM4 + 1, idxM5);
  const lessons = [];

  // Locate each Chuyên đề start line
  const starts = [];
  m4Lines.forEach((l, i) => {
    const t = l.trim();
    if (/^Chuyên đề (\d+\.\d+|Nâng cao)/.test(t)) {
      starts.push(i);
    }
  });

  starts.forEach((startIdx, idx) => {
    const endIdx = idx + 1 < starts.length ? starts[idx + 1] : m4Lines.length;
    const block = m4Lines.slice(startIdx, endIdx).map((l) => l.trim()).filter(Boolean);
    const header = cleanText(block[0]);

    const codeMatch = header.match(/^Chuyên đề\s+(\d+\.\d+)/);
    const code = codeMatch ? codeMatch[1] : 'NC';
    const title = header.replace(/^Chuyên đề\s+[^:]+:\s*/, '').trim();
    const meta = TOPIC_MAP[code];

    const getField = (prefix) => {
      const line = block.find((l) => l.startsWith(prefix));
      return line ? cleanText(line.slice(prefix.length)) : '';
    };

    const idxOverview = block.findIndex((l) => l.startsWith('1. TỔNG QUAN'));
    const idxTruong = block.findIndex((l) => l.startsWith('2. [LEVEL: CAP_TRUONG]'));
    const overview = cleanText(block.slice(idxOverview + 1, idxTruong).join(' '));

    const keywordsRaw = getField('Từ khóa vàng:');
    const keywords = keywordsRaw
      .replace(/\.\s*$/, '')
      .split(/,\s*/)
      .map((k) => k.trim())
      .filter(Boolean);

    const trapsRaw = getField('Bẫy dễ nhầm:');
    const traps = trapsRaw
      .split(/\([1-9]\)\s*/)
      .map((t) => t.replace(/;\s*$/, '').replace(/\.\s*$/, '').trim())
      .filter(Boolean);

    const allText = block.join(' ');
    const wordCount = allText.split(/\s+/).filter(Boolean).length;
    const estimatedMinutes = Math.max(4, Math.min(8, Math.round(wordCount / 110)));

    lessons.push({
      id: `lesson-${code.toLowerCase().replace('.', '-')}`,
      code,
      grade: meta.grade,
      topicId: meta.topicId,
      topicTitle: meta.topicTitle,
      order: meta.order,
      title,
      wordCount,
      estimatedMinutes,
      step1Overview: overview,
      step2CoreAxis: {
        context: getField('Bối cảnh:'),
        policy: getField('Chủ trương:'),
        turningPoint: getField('Mốc bước ngoặt:'),
        outcome: getField('Kết quả:'),
      },
      step3DeepAnalysis: {
        capCum: {
          nature: getField('Bản chất:'),
          leadershipArt: getField('Nghệ thuật chỉ đạo:'),
          significance: getField('Ý nghĩa:'),
        },
        capTinh: {
          deepAnalysis: getField('Phân tích chuyên sâu:'),
          contemporaryLink: getField('Liên hệ 2024–2026:'),
        },
      },
      step4BaremTraps: {
        keywords,
        traps,
      },
    });
  });

  return lessons;
}

// ============================================================
// MODULE 5: MA TRẬN SO SÁNH (8 Cặp)
// ============================================================
const COMPARISON_SPECS = [
  {
    headerA: 'Cách mạng tư sản Anh (1640–1689)',
    headerB: 'Cách mạng tư sản Pháp (1789–1799)',
    criteria: ['Lực lượng lãnh đạo', 'Ngọn cờ tư tưởng', 'Vấn đề ruộng đất', 'Kết quả & Thể chế'],
  },
  {
    headerA: 'Kháng chiến chống Mông – Nguyên (1258–1288)',
    headerB: 'Khởi nghĩa Lam Sơn (1418–1427)',
    criteria: ['Hoàn cảnh lịch sử', 'Lực lượng lãnh đạo', 'Nghệ thuật & Trận đánh', 'Cách kết thúc chiến tranh'],
  },
  {
    headerA: 'Cải cách Lê Thánh Tông (Thế kỷ XV)',
    headerB: 'Cải cách Minh Mạng (Nửa đầu Thế kỷ XIX)',
    criteria: ['Bối cảnh xuất phát', 'Cơ quan trung ương', 'Đơn vị hành chính địa phương', 'Pháp luật & Công vụ'],
  },
  {
    headerA: 'Trật tự hai cực I-an-ta (1945–1991)',
    headerB: 'Trật tự thế giới đa cực (Từ 1991 đến nay)',
    criteria: ['Cấu trúc quyền lực', 'Bản chất quan hệ', 'Trọng tâm chiến lược', 'Cơ chế điều hành'],
  },
  {
    headerA: 'Cách mạng tháng Tám (1945)',
    headerB: 'Kháng chiến chống thực dân Pháp (1945–1954)',
    criteria: ['Kẻ thù trực tiếp', 'Nhiệm vụ chiến lược', 'Lực lượng & Phương thức', 'Thời gian & Kết quả'],
  },
  {
    headerA: 'Chiến dịch Điện Biên Phủ (1954)',
    headerB: 'Chiến dịch Hồ Chí Minh (1975)',
    criteria: ['Đối tượng tác chiến', 'Phương châm tác chiến', 'Hợp đồng binh chủng', 'Kết quả & Ý nghĩa'],
  },
  {
    headerA: 'Công cuộc Đổi mới ở Việt Nam (Từ 1986)',
    headerB: 'Cải cách Mở cửa ở Trung Quốc (Từ 1978)',
    criteria: ['Thời điểm & Hội nghị mở đầu', 'Mô hình kinh tế', 'Trình tự đổi mới', 'Quy mô & Thành tựu'],
  },
  {
    headerA: 'Văn minh Văn Lang – Âu Lạc',
    headerB: 'Văn minh Chăm-pa & Phù Nam',
    criteria: ['Địa bàn hình thành', 'Cơ cấu kinh tế đặc trưng', 'Ảnh hưởng văn hóa ngoại lai', 'Giá trị di sản tiêu biểu'],
  },
];

function splitTwoSentences(cellPair) {
  // Each cell in the source table ends with a period "."
  // Split at "." followed by an uppercase Vietnamese letter or opening quote, preserving quote balance on sideA
  const match = cellPair.match(/^(.+?\.)(?=["”]?[A-ZĐÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸ"“])/);
  if (match) {
    let splitPos = match[1].length;
    const leftQuotes = (cellPair.slice(0, splitPos).match(/"/g) || []).length;
    if (leftQuotes % 2 === 1 && cellPair[splitPos] === '"') {
      splitPos += 1;
    }
    return [cellPair.slice(0, splitPos).trim(), cellPair.slice(splitPos).trim()];
  }
  return [cellPair, ''];
}

function parseModule5() {
  const m5Lines = lines.slice(idxM5 + 1, idxM6).map((l) => l.trim()).filter(Boolean);
  const starts = [];
  m5Lines.forEach((l, i) => {
    if (/^Cặp \d+:/.test(l)) starts.push(i);
  });

  return starts.map((sIdx, idx) => {
    const eIdx = idx + 1 < starts.length ? starts[idx + 1] : m5Lines.length;
    const block = m5Lines.slice(sIdx, eIdx);
    const title = cleanText(block[0]);
    const simLine = block.find((l) => l.startsWith('Điểm giống nhau:')) || '';
    const tableLine = block.find((l) => l.startsWith('Tiêu chí')) || '';
    const causesLine = block.find((l) => l.startsWith('3 nguyên nhân khác biệt:')) || '';

    const spec = COMPARISON_SPECS[idx];
    const rows = spec.criteria.map((crit, cIdx) => {
      const startPos = tableLine.indexOf(crit);
      const nextCrit = spec.criteria[cIdx + 1];
      const endPos = nextCrit ? tableLine.indexOf(nextCrit, startPos + crit.length) : tableLine.length;
      const body = startPos !== -1 ? tableLine.slice(startPos + crit.length, endPos).trim() : '';
      const [sideA, sideB] = splitTwoSentences(body);
      return { criterion: crit, sideA, sideB };
    });

    const causesText = cleanText(causesLine.replace(/^3 nguyên nhân khác biệt:\s*/, ''));
    const causes = causesText
      .split(/\(\d+\)\s*/)
      .map((c) => c.replace(/;\s*$/, '').replace(/\.\s*$/, '').trim())
      .filter(Boolean);

    return {
      id: `comp-${idx + 1}`,
      number: idx + 1,
      title,
      headerA: spec.headerA,
      headerB: spec.headerB,
      similarities: cleanText(simLine.replace(/^Điểm giống nhau:\s*/, '')),
      rows,
      threeCauses: causes,
    };
  });
}

// ============================================================
// MODULE 6: NGÂN HÀNG LUYỆN TẬP (18 Câu hỏi)
// ============================================================
function parseModule6() {
  const m6Lines = lines.slice(idxM6 + 1);
  const starts = [];
  m6Lines.forEach((l, i) => {
    if (/^Câu \d+\s+\[LEVEL:/.test(l.trim())) starts.push(i);
  });

  return starts.map((sIdx, idx) => {
    const eIdx = idx + 1 < starts.length ? starts[idx + 1] : m6Lines.length;
    const block = m6Lines.slice(sIdx, eIdx).map((l) => l.trim()).filter(Boolean);
    const header = cleanText(block[0]);

    const numMatch = header.match(/^Câu\s+(\d+)/);
    const levelMatch = header.match(/\[LEVEL:\s*(CAP_[A-Z]+)\]/);
    const metaMatch = header.match(/\(([^,]+),\s*([^)]+)\)/);

    const idxBarem = block.findIndex((l) => l.startsWith('Đáp án chuẩn barem:'));
    const promptLines = block.slice(1, idxBarem !== -1 ? idxBarem : block.length);
    const fullPrompt = cleanText(promptLines.join('\n').replace(/^Đề bài:\s*/, ''));

    // Extract quote/source excerpt if present
    let sourceExcerpt = '';
    let questionTask = fullPrompt;
    const quoteMatch = fullPrompt.match(/Đọc đoạn tư liệu:\s*"([^"]+)"\s*(\([^)]+\)\.?)/);
    if (quoteMatch) {
      sourceExcerpt = `"${quoteMatch[1]}" ${quoteMatch[2]}`.trim();
      questionTask = fullPrompt.replace(quoteMatch[0], '').trim();
    }

    // Parse barem sections
    const baremLines = idxBarem !== -1 ? block.slice(idxBarem + 1) : [];
    const sections = [];
    let currentSection = null;

    for (const line of baremLines) {
      const cleaned = cleanText(line);
      // Section header ends with "(X,XX điểm):"
      const secMatch = cleaned.match(/^(.+?)\s*\(([\d,]+)\s*điểm\):$/);
      if (secMatch) {
        currentSection = {
          title: secMatch[1].trim(),
          score: secMatch[2] + ' điểm',
          items: [],
        };
        sections.push(currentSection);
      } else {
        if (!currentSection) {
          currentSection = { title: 'Nội dung chấm điểm', score: '3,0 điểm', items: [] };
          sections.push(currentSection);
        }
        const ptMatch = cleaned.match(/\(([\d,]+đ)\)\.?$/);
        const points = ptMatch ? ptMatch[1] : '';
        const text = ptMatch ? cleaned.slice(0, ptMatch.index).trim() : cleaned;
        currentSection.items.push({ text, points });
      }
    }

    return {
      id: `exam-${numMatch ? numMatch[1] : idx + 1}`,
      number: Number(numMatch ? numMatch[1] : idx + 1),
      level: levelMatch ? levelMatch[1] : 'CAP_TRUONG',
      type: metaMatch ? metaMatch[1].trim() : 'Tự luận',
      maxScore: metaMatch ? metaMatch[2].trim() : '3,0 điểm',
      fullPrompt,
      sourceExcerpt,
      questionTask,
      baremSections: sections,
    };
  });
}

const strategy = parseModule1();
const glossary = parseModule2();
const timeline = parseModule3();
const microLessons = parseModule4();
const comparisons = parseModule5();
const examBank = parseModule6();

fs.writeFileSync(path.join(OUT_DIR, 'strategy.json'), JSON.stringify(strategy, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'glossary.json'), JSON.stringify(glossary, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'timeline.json'), JSON.stringify(timeline, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'microLessons.json'), JSON.stringify(microLessons, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'comparisons.json'), JSON.stringify(comparisons, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'examBank.json'), JSON.stringify(examBank, null, 2), 'utf8');

console.log('=== History Lab Data Extraction Summary ===');
console.log(`Module 1 (Strategy): ${strategy.roadmap.stages.length} stages, ${strategy.argumentFormula.layers.length} layers, ${strategy.examPaperUIUX.rules.length} UI/UX rules, ${strategy.examPaperUIUX.mistakesToAvoid.length} mistakes`);
console.log(`Module 2 (Glossary): ${glossary.length} terms`);
console.log(`Module 3 (Timeline): ${timeline.length} milestones`);
console.log(`Module 4 (Micro-Lessons): ${microLessons.length} micro-lessons`);
console.log(`Module 5 (Comparisons): ${comparisons.length} matrices (${comparisons.reduce((a, c) => a + c.rows.length, 0)} rows)`);
console.log(`Module 6 (Exam Bank): ${examBank.length} questions (${examBank.reduce((a, q) => a + q.baremSections.reduce((b, s) => b + s.items.length, 0), 0)} barem items)`);

// Sanity check comparisons rows for any empty sideB
const badCompRows = comparisons.flatMap((c) => c.rows.filter((r) => !r.sideA || !r.sideB).map((r) => `${c.title} :: ${r.criterion}`));
if (badCompRows.length > 0) {
  console.warn('WARNING: Incomplete comparison rows:', badCompRows);
} else {
  console.log('All comparison table rows split cleanly!');
}

// Sanity check micro-lessons for any empty fields
const emptyFields = [];
microLessons.forEach((l) => {
  if (!l.step1Overview) emptyFields.push(`${l.code}: overview`);
  if (!l.step2CoreAxis.context || !l.step2CoreAxis.policy || !l.step2CoreAxis.turningPoint || !l.step2CoreAxis.outcome) {
    emptyFields.push(`${l.code}: step2`);
  }
  if (!l.step3DeepAnalysis.capCum.nature || !l.step3DeepAnalysis.capTinh.deepAnalysis) {
    emptyFields.push(`${l.code}: step3`);
  }
  if (l.step4BaremTraps.keywords.length === 0 || l.step4BaremTraps.traps.length === 0) {
    emptyFields.push(`${l.code}: step4`);
  }
});
if (emptyFields.length > 0) {
  console.warn('WARNING: Missing micro-lesson fields:', emptyFields);
} else {
  console.log('All 19 micro-lessons extracted 100% completely!');
}
