// Pure Barem Keyword Scanner v2.0 & GDPT 2018 Exam Outliner Engine
// Zero UI dependencies — safe to run in Node tests and browser runtime.

// Canonicalize Vietnamese old-style vs new-style tone placement & common spelling variants
// Applied ONLY at syllable end so closed syllables like "toàn", "lính", "kính", "tịch" stay untouched!
const TONE_CANONICAL_REGEX_PAIRS = [
  // oa -> new style (hòa/hoà, tỏa/toả, hóa/hoá, họa/hoạ, xóa/xoá)
  [/oà(?=$|[^\p{L}])/gu, 'òa'],
  [/oá(?=$|[^\p{L}])/gu, 'óa'],
  [/oả(?=$|[^\p{L}])/gu, 'ỏa'],
  [/oã(?=$|[^\p{L}])/gu, 'õa'],
  [/oạ(?=$|[^\p{L}])/gu, 'ọa'],
  // oe -> new style (khỏe/khoẻ, xòe/xoè)
  [/oè(?=$|[^\p{L}])/gu, 'òe'],
  [/oé(?=$|[^\p{L}])/gu, 'óe'],
  [/oẻ(?=$|[^\p{L}])/gu, 'ỏe'],
  [/oẽ(?=$|[^\p{L}])/gu, 'õe'],
  [/oẹ(?=$|[^\p{L}])/gu, 'ọe'],
  // uy -> new style (thủy/thuỷ, tùy/tuỳ, hủy/huỷ) — exclude "qu" consonant cluster (quý stays quý!)
  [/(?<!q)uỳ(?=$|[^\p{L}])/gu, 'ùy'],
  [/(?<!q)uý(?=$|[^\p{L}])/gu, 'úy'],
  [/(?<!q)uỷ(?=$|[^\p{L}])/gu, 'ủy'],
  [/(?<!q)uỹ(?=$|[^\p{L}])/gu, 'ũy'],
  [/(?<!q)uỵ(?=$|[^\p{L}])/gu, 'ụy'],
  // i/y orthographic equivalents at syllable end (kí/ký, quí/quý, lí/lý, mĩ/mỹ, tị/tỵ, hi/hy)
  [/(^|[^\p{L}])kí(?=$|[^\p{L}])/gu, '$1ký'],
  [/(^|[^\p{L}])kì(?=$|[^\p{L}])/gu, '$1kỳ'],
  [/(^|[^\p{L}])kỉ(?=$|[^\p{L}])/gu, '$1kỷ'],
  [/(^|[^\p{L}])kĩ(?=$|[^\p{L}])/gu, '$1kỹ'],
  [/(^|[^\p{L}])kị(?=$|[^\p{L}])/gu, '$1kỵ'],
  [/(^|[^\p{L}])quí(?=$|[^\p{L}])/gu, '$1quý'],
  [/(^|[^\p{L}])quì(?=$|[^\p{L}])/gu, '$1quỳ'],
  [/(^|[^\p{L}])quỉ(?=$|[^\p{L}])/gu, '$1quỷ'],
  [/(^|[^\p{L}])quĩ(?=$|[^\p{L}])/gu, '$1quỹ'],
  [/(^|[^\p{L}])quị(?=$|[^\p{L}])/gu, '$1quỵ'],
  [/(^|[^\p{L}])lí(?=$|[^\p{L}])/gu, '$1lý'],
  [/(^|[^\p{L}])lì(?=$|[^\p{L}])/gu, '$1lỳ'],
  [/(^|[^\p{L}])lỉ(?=$|[^\p{L}])/gu, '$1lỷ'],
  [/(^|[^\p{L}])lĩ(?=$|[^\p{L}])/gu, '$1lỹ'],
  [/(^|[^\p{L}])lị(?=$|[^\p{L}])/gu, '$1lỵ'],
  [/(^|[^\p{L}])mĩ(?=$|[^\p{L}])/gu, '$1mỹ'],
  [/(^|[^\p{L}])mí(?=$|[^\p{L}])/gu, '$1mý'],
  [/(^|[^\p{L}])tị(?=$|[^\p{L}])/gu, '$1tỵ'],
  [/(^|[^\p{L}])hi sinh(?=$|[^\p{L}])/gu, '$1hy sinh'],
];

