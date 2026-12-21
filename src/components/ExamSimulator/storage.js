const STORAGE_KEY = 'gcp_pde_exam_simulator_v2';

const DEFAULT_STATE = {
  history: [],
  questionStats: {}, // { [qId]: { attempts, correct, lastCorrect, lastSeen } }
  bookmarkedIds: [],
  activeSessions: {}, // { [examId]: { mode, answers, flagged, eliminated, currentIdx, remainingSec, startedAt, questionIds } }
};

export function loadSimulatorState() {
  if (typeof window === 'undefined') return { ...DEFAULT_STATE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      history: Array.isArray(parsed.history) ? parsed.history : [],
      questionStats: parsed.questionStats && typeof parsed.questionStats === 'object' ? parsed.questionStats : {},
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      activeSessions: parsed.activeSessions && typeof parsed.activeSessions === 'object' ? parsed.activeSessions : {},
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveSimulatorState(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordExamAttempt(attempt, questionResults) {
  const state = loadSimulatorState();
  const nextHistory = [attempt, ...state.history].slice(0, 50);
  const nextStats = { ...state.questionStats };
  const now = Date.now();

  questionResults.forEach(({ id, isCorrect }) => {
    const prev = nextStats[id] || { attempts: 0, correct: 0, lastCorrect: false, lastSeen: 0 };
    nextStats[id] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      lastSeen: now,
    };
  });

  const nextSessions = { ...state.activeSessions };
  if (attempt.examId && nextSessions[attempt.examId]) {
    delete nextSessions[attempt.examId];
  }

  const updated = {
    ...state,
    history: nextHistory,
    questionStats: nextStats,
    activeSessions: nextSessions,
  };
  saveSimulatorState(updated);
  return updated;
}

export function recordSingleQuestionResult(id, isCorrect) {
  const state = loadSimulatorState();
  const prev = state.questionStats[id] || { attempts: 0, correct: 0, lastCorrect: false, lastSeen: 0 };
  const updated = {
    ...state,
    questionStats: {
      ...state.questionStats,
      [id]: {
        attempts: prev.attempts + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
        lastCorrect: isCorrect,
        lastSeen: Date.now(),
      },
    },
  };
  saveSimulatorState(updated);
  return updated;
}

export function toggleBookmarkId(qId) {
  const state = loadSimulatorState();
  const exists = state.bookmarkedIds.includes(qId);
  const bookmarkedIds = exists
    ? state.bookmarkedIds.filter((id) => id !== qId)
    : [...state.bookmarkedIds, qId];
  const updated = { ...state, bookmarkedIds };
  saveSimulatorState(updated);
  return updated;
}

export function saveActiveSession(examId, sessionData) {
  if (!examId) return;
  const state = loadSimulatorState();
  const updated = {
    ...state,
    activeSessions: {
      ...state.activeSessions,
      [examId]: sessionData,
    },
  };
  saveSimulatorState(updated);
}

export function clearActiveSession(examId) {
  if (!examId) return;
  const state = loadSimulatorState();
  if (!state.activeSessions[examId]) return;
  const nextSessions = { ...state.activeSessions };
  delete nextSessions[examId];
  saveSimulatorState({ ...state, activeSessions: nextSessions });
}

export function clearAllProgress() {
  if (typeof window === 'undefined') return { ...DEFAULT_STATE };
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return { ...DEFAULT_STATE };
}
