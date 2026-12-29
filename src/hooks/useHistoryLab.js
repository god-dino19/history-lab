import { useCallback, useEffect, useMemo, useState } from 'react';
import microLessons from '../data/microLessons.json';
import glossaryData from '../data/glossary.json';
import lessonRelations from '../data/lessonRelations.json';
import {
  computeReadinessMetrics,
  getExamCountdown,
  hydrateSrsStore,
  recordSrsReview,
  SRS_STORAGE_KEY,
  toGlossaryLegacyStatus,
  toLessonLegacyStatus,
} from '../utils/srsEngine';
import {
  buildUnifiedErrorList,
  ERROR_NOTEBOOK_KEY,
  markErrorResolved,
  recordErrorEntry,
} from '../utils/drillGenerator';
import { VALID_SCOPES } from '../utils/scopeFilter';

const STORAGE_KEYS = {
  theme: 'history_lab_theme',
  level: 'history_lab_level',
  completedLessons: 'history_lab_completed_lessons',
  lessonMastery: 'history_lab_lesson_mastery',
  glossaryStatus: 'history_lab_glossary_status',
  uiuxChecklist: 'history_lab_uiux_checklist',
  examDrafts: 'history_lab_exam_drafts',
  examScope: 'history_lab_exam_scope',
  lessonViewMode: 'history_lab_lesson_view_mode',
  srsStore: SRS_STORAGE_KEY,
  errorNotebook: ERROR_NOTEBOOK_KEY,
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

export { VALID_SCOPES };
export const VALID_VIEW_MODES = ['study', 'cheatsheet', 'recall'];
export const VALID_MASTERY = ['unseen', 'shaky', 'mastered'];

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

function buildInitialMastery() {
  const savedMastery = readJson(STORAGE_KEYS.lessonMastery, {});
  const savedCompleted = readJson(STORAGE_KEYS.completedLessons, []);
  const merged = { ...(typeof savedMastery === 'object' && savedMastery ? savedMastery : {}) };
  if (Array.isArray(savedCompleted)) {
    for (const id of savedCompleted) {
      if (!merged[id] || merged[id] === 'unseen') {
        merged[id] = 'mastered';
      }
    }
  }
  return merged;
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
      return EXAM_LEVELS.some((l) => l.id === saved) ? saved : 'CAP_TRUONG';
    } catch {
      return 'CAP_TRUONG';
    }
  });

  const [lessonMastery, setLessonMastery] = useState(() => buildInitialMastery());

  const [completedLessons, setCompletedLessons] = useState(() => {
    const mastery = buildInitialMastery();
    return Object.entries(mastery)
      .filter(([, st]) => st === 'mastered')
      .map(([id]) => id);
  });

  const [examScope, setExamScope] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.examScope);
      return VALID_SCOPES.includes(saved) ? saved : '11';
    } catch {
      return '11';
    }
  });

  const [lessonViewMode, setLessonViewMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.lessonViewMode);
      return VALID_VIEW_MODES.includes(saved) ? saved : 'study';
    } catch {
      return 'study';
    }
  });

  const [glossaryStatus, setGlossaryStatus] = useState(() =>
    readJson(STORAGE_KEYS.glossaryStatus, {}),
  );

  const [uiuxChecklist, setUiuxChecklist] = useState(() =>
    readJson(STORAGE_KEYS.uiuxChecklist, {}),
  );

  const [examDrafts, setExamDrafts] = useState(() =>
    readJson(STORAGE_KEYS.examDrafts, {}),
  );

  const [srsStore, setSrsStore] = useState(() =>
    hydrateSrsStore({
      rawSrsStore: readJson(STORAGE_KEYS.srsStore, {}),
      lessonMastery: buildInitialMastery(),
      glossaryStatus: readJson(STORAGE_KEYS.glossaryStatus, {}),
      lessons: microLessons,
      glossary: glossaryData,
    }),
  );

  const [errorStore, setErrorStore] = useState(() => {
    const saved = readJson(STORAGE_KEYS.errorNotebook, {});
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  });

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
      window.localStorage.setItem(STORAGE_KEYS.lessonMastery, JSON.stringify(lessonMastery));
    } catch {
      // ignore
    }
  }, [lessonMastery]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.completedLessons, JSON.stringify(completedLessons));
    } catch {
      // ignore
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.examScope, examScope);
    } catch {
      // ignore
    }
  }, [examScope]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lessonViewMode, lessonViewMode);
    } catch {
      // ignore
    }
  }, [lessonViewMode]);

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

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.srsStore, JSON.stringify(srsStore));
    } catch {
      // ignore
    }
  }, [srsStore]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.errorNotebook, JSON.stringify(errorStore));
    } catch {
      // ignore
    }
  }, [errorStore]);

  const setLessonMasteryStatus = useCallback((lessonId, status) => {
    const legacyStatus = toLessonLegacyStatus(status);
    const nextStatus = VALID_MASTERY.includes(legacyStatus) ? legacyStatus : 'unseen';
    setLessonMastery((prev) => {
      const next = { ...prev, [lessonId]: nextStatus };
      const masteredList = Object.entries(next)
        .filter(([, st]) => st === 'mastered')
        .map(([id]) => id);
      setCompletedLessons(masteredList);
      return next;
    });
    setSrsStore((prev) => {
      const key = `lesson:${lessonId}`;
      return {
        ...prev,
        [key]: recordSrsReview(prev[key], nextStatus, Date.now()),
      };
    });
  }, []);

  const toggleLessonComplete = useCallback(
    (lessonId) => {
      const current = lessonMastery[lessonId] || 'unseen';
      setLessonMasteryStatus(lessonId, current === 'mastered' ? 'unseen' : 'mastered');
    },
    [lessonMastery, setLessonMasteryStatus],
  );

  const setTermStatus = useCallback((termId, status) => {
    const legacyStatus = toGlossaryLegacyStatus(status);
    setGlossaryStatus((prev) => ({ ...prev, [termId]: legacyStatus }));
    setSrsStore((prev) => {
      const key = `glossary:${termId}`;
      return {
        ...prev,
        [key]: recordSrsReview(prev[key], legacyStatus, Date.now()),
      };
    });
  }, []);

  const toggleChecklistItem = useCallback((ruleId) => {
    setUiuxChecklist((prev) => ({ ...prev, [ruleId]: !prev[ruleId] }));
  }, []);

  const updateExamDraft = useCallback((examId, field, value) => {
    setExamDrafts((prev) => ({
      ...prev,
      [examId]: {
        ...(prev[examId] || { layer1: '', layer2: '', layer3: '' }),
        [field]: value,
      },
    }));
  }, []);

  const logError = useCallback((payload) => {
    setErrorStore((prev) => recordErrorEntry(prev, payload, Date.now()));
  }, []);

  const toggleErrorResolved = useCallback(
    (entryId, resolved = true) => {
      setErrorStore((prev) => markErrorResolved(prev, entryId, resolved));
      if (resolved && typeof entryId === 'string' && entryId.startsWith('flashcard:')) {
        const termId = entryId.slice('flashcard:'.length);
        if (termId) {
          setTermStatus(termId, 'mastered');
        }
      }
    },
    [setTermStatus],
  );

  const unifiedErrors = useMemo(
    () =>
      buildUnifiedErrorList({
        errorStore,
        glossaryStatus,
        glossary: glossaryData,
        lessonRelations,
        includeResolved: false,
      }),
    [errorStore, glossaryStatus],
  );

  const allErrorsWithResolved = useMemo(
    () =>
      buildUnifiedErrorList({
        errorStore,
        glossaryStatus,
        glossary: glossaryData,
        lessonRelations,
        includeResolved: true,
      }),
    [errorStore, glossaryStatus],
  );

  const readiness = useMemo(
    () =>
      computeReadinessMetrics({
        lessons: microLessons,
        glossary: glossaryData,
        srsStore,
      }),
    [srsStore],
  );

  const countdown = useMemo(() => getExamCountdown(), []);

  const exportData = useCallback(() => {
    const payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      level,
      examScope,
      lessonViewMode,
      lessonMastery,
      completedLessons,
      glossaryStatus,
      uiuxChecklist,
      examDrafts,
      srsStore,
      errorStore,
      checkedBarem: readJson('history_lab_checked_barem', {}),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `history-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [
    level,
    examScope,
    lessonViewMode,
    lessonMastery,
    completedLessons,
    glossaryStatus,
    uiuxChecklist,
    examDrafts,
    srsStore,
    errorStore,
  ]);

  const importData = useCallback((jsonText) => {
    const data = JSON.parse(jsonText);
    if (!data || typeof data !== 'object') {
      throw new Error('Tệp JSON không hợp lệ.');
    }

    if (data.level && EXAM_LEVELS.some((l) => l.id === data.level)) setLevel(data.level);
    if (data.examScope && VALID_SCOPES.includes(data.examScope)) setExamScope(data.examScope);
    if (data.lessonViewMode && VALID_VIEW_MODES.includes(data.lessonViewMode)) {
      setLessonViewMode(data.lessonViewMode);
    }

    let nextMastery = lessonMastery;
    if (data.lessonMastery && typeof data.lessonMastery === 'object') {
      nextMastery = { ...data.lessonMastery };
      if (Array.isArray(data.completedLessons)) {
        for (const id of data.completedLessons) {
          if (!nextMastery[id] || nextMastery[id] === 'unseen') {
            nextMastery[id] = 'mastered';
          }
        }
      }
      setLessonMastery(nextMastery);
      setCompletedLessons(
        Object.entries(nextMastery)
          .filter(([, st]) => st === 'mastered')
          .map(([id]) => id),
      );
    } else if (Array.isArray(data.completedLessons)) {
      const migrated = {};
      for (const id of data.completedLessons) {
        migrated[id] = 'mastered';
      }
      nextMastery = migrated;
      setLessonMastery(migrated);
      setCompletedLessons(data.completedLessons);
    }

    let nextGlossary = glossaryStatus;
    if (data.glossaryStatus && typeof data.glossaryStatus === 'object') {
      nextGlossary = data.glossaryStatus;
      setGlossaryStatus(nextGlossary);
    }
    if (data.uiuxChecklist && typeof data.uiuxChecklist === 'object') {
      setUiuxChecklist(data.uiuxChecklist);
    }
    if (data.examDrafts && typeof data.examDrafts === 'object') {
      setExamDrafts(data.examDrafts);
    }
    if (data.errorStore && typeof data.errorStore === 'object' && !Array.isArray(data.errorStore)) {
      setErrorStore(data.errorStore);
    }
    setSrsStore(
      hydrateSrsStore({
        rawSrsStore: data.srsStore && typeof data.srsStore === 'object' ? data.srsStore : {},
        lessonMastery: nextMastery,
        glossaryStatus: nextGlossary,
        lessons: microLessons,
        glossary: glossaryData,
      }),
    );

    if (data.checkedBarem && typeof data.checkedBarem === 'object') {
      try {
        window.localStorage.setItem('history_lab_checked_barem', JSON.stringify(data.checkedBarem));
      } catch {
        // ignore
      }
    }

    return {
      ok: true,
      version: data.version || 1,
    };
  }, [glossaryStatus, lessonMastery]);

  return {
    darkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    level,
    setLevel,
    examScope,
    setExamScope,
    lessonViewMode,
    setLessonViewMode,
    lessonMastery,
    setLessonMasteryStatus,
    completedLessons,
    toggleLessonComplete,
    glossaryStatus,
    setTermStatus,
    uiuxChecklist,
    toggleChecklistItem,
    examDrafts,
    updateExamDraft,
    srsStore,
    readiness,
    countdown,
    errorStore,
    unifiedErrors,
    allErrorsWithResolved,
    activeErrorCount: unifiedErrors.length,
    logError,
    toggleErrorResolved,
    exportData,
    importData,
  };
}
