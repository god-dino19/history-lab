// Shared Exam Scope Filter Metadata & Matcher (Zero UI dependencies — safe for Node & Browser)

export const EXAM_SCOPE_TABS = [
  {
    id: 'TRUONG_0601',
    label: 'Cấp Trường (06/01)',
    shortLabel: 'Trường (06/01)',
    subtitle: 'Chủ đề 1 & Chủ đề 4 (Bài 1, 2, 7, 8)',
    tone: '11',
  },
  {
    id: 'CUM_2702',
    label: 'Cụm 01 (27/02)',
    shortLabel: 'Cụm 01 (27/02)',
    subtitle: 'Chủ đề 1, 2, 3 (Bài 1 → 6, chuẩn đề 120 phút – 20đ)',
    tone: '11',
  },
  {
    id: '11',
    label: 'Full Lớp 11',
    shortLabel: 'Full Lớp 11',
    subtitle: 'Chủ đề 1 → 6 (Bài 1 → 13 · 40 câu bổ sung)',
    tone: '11',
  },
  {
    id: '12',
    label: 'Lớp 12',
    shortLabel: 'Lớp 12',
    subtitle: 'Chuyên đề Lịch sử Lớp 12',
    tone: '12',
  },
  {
    id: '10',
    label: 'Lớp 10 & NC',
    shortLabel: 'Lớp 10',
    subtitle: 'Lớp 10 & Chuyên đề nâng cao',
    tone: '10',
  },
  {
    id: 'ALL',
    label: 'Tất cả',
    shortLabel: 'Tất cả',
    subtitle: 'Toàn bộ chương trình THPT (10 – 11 – 12)',
    tone: 'ALL',
  },
];

export const VALID_SCOPES = EXAM_SCOPE_TABS.map((t) => t.id);

export function getScopeMeta(scopeId) {
  return EXAM_SCOPE_TABS.find((t) => t.id === scopeId) || EXAM_SCOPE_TABS[2];
}

export function matchesExamScope(item, scope = 'ALL') {
  if (!item || !scope || scope === 'ALL') return true;
  if (scope === 'TRUONG_0601' || scope === 'CUM_2702') {
    return Array.isArray(item.examScopes) && item.examScopes.includes(scope);
  }
  if (scope === '11' || scope === '12' || scope === '10') {
    if (item.grade === scope) return true;
    if (Array.isArray(item.examScopes) && item.examScopes.includes(scope)) return true;
    if (item.grade === 'MIX' && (scope === '11' || scope === '12')) return true;
  }
  return false;
}

export function getItemScopeBadges(item) {
  const scopes = Array.isArray(item?.examScopes) ? item.examScopes : [];
  const badges = [];
  if (scopes.includes('TRUONG_0601')) {
    badges.push({ id: 'TRUONG_0601', label: 'Cấp Trường (06/01)' });
  }
  if (scopes.includes('CUM_2702')) {
    badges.push({ id: 'CUM_2702', label: 'Cụm 01 (27/02)' });
  }
  return badges;
}