// Safe student shorthand expansions (word-boundary only)
const SAFE_ABBREVIATIONS = [
  [/(^|[^\p{L}\p{N}])hs(?=$|[^\p{L}\p{N}])/gu, '$1học sinh'],
  [/(^|[^\p{L}\p{N}])vn(?=$|[^\p{L}\p{N}])/gu, '$1việt nam'],
  [/(^|[^\p{L}\p{N}])xhcn(?=$|[^\p{L}\p{N}])/gu, '$1xã hội chủ nghĩa'],
  [/(^|[^\p{L}\p{N}])cnxh(?=$|[^\p{L}\p{N}])/gu, '$1chủ nghĩa xã hội'],
  [/(^|[^\p{L}\p{N}])cntb(?=$|[^\p{L}\p{N}])/gu, '$1chủ nghĩa tư bản'],
  [/(^|[^\p{L}\p{N}])tbcn(?=$|[^\p{L}\p{N}])/gu, '$1tư bản chủ nghĩa'],
  [/(^|[^\p{L}\p{N}])lhq(?=$|[^\p{L}\p{N}])/gu, '$1liên hợp quốc'],
  [/(^|[^\p{L}\p{N}])tw(?=$|[^\p{L}\p{N}])/gu, '$1trung ương'],
  [/(^|[^\p{L}\p{N}])khcn(?=$|[^\p{L}\p{N}])/gu, '$1khoa học công nghệ'],
  [/(^|[^\p{L}\p{N}])khkt(?=$|[^\p{L}\p{N}])/gu, '$1khoa học kỹ thuật'],
  [/(^|[^\p{L}\p{N}])cmt8(?=$|[^\p{L}\p{N}])/gu, '$1cách mạng tháng tám'],
  [/(^|[^\p{L}\p{N}])đbp(?=$|[^\p{L}\p{N}])/gu, '$1điện biên phủ'],
  [/(^|[^\p{L}\p{N}])nq(?=$|[^\p{L}\p{N}])/gu, '$1nghị quyết'],
  [/(^|[^\p{L}\p{N}])bvtq(?=$|[^\p{L}\p{N}])/gu, '$1bảo vệ tổ quốc'],
  [/(^|[^\p{L}\p{N}])gpdt(?=$|[^\p{L}\p{N}])/gu, '$1giải phóng dân tộc'],
  [/(^|[^\p{L}\p{N}])cltd(?=$|[^\p{L}\p{N}])/gu, '$1chiến lược toàn diện'],
  [/(^|[^\p{L}\p{N}])tp(?=$|[^\p{L}\p{N}])/gu, '$1thành phố'],
];

