import { useEffect, useState } from 'react';

const STORAGE_KEYS = {
  theme: 'history_lab_theme',
  level: 'history_lab_level',
  completedLessons: 'history_lab_completed_lessons',
  glossaryStatus: 'history_lab_glossary_status',
  uiuxChecklist: 'history_lab_uiux_checklist',
  examDrafts: 'history_lab_exam_drafts',
};

export const EXAM_LEVELS = [
  {
    id: 'CAP_TRUONG',
    rank: 1,
    label: 'Cấp Trường',
    shortLabel: 'Nền tảng',
    description: 'Kiến thức gốc vòng Trường: nắm trục sự kiện, mốc cốt lõi & từ khóa nền tảng.',
  },
  {
    id: 'CAP_CUM',
    rank: 2,
    label: 'Cấp Cụm',
    shortLabel: 'Vận dụng',
    description: 'Mở rộng phân tích bản chất, nghệ thuật chỉ đạo, ý nghĩa lịch sử & so sánh.',
  },
  {
    id: 'CAP_TINH',
    rank: 3,
    label: 'Cấp Tỉnh/TP',
    shortLabel: 'Chuyên sâu',
    description: 'Mở toàn bộ phân tích nâng cao, tư duy biện chứng & liên hệ thực tiễn 2024–2026.',
  },
];

export function levelRank(levelId) {
  const found = EXAM_LEVELS.find((l) => l.id === levelId);
  return found ? found.rank : 1;
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useHistoryLab() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
    } catch {
      return false;
    }
  });

  const [level, setLevel] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.level);
      return EXAM_LEVELS.some((l) => l.id === saved) ? saved : 'CAP_TINH';
    } catch {
      return 'CAP_TINH';
    }
  });

  const [completedLessons, setCompletedLessons] = useState(() =>
    readJson(STORAGE_KEYS.completedLessons, []),
  );

  const [glossaryStatus, setGlossaryStatus] = useState(() =>
    readJson(STORAGE_KEYS.glossaryStatus, {}),
  );

  const [uiuxChecklist, setUiuxChecklist] = useState(() =>
    readJson(STORAGE_KEYS.uiuxChecklist, {}),
  );

  const [examDrafts, setExamDrafts] = useState(() =>
    readJson(STORAGE_KEYS.examDrafts, {}),
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.level, level);
    } catch {
      // ignore
    }
  }, [level]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.completedLessons, JSON.stringify(completedLessons));
    } catch {
      // ignore
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.glossaryStatus, JSON.stringify(glossaryStatus));
    } catch {
      // ignore
    }
  }, [glossaryStatus]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.uiuxChecklist, JSON.stringify(uiuxChecklist));
    } catch {
      // ignore
    }
  }, [uiuxChecklist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.examDrafts, JSON.stringify(examDrafts));
    } catch {
      // ignore
    }
  }, [examDrafts]);

  const toggleLessonComplete = (lessonId) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId],
    );
  };

  const setTermStatus = (termId, status) => {
    setGlossaryStatus((prev) => ({ ...prev, [termId]: status }));
  };

  const toggleChecklistItem = (ruleId) => {
    setUiuxChecklist((prev) => ({ ...prev, [ruleId]: !prev[ruleId] }));
  };

  const updateExamDraft = (examId, field, value) => {
    setExamDrafts((prev) => ({
      ...prev,
      [examId]: {
        ...(prev[examId] || { layer1: '', layer2: '', layer3: '' }),
        [field]: value,
      },
    }));
  };

  const exportData = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      level,
      completedLessons,
      glossaryStatus,
      uiuxChecklist,
      examDrafts,
      checkedBarem: readJson('history_lab_checked_barem', {}),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `history-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (jsonText) => {
    const data = JSON.parse(jsonText);
    if (data.level && EXAM_LEVELS.some((l) => l.id === data.level)) setLevel(data.level);
    if (Array.isArray(data.completedLessons)) setCompletedLessons(data.completedLessons);
    if (data.glossaryStatus && typeof data.glossaryStatus === 'object') setGlossaryStatus(data.glossaryStatus);
    if (data.uiuxChecklist && typeof data.uiuxChecklist === 'object') setUiuxChecklist(data.uiuxChecklist);
    if (data.examDrafts && typeof data.examDrafts === 'object') setExamDrafts(data.examDrafts);
    if (data.checkedBarem && typeof data.checkedBarem === 'object') {
      try {
        window.localStorage.setItem('history_lab_checked_barem', JSON.stringify(data.checkedBarem));
      } catch {
        // ignore
      }
    }
  };

  return {
    darkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    level,
    setLevel,
    completedLessons,
    toggleLessonComplete,
    glossaryStatus,
    setTermStatus,
    uiuxChecklist,
    toggleChecklistItem,
    examDrafts,
    updateExamDraft,
    exportData,
    importData,
  };
}