export function stripVietnameseDiacritics(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

export function canonicalizeVietnameseTones(str = '') {
  let out = String(str).normalize('NFC').toLowerCase();
  for (const [pattern, replacement] of TONE_CANONICAL_REGEX_PAIRS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function normalizeForMatch(str = '', { expandAbbreviations = true } = {}) {
  let out = canonicalizeVietnameseTones(str);
  // Keep percentage glued to its number (e.g. "30 %", "30%" -> "30%")
  out = out.replace(/(\d)\s+%/g, '$1%');
  // Replace punctuation, hyphens, slashes, quotes, markdown asterisks with single spaces
  out = out.replace(/[–—\-_,.;:!?()[\]{}"'“”‘’/\\|•·…*]/g, ' ');
  out = out.replace(/\s+/g, ' ').trim();
  if (expandAbbreviations) {
    for (const [pattern, replacement] of SAFE_ABBREVIATIONS) {
      out = out.replace(pattern, replacement);
    }
    out = out.replace(/\s+/g, ' ').trim();
  }
  return out;
}

export function extractNumericTokens(str = '') {
  const norm = normalizeForMatch(str, { expandAbbreviations: false });
  const matches = norm.match(/\d+%?/g);
  return matches ? [...new Set(matches)] : [];
}

// Historically exact synonym/alias groups keyed by normalized barem keyword
// NEVER maps a wrong year/number to another year/number.
export const KEYWORD_ALIASES = {
  'văn lang âu lạc': ['văn lang', 'âu lạc'],
  'độc lập tự chủ': ['độc lập, tự chủ', 'độc lập dân tộc tự chủ', 'tự chủ quốc gia'],
  'bạch đằng năm 938': ['bạch đằng 938', 'chiến thắng bạch đằng 938', 'ngô quyền 938'],
  'tiếp thu có chọn lọc': ['tiếp biến có chọn lọc', 'chọn lọc tinh hoa', 'tiếp thu chọn lọc'],
  'tính dân tộc sâu sắc': ['tính dân tộc', 'bản sắc dân tộc sâu sắc'],
  'kế thừa và phát triển liên tục': ['kế thừa liên tục', 'tính kế thừa và phát triển'],
  'tiếp biến văn hóa': ['tiếp biến', 'dung hợp văn hóa'],
  'tam giáo đồng tồn': ['tam giáo đồng nguyên', 'phật nho đạo'],
  'tri thức lịch sử xác thực': ['tri thức xác thực', 'tri thức lịch sử chính xác', 'tri thức lịch sử chân xác'],
  'sản phẩm du lịch văn hóa': ['sản phẩm du lịch', 'du lịch văn hóa'],
  'tính nguyên gốc': ['nguyên gốc di tích', 'giá trị nguyên gốc'],
  'kinh phí tái đầu tư': ['nguồn kinh phí tái đầu tư', 'nguồn lực tài chính', 'kinh phí tu bổ'],
  'xã hội hóa bảo tồn di sản': ['xã hội hóa công tác bảo tồn', 'xã hội hóa bảo tồn'],
  'kỹ thuật số vật lý sinh học': ['số vật lý sinh học', '3 trụ cột kỹ thuật số vật lý sinh học'],
  'trí tuệ nhân tạo': ['ai', 'artificial intelligence'],
  'internet vạn vật': ['iot'],
  'dữ liệu lớn': ['big data'],
  'nghị quyết 57 nghị quyết trung ương': ['nghị quyết 57', 'nq 57', '57 nq tw'],
  '30% gdp': ['30% gdp', 'tối thiểu 30% gdp'],
  'chế độ phong kiến chuyên chế kìm hãm': ['phong kiến chuyên chế kìm hãm', 'phong kiến kìm hãm'],
  'ba đẳng cấp': ['3 đẳng cấp', 'xã hội ba đẳng cấp', 'xã hội 3 đẳng cấp'],
  'đẳng cấp thứ ba': ['đẳng cấp thứ 3', 'đẳng cấp 3'],
  'quân chủ chuyên chế': ['chế độ quân chủ chuyên chế', 'phong kiến chuyên chế'],
  'ruộng đất cho nông dân': ['chia ruộng đất cho nông dân', 'giải quyết ruộng đất'],
  'tuyên ngôn nhân quyền và dân quyền': ['tuyên ngôn 1789', 'nhân quyền và dân quyền'],
  'vườn không nhà trống': ['thanh dã', 'vườn không nhà trống'],
  'vây thành diệt viện': ['vây thành diệt viện', 'tâm công'],
  'tư tưởng nhân đạo chiến lược': ['tư tưởng nhân nghĩa', 'nhân đạo chiến lược', 'giữ hòa hiếu', 'hòa hiếu lâu dài'],
  'rama iv và rama v': ['rama iv', 'rama v', 'ra ma iv', 'ra ma v', 'rama 4', 'rama 5'],
  'vùng đệm': ['nước đệm', 'vùng đệm chiến lược'],
  'ngoại giao nước đệm': ['nước đệm', 'vùng đệm giữa anh và pháp', 'ngoại giao mềm dẻo'],
  'xóa bỏ chế độ nô lệ': ['xóa nô lệ', 'bãi bỏ chế độ nô lệ'],
  'mô hình hành chính phương tây': ['cải tổ bộ máy hành chính', 'mô hình phương tây', 'cải cách theo phương tây'],
  'nhượng một phần lãnh thổ': ['nhượng bộ một số vùng đất', 'cắt đất vùng ven', 'nhượng đất vùng ven', 'nhượng bộ lãnh thổ'],
  'chậm ứng dụng khoa học kỹ thuật': ['chậm ứng dụng khoa học công nghệ', 'lạc hậu khoa học kỹ thuật'],
  'chủ quan duy ý chí': ['duy ý chí', 'sai lầm chủ quan'],
  'cải cách mở cửa': ['cải cách mở cửa 1978', 'cải cách ở trung quốc'],
  'công cuộc đổi mới': ['đổi mới 1986', 'đường lối đổi mới'],
  'kinh tế thị trường định hướng xã hội chủ nghĩa': ['kinh tế thị trường định hướng xhcn'],
  'lãnh đạo tuyệt đối của đảng': ['sự lãnh đạo của đảng', 'vai trò lãnh đạo của đảng', 'kiên định sự lãnh đạo của đảng'],
  'đội hoàng sa và đội bắc hải': ['đội hoàng sa', 'đội bắc hải'],
  'luật biển việt nam': ['luật biển việt nam 2012', 'luật biển 2012'],
  'unclos 1982': ['công ước luật biển 1982', 'luật biển quốc tế 1982', 'công ước liên hợp quốc về luật biển 1982'],
  'nội thủy và lãnh hải': ['nội thủy', 'lãnh hải 12 hải lý', '12 hải lý'],
  'vùng đặc quyền kinh tế': ['eez', '200 hải lý', 'đặc quyền kinh tế'],
  'trung ương tập quyền': ['quân chủ chuyên chế tập quyền', 'tập quyền trung ương'],
  'bãi bỏ tể tướng': ['bỏ tể tướng', 'bỏ chức tể tướng'],
  'nội các và cơ mật viện': ['nội các', 'cơ mật viện'],
  '13 đạo thừa tuyên': ['13 đạo thừa tuyên', 'mười ba đạo thừa tuyên'],
  '30 tỉnh': ['30 tỉnh', 'ba mươi tỉnh'],
  'đô thừa hiến ty': ['đô thừa hiến', 'ba ty', '3 ty', 'đô ty thừa ty hiến ty'],
  'quy chế hồi tỵ': ['hồi tỵ', 'luật hồi tỵ'],
  'chống tham nhũng': ['phòng chống tham nhũng', 'chống bè phái', 'chống cục bộ'],
  'hội nghị i an ta': ['i an ta', 'yalta', 'yanta'],
  'hội nghị pốt xđam': ['pốt xđam', 'potsdam'],
  'hai phe đối lập': ['hai phe', 'hai cực đối lập', 'phe tư bản và phe xã hội chủ nghĩa'],
  'tan rã của liên xô': ['liên xô tan rã', 'liên xô sụp đổ', 'sụp đổ của liên xô'],
  'tuyên bố băng cốc': ['băng cốc 1967', 'tuyên bố bangkok'],
  'hiệp ước ba li': ['hiệp ước bali', 'hiệp ước thân thiện và hợp tác'],
  'việt nam gia nhập asean': ['gia nhập asean 1995', 'thành viên thứ 7 của asean'],
  'timor leste': ['đông ti mo', 'đông timor'],
  'apsc': ['cộng đồng chính trị an ninh', 'chính trị an ninh'],
  'aec': ['cộng đồng kinh tế', 'kinh tế asean'],
  'ascc': ['cộng đồng văn hóa xã hội', 'văn hóa xã hội'],
  'cương lĩnh chính trị đầu tiên': ['cương lĩnh đầu tiên', 'cương lĩnh 1930'],
  'hội nghị trung ương 8': ['trung ương 8', 'hội nghị trung ương lần thứ 8'],
  'thời cơ chín muồi': ['thời cơ cách mạng', 'chớp thời cơ', 'thời cơ ngàn năm có một'],
  'toàn dân toàn diện trường kỳ': ['toàn dân toàn diện lâu dài', 'toàn dân toàn diện'],
  'chiến dịch việt bắc': ['việt bắc 1947', 'việt bắc thu đông 1947'],
  'chiến dịch biên giới': ['biên giới 1950', 'biên giới thu đông 1950'],
  'tập đoàn cứ điểm': ['cứ điểm điện biên phủ', 'tập đoàn cứ điểm điện biên phủ'],
  'đánh chắc tiến chắc': ['đánh chắc tiến chắc'],
  'thần tốc táo bạo bất ngờ': ['thần tốc táo bạo', 'thần tốc bất ngờ'],
  'binh chủng hợp thành': ['hợp đồng binh chủng'],
  'chủ nghĩa thực dân cũ': ['thực dân cũ', 'thực dân kiểu cũ'],
  'chủ nghĩa thực dân mới': ['thực dân mới', 'thực dân kiểu mới'],
  'hậu phương lớn': ['hậu phương lớn miền bắc', 'hậu phương miền bắc'],
  'tiền tuyến lớn': ['tiền tuyến lớn miền nam', 'tiền tuyến miền nam'],
  'cơ chế tập trung bao cấp': ['tập trung quan liêu bao cấp', 'kinh tế bao cấp', 'cơ chế bao cấp'],
  'hội nghị trung ương 3 khóa xi': ['trung ương 3 khóa xi', 'trung ương 3 khóa 11', 'hội nghị trung ương 3 khóa 11'],
  'đại hội vi': ['đại hội 6', 'đại hội lần thứ vi', 'đại hội lần thứ 6'],
  'đổi mới toàn diện đồng bộ': ['đổi mới toàn diện', 'đổi mới đồng bộ'],
  'chủ nghĩa mác lê nin': ['mác lê nin', 'mác lenin'],
  'tuyến hàng hải quốc tế': ['tuyến hàng hải huyết mạch', 'đường hàng hải quốc tế'],
  'tuyến phòng thủ hướng biển': ['phòng thủ hướng biển', 'lá chắn hướng biển'],
  'tuyên bố doc': ['doc'],
  'bộ quy tắc ứng xử coc': ['coc', 'quy tắc ứng xử coc'],
  'hoàng sa trường sa': ['hoàng sa và trường sa', 'hai quần đảo hoàng sa trường sa'],
  'dĩ bất biến ứng vạn biến': ['dĩ bất biến ứng vạn biến'],
  'đa phương hóa đa dạng hóa': ['đa phương hóa', 'đa dạng hóa'],
  'fdi': ['vốn đầu tư nước ngoài', 'đầu tư trực tiếp nước ngoài'],
  'an ninh phi truyền thống': ['an ninh mạng', 'biến đổi khí hậu'],
  '54 dân tộc': ['cộng đồng 54 dân tộc', '54 dân tộc anh em'],
  '5 ngữ hệ': ['năm ngữ hệ', '5 ngữ hệ chính'],
  'cư trú xen kẽ': ['sinh sống xen kẽ', 'phân bố xen kẽ'],
  'thống nhất trong đa dạng': ['thống nhất trong đa dạng'],
  'bình đẳng đoàn kết tôn trọng': ['bình đẳng đoàn kết tôn trọng và giúp đỡ', 'bình đẳng đoàn kết'],
  'điện biên phủ trên không': ['12 ngày đêm', 'đánh bại b52', 'tập kích b52'],
  'đa phương 9 bên': ['hội nghị 9 bên', '9 bên'],
  'đàm phán trực tiếp 4 bên': ['4 bên', 'hội nghị 4 bên', 'đàm phán 4 bên'],
  'vĩ tuyến 17': ['tạm chia cắt ở vĩ tuyến 17', 'tập kết ra bắc vĩ tuyến 17'],
  'mỹ rút hết quân': ['rút hết quân mỹ', 'mỹ rút quân trong 60 ngày', 'quân mỹ rút'],
  'đánh cho mỹ cút': ['mỹ cút', 'đánh cho mỹ cút đánh cho ngụy nhào'],
};

function hasWordBoundaryMatch(haystack, needle) {
  if (!needle || !haystack) return false;
  // Escape regex metacharacters
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(^|\\s)${escaped}(?=$|\\s)`, 'i');
  return re.test(haystack);
}

/**
 * Checks whether a single candidate phrase matches the normalized student text.
 * Enforces STRICT numeric/year token equality: e.g. "1946" NEVER matches "1945".
 */
function matchCandidatePhrase(normText, asciiText, textNumbers, candidateRaw) {
  const normCand = normalizeForMatch(candidateRaw);
  if (!normCand) return false;

  // 1. Strict numeric/year guard: every number in the candidate MUST exist verbatim in student text
  const candNumbers = extractNumericTokens(candidateRaw);
  for (const num of candNumbers) {
    if (!textNumbers.has(num)) {
      return false;
    }
  }

  // 2. Exact Vietnamese canonical match (with old/new tone equivalence & abbreviation expansion)
  if (hasWordBoundaryMatch(normText, normCand)) {
    return true;
  }

  // 3. Token-set match for multi-word phrases containing a required year/number
  //    e.g., "bạch đằng năm 938" matches "chiến thắng bạch đằng (938)" (both "bạch đằng" and exact "938" present)
  if (candNumbers.length > 0) {
    const coreWords = normCand
      .split(' ')
      .filter((w) => w && !['năm', 'ngày', 'tháng', 'và', 'của', 'tại', 'ở'].includes(w));
    if (coreWords.length >= 2 && coreWords.every((w) => hasWordBoundaryMatch(normText, w))) {
      return true;
    }
  }

  // 4. Diacritic-insensitive fallback ONLY for multi-word terms (length >= 6) so short words like "ai" or "doc" never false-positive
  const asciiCand = stripVietnameseDiacritics(normCand);
  if (asciiCand.length >= 6 && asciiCand.includes(' ')) {
    if (hasWordBoundaryMatch(asciiText, asciiCand)) {
      return true;
    }
  }

  return false;
}

/**
 * Match a barem keyword (and its historically exact aliases) against student draft text.
 * Returns { matched: boolean, matchedVia: string | null }.
 */
export function matchKeywordInText(draftText = '', keyword = '') {
  const normText = normalizeForMatch(draftText);
  if (!normText || !keyword) {
    return { matched: false, matchedVia: null };
  }
  const asciiText = stripVietnameseDiacritics(normText);
  const textNumbers = new Set(extractNumericTokens(draftText));

  const normKey = normalizeForMatch(keyword);
  const keyNumbers = extractNumericTokens(keyword);

  // Check primary keyword first
  if (matchCandidatePhrase(normText, asciiText, textNumbers, keyword)) {
    return { matched: true, matchedVia: keyword };
  }

  // Check curated historically exact aliases
  const aliases = KEYWORD_ALIASES[normKey] || [];
  for (const alias of aliases) {
    // Enforce parent keyword's strict numeric/year tokens even when checking alias
    const aliasNumbers = extractNumericTokens(alias);
    const parentHasStrictYear = keyNumbers.some((n) => /^\d{3,4}$/.test(n));
    if (parentHasStrictYear) {
      const missingYear = keyNumbers.some((n) => /^\d{3,4}$/.test(n) && !textNumbers.has(n));
      if (missingYear) continue;
    }
    if (aliasNumbers.some((n) => !textNumbers.has(n))) continue;

    if (matchCandidatePhrase(normText, asciiText, textNumbers, alias)) {
      return { matched: true, matchedVia: alias };
    }
  }

  return { matched: false, matchedVia: null };
}

/**
 * Extract bonus high-score anchors (dates/treaties/quantitative markers) from an exam's baremSections
 * that are NOT already in requiredKeywords. Purely derived from real repo data.
 */
export function extractBonusAnchors(exam) {
  if (!exam || !Array.isArray(exam.baremSections)) return [];
  const requiredNorms = new Set((exam.requiredKeywords || []).map((k) => normalizeForMatch(k)));
  const anchors = [];
  const seen = new Set();

  const addAnchor = (label) => {
    const cleaned = String(label || '').trim();
    if (!cleaned || cleaned.length < 3) return;
    const norm = normalizeForMatch(cleaned);
    if (!norm || requiredNorms.has(norm) || seen.has(norm)) return;
    // Skip if already substring of a required keyword
    for (const rk of requiredNorms) {
      if (rk.includes(norm) || norm.includes(rk)) return;
    }
    seen.add(norm);
    anchors.push(cleaned);
  };

  for (const sec of exam.baremSections) {
    for (const item of sec.items || []) {
      const txt = item.text || '';
      // Extract quoted phrases like "vườn không nhà trống", "diễn biến hòa bình"
      const quoteMatches = txt.match(/"([^"]{4,42})"/g) || [];
      for (const qm of quoteMatches) {
        addAnchor(qm.replace(/"/g, ''));
      }
      // Extract explicit full dates or calendar years (ignore durations like "hơn 1000 năm")
      const scrubbed = txt.replace(/\b(?:hơn|gần|suốt|khoảng)?\s*1000\s*năm\b/gi, '');
      const dateMatches =
        scrubbed.match(/\b(?:\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4}|(?:1[0-9]{3}|20[0-2][0-9]))\b/g) || [];
      for (const dm of dateMatches) {
        addAnchor(dm);
      }
    }
  }

  return anchors.slice(0, 6);
}

/**
 * Find the matching barem item snippet explaining a given keyword (purely from exam.baremSections).
 */
function findBaremHintForKeyword(exam, keyword) {
  if (!exam?.baremSections) return null;
  for (const sec of exam.baremSections) {
    for (const item of sec.items || []) {
      const res = matchKeywordInText(item.text, keyword);
      if (res.matched) {
        return {
          sectionTitle: sec.title,
          points: item.points || '',
          text: item.text,
        };
      }
    }
  }
  return null;
}

/**
 * Full 3-Bucket Barem Scanner v2.0.
 * Accepts either a plain draft string or a draft map ({ fieldKey: text }).
 */
export function scanExamDraft(exam, draftInput = '') {
  const combinedText =
    typeof draftInput === 'string'
      ? draftInput
      : Object.values(draftInput || {})
          .filter((v) => typeof v === 'string')
          .join(' \n ');

  const required = Array.isArray(exam?.requiredKeywords) ? exam.requiredKeywords : [];
  const bonusPool = extractBonusAnchors(exam);

  const hit = [];
  const missing = [];
  const suggestedEvidence = [];

  for (const kw of required) {
    const res = matchKeywordInText(combinedText, kw);
    const baremRef = findBaremHintForKeyword(exam, kw);
    if (res.matched) {
      hit.push({
        keyword: kw,
        matchedVia: res.matchedVia,
        points: baremRef?.points || '',
      });
    } else {
      missing.push({
        keyword: kw,
        sectionTitle: baremRef?.sectionTitle || '',
        points: baremRef?.points || '',
        hint: baremRef?.text || '',
      });
      if (baremRef?.text && !suggestedEvidence.includes(baremRef.text)) {
        suggestedEvidence.push(baremRef.text);
      }
    }
  }

  const bonusHit = [];
  const bonusMissing = [];
  for (const anchor of bonusPool) {
    const res = matchKeywordInText(combinedText, anchor);
    if (res.matched) {
      bonusHit.push({ keyword: anchor, matchedVia: res.matchedVia });
    } else {
      bonusMissing.push({ keyword: anchor });
    }
  }

  const matchedCount = hit.length;
  const total = required.length;
  const percent = total > 0 ? Math.round((matchedCount / total) * 100) : 0;

  // Rubric band indicator (0.0–10.0) blending core coverage (85%) + bonus anchors (15%)
  const coreRatio = total > 0 ? matchedCount / total : 0;
  const bonusRatio = bonusPool.length > 0 ? bonusHit.length / bonusPool.length : coreRatio;
  const rawBand =
    combinedText.trim().length === 0 ? 0 : Math.min(10, coreRatio * 8.5 + bonusRatio * 1.5);
  const estimatedBand = Math.round(rawBand * 10) / 10;
  const estimatedScore3 = Math.round((estimatedBand / 10) * 3 * 100) / 100;

  return {
    hit,
    missing,
    bonusHit,
    bonusMissing,
    suggestedEvidence: suggestedEvidence.slice(0, 4),
    matchedCount,
    total,
    percent,
    estimatedBand,
    estimatedScore3,
    linkedLessonId: exam?.lessonIds?.[0] || null,
    disclaimer:
      'Chỉ số khung ý tham khảo (0–10) ước lượng tự động từ độ phủ từ khóa & mốc năm, không thay thế điểm chấm bài viết tay.',
  };
}

/**
 * Classify each exam into the 4 canonical GDPT 2018 HSG question types.
 */
export function classifyExamType(exam) {
  const rawType = String(exam?.type || '').toLowerCase();
  const prompt = String(exam?.questionTask || '').toLowerCase();

  if (rawType.includes('so sánh')) {
    return {
      code: 'compare',
      label: 'So sánh – Đối chiếu',
      badgeClass: 'grade-12-pill',
      shortHint: 'Mở bài → Điểm giống → Bảng ngang khác nhau → 3 nguyên nhân khác biệt',
    };
  }
  if (rawType.includes('tư liệu') || prompt.includes('nhận định') || prompt.includes('chứng minh nhận định')) {
    return {
      code: 'evaluation',
      label: 'Nhận định – Đánh giá',
      badgeClass: 'grade-10-pill',
      shortHint: 'Giải mã tư liệu/nhận định → Bóc từ khóa đề → Chứng minh bằng SGK → Đánh giá tầm vóc',
    };
  }
  if (rawType.includes('liên hệ') && !rawType.includes('phân tích')) {
    return {
      code: 'connection',
      label: 'Liên hệ / Bài học',
      badgeClass: 'match-pill',
      shortHint: 'Khung kiến thức nền → Bài học quá khứ → Thực tiễn VN 2024–2026 → Hành động thế hệ trẻ',
    };
  }
  return {
    code: 'analysis',
    label: 'Phân tích nguyên nhân / Diễn biến',
    badgeClass: 'grade-11-pill',
    shortHint: 'Chốt từ khóa mở đoạn → Tách trục dọc/ngang + dẫn chứng ngắn → Chốt ý nghĩa/quy luật',
  };
}

/**
 * Build an interactive M–T–K (Mở bài – Thân bài – Kết bài) skeleton checklist
 * programmatically from verified exam barem sections (zero fabricated facts).
 */
export function buildMTKOutliner(exam) {
  const category = classifyExamType(exam);
  const sections = Array.isArray(exam?.baremSections) ? exam.baremSections : [];
  const totalSectionCount = sections.length;

  return {
    category,
    opening: {
      title: 'Mở bài (2–3 dòng trực diện)',
      checklist: [
        exam?.sourceExcerpt
          ? 'Gọi đúng tên văn kiện / tác giả / bối cảnh ra đời của đoạn tư liệu.'
          : 'Chốt thẳng đối tượng, phạm vi mốc năm và từ khóa trung tâm của lệnh hỏi.',
        'Tránh mở bài vòng vo kiểu văn mẫu — vào thẳng yêu cầu của đề ngay câu 2.',
      ],
    },
    body: {
      title: `Thân bài (Tách rõ ${totalSectionCount} luận điểm lớn, mỗi đoạn ≤ 12 dòng)`,
      sections: sections.map((sec, idx) => ({
        index: idx + 1,
        title: sec.title,
        score: sec.score,
        itemCount: sec.items?.length || 0,
        bulletPreviews: (sec.items || []).map((it) => ({
          points: it.points || '',
          text: it.text || '',
        })),
      })),
    },
    closing: {
      title: 'Kết bài (2–3 dòng chốt ý & trả lời lệnh hỏi)',
      checklist: [
        'Khái quát lại bản chất / ý nghĩa cốt lõi và trả lời trực tiếp câu hỏi lớn của đề.',
        'Rà lại toàn bộ mốc năm, tên hiệp định và chừa dòng trống sạch trước khi sang câu kế.',
      ],
    },
  };
}
