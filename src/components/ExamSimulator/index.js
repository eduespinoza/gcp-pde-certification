import React, { useState, useEffect, useMemo, useCallback } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { DOMAINS, EXAM_CATALOG, PASSING_SCORE } from '@site/src/data/exams/metadata';
import { getExamQuestions } from '@site/src/data/exams';
import {
  loadSimulatorState,
  recordExamAttempt,
  recordSingleQuestionResult,
  toggleBookmarkId,
  saveActiveSession,
  clearActiveSession,
} from './storage';
import styles from './styles.module.css';

function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function isSelectionCorrect(selected = [], correctAnswers = []) {
  if (!Array.isArray(selected) || selected.length !== correctAnswers.length) return false;
  const sortedSel = [...selected].sort();
  const sortedCor = [...correctAnswers].sort();
  return sortedSel.every((v, idx) => v === sortedCor[idx]);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const UI_TEXT = {
  en: {
    questions: 'Questions',
    timeLimit: 'Time Limit',
    passingScore: 'Passing Benchmark',
    multiSelect: 'Multi-Select Qs',
    bestScore: 'Best Score',
    examModeTitle: 'Real Exam Simulation',
    examModeDesc: 'Official Kryterion-style environment: countdown timer, flag for review, option strike-out, zero spoilers until you submit.',
    studyModeTitle: 'Interactive Study Mode',
    studyModeDesc: 'Check each answer immediately with full architectural rationale, exam-day heuristics, distractor analysis & official GCP docs.',
    shuffleLabel: 'Shuffle question order',
    untimedLabel: 'Untimed (disable countdown)',
    startExamBtn: 'Start Simulation',
    startStudyBtn: 'Start Study Session',
    resumeFound: 'You have an unfinished session in progress',
    resumeBtn: 'Resume Session',
    discardBtn: 'Discard & Start Fresh',
    backToHub: '← Exam Center',
    examModePill: 'Exam Mode',
    studyModePill: 'Study Mode',
    pause: 'Pause',
    resume: 'Resume',
    answered: 'Answered',
    flagged: 'Flagged',
    finishBtn: 'Finish & Grade',
    questionOf: (i, n) => `Question ${i} of ${n}`,
    chooseOne: 'Select ONE best answer',
    chooseTwo: 'Select TWO answers',
    strikeHint: 'Click ✕ on the right to cross out eliminated options',
    flagBtn: 'Flag',
    flaggedBtn: 'Flagged',
    bookmarkBtn: 'Save',
    bookmarkedBtn: 'Saved',
    prevBtn: '← Previous',
    nextBtn: 'Next →',
    checkAnswerBtn: 'Check Answer',
    submitExamBtn: 'Submit Exam',
    navigatorTitle: 'Question Navigator',
    filterAll: 'All',
    filterUnanswered: 'Open',
    filterFlagged: 'Flagged',
    legendAnswered: 'Answered',
    legendFlagged: 'Flagged',
    legendCorrect: 'Correct',
    legendIncorrect: 'Missed',
    correctVerdict: '✅ Correct!',
    incorrectVerdict: (ans) => `❌ Incorrect — Correct Answer: ${ans}`,
    rationaleTitle: 'Architectural Rationale',
    examTipLabel: '🎯 Exam-Day Signal:',
    distractorTitle: '⚠️ Why the Other Options Fail (Distractor Breakdown)',
    optionWord: 'Option',
    officialDocs: '📖 Official Google Cloud Documentation ↗',
    kbdHint: 'Shortcuts: A–E select option • ← / → navigate • F flag for review • Enter check (study mode)',
    modalTitle: 'Submit Exam for Grading?',
    modalUnanswered: (n) => `You still have ${n} unanswered question(s).`,
    modalFlagged: (n) => `You have ${n} question(s) flagged for review.`,
    modalReady: 'All questions answered! Ready to see your official-style score report and domain breakdown.',
    modalCancel: 'Keep Reviewing',
    modalConfirm: 'Yes, Grade Exam Now',
    passedBadge: 'PASSED — Certification Benchmark Met',
    failedBadge: 'BELOW BENCHMARK — Review Weak Domains',
    tierMaster: 'Certified Master Readiness',
    tierReady: 'Exam Ready',
    tierBorderline: 'Borderline — Polish Weak Areas',
    tierNeedsWork: 'Needs Deeper Study',
    timeUsed: 'Time Used',
    avgPerQ: 'Avg / Question',
    correctTotal: 'Correct Answers',
    domainBreakdownTitle: 'Performance by Official Exam Blueprint Domain',
    weakDomainNotice: 'Below 70% — Priority Review',
    retryMissedBtn: '🎯 Drill Missed Questions Only',
    retakeExamBtn: '🔄 Retake Exam',
    reviewHeading: 'Detailed Question-by-Question Review',
    reviewAll: 'All',
    reviewIncorrect: 'Incorrect Only',
    reviewFlagged: 'Flagged Only',
    reviewCorrect: 'Correct Only',
    yourAnswer: 'Your Answer',
    noAnswer: 'Unanswered',
    correctAnswerLabel: 'Correct Answer',
    difficultyLabels: {
      official: 'Official Pattern',
      exam: 'Exam Level',
      hardcore: 'Boss Mode',
    },
    minutesUnit: 'min',
    noMatchingFilter: 'No questions match this filter.',
  },
  es: {
    questions: 'Preguntas',
    timeLimit: 'Tiempo Límite',
    passingScore: 'Nota de Aprobado',
    multiSelect: 'Selección Múltiple',
    bestScore: 'Mejor Nota',
    examModeTitle: 'Simulacro Real de Examen',
    examModeDesc: 'Entorno oficial tipo Kryterion: temporizador, marcar para revisar, tachar opciones descartadas y corrección al finalizar.',
    studyModeTitle: 'Modo Estudio Interactivo',
    studyModeDesc: 'Corrige cada pregunta al instante con justificación arquitectónica, señal de examen, análisis de distractores y docs oficiales.',
    shuffleLabel: 'Aleatorizar orden de preguntas',
    untimedLabel: 'Sin límite de tiempo',
    startExamBtn: 'Iniciar Simulacro',
    startStudyBtn: 'Iniciar Modo Estudio',
    resumeFound: 'Tienes una sesión sin terminar guardada',
    resumeBtn: 'Reanudar Sesión',
    discardBtn: 'Descartar y Empezar de Cero',
    backToHub: '← Centro de Exámenes',
    examModePill: 'Simulacro',
    studyModePill: 'Modo Estudio',
    pause: 'Pausar',
    resume: 'Reanudar',
    answered: 'Respondidas',
    flagged: 'Marcadas',
    finishBtn: 'Finalizar y Corregir',
    questionOf: (i, n) => `Pregunta ${i} de ${n}`,
    chooseOne: 'Selecciona UNA mejor respuesta',
    chooseTwo: 'Selecciona DOS respuestas',
    strikeHint: 'Pulsa ✕ a la derecha para tachar opciones descartadas',
    flagBtn: 'Marcar',
    flaggedBtn: 'Marcada',
    bookmarkBtn: 'Guardar',
    bookmarkedBtn: 'Guardada',
    prevBtn: '← Anterior',
    nextBtn: 'Siguiente →',
    checkAnswerBtn: 'Comprobar Respuesta',
    submitExamBtn: 'Entregar Examen',
    navigatorTitle: 'Mapa de Preguntas',
    filterAll: 'Todas',
    filterUnanswered: 'Pend.',
    filterFlagged: 'Marc.',
    legendAnswered: 'Respondida',
    legendFlagged: 'Marcada',
    legendCorrect: 'Correcta',
    legendIncorrect: 'Fallada',
    correctVerdict: '✅ ¡Correcto!',
    incorrectVerdict: (ans) => `❌ Incorrecto — Respuesta Correcta: ${ans}`,
    rationaleTitle: 'Justificación Arquitectónica',
    examTipLabel: '🎯 Señal Clave de Examen:',
    distractorTitle: '⚠️ ¿Por qué fallan las demás opciones? (Análisis de Distractores)',
    optionWord: 'Opción',
    officialDocs: '📖 Documentación Oficial de Google Cloud ↗',
    kbdHint: 'Atajos: A–E seleccionar • ← / → navegar • F marcar • Enter comprobar (modo estudio)',
    modalTitle: '¿Entregar el examen para corregir?',
    modalUnanswered: (n) => `Todavía tienes ${n} pregunta(s) sin responder.`,
    modalFlagged: (n) => `Tienes ${n} pregunta(s) marcada(s) para revisar.`,
    modalReady: '¡Todas las preguntas respondidas! Listo para ver tu informe detallado por dominios.',
    modalCancel: 'Seguir Revisando',
    modalConfirm: 'Sí, Corregir Ahora',
    passedBadge: 'APROBADO — Nivel de Certificación Alcanzado',
    failedBadge: 'POR DEBAJO DEL CORTE — Refuerza Dominios Débiles',
    tierMaster: 'Nivel Maestro Certificado',
    tierReady: 'Listo para el Examen',
    tierBorderline: 'Al Límite — Pule Puntos Débiles',
    tierNeedsWork: 'Necesita Más Práctica',
    timeUsed: 'Tiempo Usado',
    avgPerQ: 'Media / Pregunta',
    correctTotal: 'Aciertos',
    domainBreakdownTitle: 'Rendimiento por Dominio del Temario Oficial',
    weakDomainNotice: 'Menor al 70% — Prioridad de Repaso',
    retryMissedBtn: '🎯 Practicar Solo las Falladas',
    retakeExamBtn: '🔄 Repetir Examen',
    reviewHeading: 'Revisión Detallada Pregunta por Pregunta',
    reviewAll: 'Todas',
    reviewIncorrect: 'Solo Falladas',
    reviewFlagged: 'Solo Marcadas',
    reviewCorrect: 'Solo Correctas',
    yourAnswer: 'Tu Respuesta',
    noAnswer: 'Sin responder',
    correctAnswerLabel: 'Respuesta Correcta',
    difficultyLabels: {
      official: 'Patrón Oficial',
      exam: 'Nivel Examen',
      hardcore: 'Modo Jefe',
    },
    minutesUnit: 'min',
    noMatchingFilter: 'No hay preguntas que coincidan con este filtro.',
  },
};

export default function ExamSimulator({
  examId,
  customQuestions = null,
  customConfig = null,
  initialMode = 'exam',
  autoStart = false,
  onExit = null,
}) {
  const { i18n } = useDocusaurusContext();
  const locale = i18n?.currentLocale === 'es' ? 'es' : 'en';
  const t = UI_TEXT[locale];

  const examMeta = useMemo(() => {
    if (customConfig) return customConfig;
    return EXAM_CATALOG.find((e) => e.id === examId) || EXAM_CATALOG[0];
  }, [examId, customConfig]);

  const baseQuestions = useMemo(() => {
    if (Array.isArray(customQuestions) && customQuestions.length > 0) return customQuestions;
    return getExamQuestions(examMeta.id);
  }, [customQuestions, examMeta]);

  const effectiveExamId = customConfig ? customConfig.id : examMeta.id;
  const defaultDurationSec = (examMeta.durationMinutes || Math.max(15, Math.round(baseQuestions.length * 2.4))) * 60;

  const [simState, setSimState] = useState(() => loadSimulatorState());
  const [phase, setPhase] = useState(autoStart ? 'active' : 'briefing'); // 'briefing' | 'active' | 'results'
  const [mode, setMode] = useState(initialMode); // 'exam' | 'study'
  const [shuffleQs, setShuffleQs] = useState(false);
  const [untimed, setUntimed] = useState(initialMode === 'study');

  const [questions, setQuestions] = useState(baseQuestions);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { [qId]: ['A'] }
  const [checkedIds, setCheckedIds] = useState({}); // study mode checked questions
  const [flagged, setFlagged] = useState({}); // { [qId]: true }
  const [eliminated, setEliminated] = useState({}); // { [qId]: { A: true } }
  const [remainingSec, setRemainingSec] = useState(defaultDurationSec);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [paused, setPaused] = useState(false);

  const [paletteFilter, setPaletteFilter] = useState('all'); // 'all' | 'unanswered' | 'flagged'
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'incorrect' | 'flagged' | 'correct'
  const [reviewDomain, setReviewDomain] = useState('all');

  // Sync baseQuestions if props change
  useEffect(() => {
    setQuestions(baseQuestions);
    if (!autoStart) {
      setPhase('briefing');
    }
  }, [baseQuestions, autoStart]);

  // Countdown & elapsed timer
  useEffect(() => {
    if (phase !== 'active' || paused) return undefined;
    const timer = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (!untimed) {
        setRemainingSec((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, paused, untimed]);

  const finishExam = useCallback(() => {
    setShowSubmitModal(false);
    const results = questions.map((q) => {
      const sel = answers[q.id] || [];
      return {
        id: q.id,
        domain: q.domain,
        isCorrect: isSelectionCorrect(sel, q.correctAnswers),
      };
    });

    const correctCount = results.filter((r) => r.isCorrect).length;
    const totalCount = results.length;
    const scorePct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    const domainScores = {};
    [1, 2, 3, 4, 5].forEach((d) => {
      const dItems = results.filter((r) => r.domain === d);
      if (dItems.length > 0) {
        const dCorrect = dItems.filter((r) => r.isCorrect).length;
        domainScores[d] = {
          correct: dCorrect,
          total: dItems.length,
          pct: Math.round((dCorrect / dItems.length) * 100),
        };
      }
    });

    const attempt = {
      id: `att-${Date.now()}`,
      examId: effectiveExamId,
      examTitle: examMeta[locale]?.shortTitle || examMeta[locale]?.title || examMeta.title || effectiveExamId,
      mode,
      scorePct,
      correctCount,
      totalCount,
      passed: scorePct >= PASSING_SCORE,
      durationSec: elapsedSec,
      domainScores,
      timestamp: Date.now(),
    };

    const nextState = recordExamAttempt(attempt, results);
    setSimState(nextState);
    setPhase('results');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [questions, answers, effectiveExamId, examMeta, locale, mode, elapsedSec]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (phase === 'active' && !untimed && remainingSec === 0) {
      finishExam();
    }
  }, [phase, untimed, remainingSec, finishExam]);

  // Persist active session every change
  useEffect(() => {
    if (phase !== 'active' || customConfig) return;
    saveActiveSession(effectiveExamId, {
      mode,
      untimed,
      answers,
      checkedIds,
      flagged,
      eliminated,
      currentIdx,
      remainingSec,
      elapsedSec,
      questionIds: questions.map((q) => q.id),
      savedAt: Date.now(),
    });
  }, [phase, customConfig, effectiveExamId, mode, untimed, answers, checkedIds, flagged, eliminated, currentIdx, remainingSec, elapsedSec, questions]);

  const currentQuestion = questions[currentIdx] || questions[0];

  const handleOptionToggle = useCallback((q, label) => {
    if (!q) return;
    if (mode === 'study' && checkedIds[q.id]) return;

    setAnswers((prev) => {
      const current = prev[q.id] || [];
      if (q.type === 'multi') {
        if (current.includes(label)) {
          return { ...prev, [q.id]: current.filter((l) => l !== label) };
        }
        if (current.length >= (q.selectCount || 2)) {
          return { ...prev, [q.id]: [...current.slice(1), label] };
        }
        return { ...prev, [q.id]: [...current, label] };
      }
      return { ...prev, [q.id]: [label] };
    });
  }, [mode, checkedIds]);

  const handleCheckStudyAnswer = useCallback((q) => {
    if (!q) return;
    const sel = answers[q.id] || [];
    if (sel.length < (q.selectCount || 1)) return;
    setCheckedIds((prev) => ({ ...prev, [q.id]: true }));
    const correct = isSelectionCorrect(sel, q.correctAnswers);
    const updated = recordSingleQuestionResult(q.id, correct);
    setSimState(updated);
  }, [answers]);

  // Keyboard shortcuts during active exam
  useEffect(() => {
    if (phase !== 'active' || showSubmitModal || !currentQuestion) return undefined;
    const onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const key = e.key.toUpperCase();
      const locQ = currentQuestion[locale] || currentQuestion.en;
      const validLabels = locQ.options.map((o) => o.label);

      if (validLabels.includes(key)) {
        e.preventDefault();
        handleOptionToggle(currentQuestion, key);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((idx) => Math.min(questions.length - 1, idx + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((idx) => Math.max(0, idx - 1));
      } else if (key === 'F') {
        e.preventDefault();
        setFlagged((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
      } else if (e.key === 'Enter' && mode === 'study' && !checkedIds[currentQuestion.id]) {
        const sel = answers[currentQuestion.id] || [];
        if (sel.length >= (currentQuestion.selectCount || 1)) {
          e.preventDefault();
          handleCheckStudyAnswer(currentQuestion);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, showSubmitModal, currentQuestion, locale, questions.length, mode, checkedIds, answers, handleOptionToggle, handleCheckStudyAnswer]);

  const startFresh = (selectedMode = mode, overrideQuestions = null) => {
    const src = overrideQuestions || baseQuestions;
    const ordered = shuffleQs && !overrideQuestions ? shuffleArray(src) : src;
    const dur = overrideQuestions
      ? Math.max(15, Math.round(overrideQuestions.length * 2.4)) * 60
      : defaultDurationSec;
    setQuestions(ordered);
    setMode(selectedMode);
    setAnswers({});
    setCheckedIds({});
    setFlagged({});
    setEliminated({});
    setCurrentIdx(0);
    setRemainingSec(dur);
    setElapsedSec(0);
    setPaused(false);
    setPhase('active');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeSavedSession = () => {
    const saved = simState.activeSessions[effectiveExamId];
    if (!saved) return;
    const byId = Object.fromEntries(baseQuestions.map((q) => [q.id, q]));
    const restoredQs = (saved.questionIds || []).map((id) => byId[id]).filter(Boolean);
    setQuestions(restoredQs.length > 0 ? restoredQs : baseQuestions);
    setMode(saved.mode || 'exam');
    setUntimed(Boolean(saved.untimed));
    setAnswers(saved.answers || {});
    setCheckedIds(saved.checkedIds || {});
    setFlagged(saved.flagged || {});
    setEliminated(saved.eliminated || {});
    setCurrentIdx(Math.min(saved.currentIdx || 0, Math.max(0, restoredQs.length - 1)));
    setRemainingSec(typeof saved.remainingSec === 'number' ? saved.remainingSec : defaultDurationSec);
    setElapsedSec(saved.elapsedSec || 0);
    setPaused(false);
    setPhase('active');
  };

  const handleToggleEliminate = (qId, label) => {
    setEliminated((prev) => ({
      ...prev,
      [qId]: {
        ...(prev[qId] || {}),
        [label]: !(prev[qId] && prev[qId][label]),
      },
    }));
  };

  const handleToggleBookmark = (qId) => {
    const updated = toggleBookmarkId(qId);
    setSimState(updated);
  };

  // Computed metrics
  const answeredCount = questions.filter((q) => (answers[q.id] || []).length >= (q.selectCount || 1)).length;
  const flaggedCount = questions.filter((q) => flagged[q.id]).length;
  const multiCount = baseQuestions.filter((q) => q.type === 'multi').length;

  const domainCounts = useMemo(() => {
    const counts = {};
    baseQuestions.forEach((q) => {
      counts[q.domain] = (counts[q.domain] || 0) + 1;
    });
    return counts;
  }, [baseQuestions]);

  const bestPriorScore = useMemo(() => {
    const prior = simState.history.filter((h) => h.examId === effectiveExamId);
    if (prior.length === 0) return null;
    return Math.max(...prior.map((h) => h.scorePct));
  }, [simState.history, effectiveExamId]);

  const savedSession = !customConfig ? simState.activeSessions[effectiveExamId] : null;

  // =========================================================================
  // PHASE 1: BRIEFING SCREEN
  // =========================================================================
  if (phase === 'briefing') {
    const metaLoc = examMeta[locale] || examMeta.en || examMeta;
    return (
      <div className={styles.simulatorRoot}>
        <div className={styles.briefingCard}>
          <div className={styles.briefingHeader}>
            <div>
              {onExit && (
                <button type="button" className={styles.secondaryBtn} style={{ marginBottom: '0.9rem' }} onClick={onExit}>
                  {t.backToHub}
                </button>
              )}
              <div>
                <span className={styles.examBadge}>{metaLoc.badge || 'GCP PDE'}</span>
              </div>
              <h2 className={styles.briefingTitle}>{metaLoc.title}</h2>
              <p className={styles.briefingSubtitle}>{metaLoc.description || metaLoc.subtitle}</p>
            </div>
            {bestPriorScore !== null && (
              <div className={styles.bestScorePill}>
                🏆 {t.bestScore}: {bestPriorScore}%
              </div>
            )}
          </div>

          {savedSession && (
            <div className={styles.resumeBanner}>
              <div>
                <strong>⏳ {t.resumeFound}</strong>{' '}
                <span style={{ opacity: 0.85, fontSize: '0.9rem' }}>
                  ({Object.keys(savedSession.answers || {}).length}/{baseQuestions.length} {t.answered.toLowerCase()})
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button type="button" className={styles.primaryBtn} onClick={resumeSavedSession}>
                  ▶ {t.resumeBtn}
                </button>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  onClick={() => {
                    clearActiveSession(effectiveExamId);
                    setSimState(loadSimulatorState());
                  }}
                >
                  {t.discardBtn}
                </button>
              </div>
            </div>
          )}

          <div className={styles.statsRow}>
            <div className={styles.statBox}>
              <div className={styles.statValue}>{baseQuestions.length}</div>
              <div className={styles.statLabel}>{t.questions}</div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statValue}>{examMeta.durationMinutes || Math.round(defaultDurationSec / 60)} {t.minutesUnit}</div>
              <div className={styles.statLabel}>{t.timeLimit}</div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statValue}>{PASSING_SCORE}%</div>
              <div className={styles.statLabel}>{t.passingScore}</div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statValue}>{multiCount}</div>
              <div className={styles.statLabel}>{t.multiSelect}</div>
            </div>
          </div>

          <div className={styles.domainChips}>
            {[1, 2, 3, 4, 5].map((dId) => {
              const count = domainCounts[dId] || 0;
              if (!count) return null;
              const d = DOMAINS[dId];
              return (
                <span key={dId} className={styles.domainChip} style={{ borderColor: `${d.color}55` }}>
                  <span>{d.icon}</span>
                  <span>{d[locale].short}</span>
                  <strong style={{ color: d.color }}>({count})</strong>
                </span>
              );
            })}
          </div>

          <div className={styles.modeGrid}>
            <button
              type="button"
              className={`${styles.modeCard} ${mode === 'exam' ? styles.modeCardActive : ''}`}
              onClick={() => {
                setMode('exam');
                setUntimed(false);
              }}
            >
              <div className={styles.modeTitle}>⏱️ {t.examModeTitle}</div>
              <p className={styles.modeDesc}>{t.examModeDesc}</p>
            </button>
            <button
              type="button"
              className={`${styles.modeCard} ${mode === 'study' ? styles.modeCardActive : ''}`}
              onClick={() => {
                setMode('study');
                setUntimed(true);
              }}
            >
              <div className={styles.modeTitle}>📚 {t.studyModeTitle}</div>
              <p className={styles.modeDesc}>{t.studyModeDesc}</p>
            </button>
          </div>

          <div className={styles.optionsBar}>
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={shuffleQs}
                  onChange={(e) => setShuffleQs(e.target.checked)}
                />
                {t.shuffleLabel}
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={untimed}
                  onChange={(e) => setUntimed(e.target.checked)}
                />
                {t.untimedLabel}
              </label>
            </div>

            <button type="button" className={styles.primaryBtn} onClick={() => startFresh(mode)}>
              {mode === 'exam' ? `🚀 ${t.startExamBtn}` : `📘 ${t.startStudyBtn}`}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 3: RESULTS & ANALYTICS REPORT
  // =========================================================================
  if (phase === 'results') {
    const graded = questions.map((q, idx) => {
      const sel = answers[q.id] || [];
      const correct = isSelectionCorrect(sel, q.correctAnswers);
      return { q, idx, sel, correct, isFlagged: Boolean(flagged[q.id]) };
    });

    const correctCount = graded.filter((g) => g.correct).length;
    const totalCount = graded.length;
    const scorePct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const passed = scorePct >= PASSING_SCORE;
    const avgSec = totalCount > 0 ? Math.round(elapsedSec / totalCount) : 0;

    let readinessTier = t.tierNeedsWork;
    if (scorePct >= 88) readinessTier = t.tierMaster;
    else if (scorePct >= 75) readinessTier = t.tierReady;
    else if (scorePct >= 65) readinessTier = t.tierBorderline;

    const ringColor = passed ? '#34a853' : '#ea4335';
    const missedQuestions = graded.filter((g) => !g.correct).map((g) => g.q);

    const filteredReview = graded.filter((g) => {
      if (reviewFilter === 'incorrect' && g.correct) return false;
      if (reviewFilter === 'correct' && !g.correct) return false;
      if (reviewFilter === 'flagged' && !g.isFlagged) return false;
      if (reviewDomain !== 'all' && g.q.domain !== Number(reviewDomain)) return false;
      return true;
    });

    return (
      <div className={styles.simulatorRoot}>
        <div className={styles.resultsHero}>
          <div
            className={styles.scoreRing}
            style={{
              background: `conic-gradient(${ringColor} ${scorePct * 3.6}deg, rgba(128,128,128,0.18) 0deg)`,
            }}
          >
            <div className={styles.scoreRingInner}>
              <span className={styles.scorePctText} style={{ color: ringColor }}>
                {scorePct}%
              </span>
              <span className={styles.scoreSubText}>
                {correctCount} / {totalCount}
              </span>
            </div>
          </div>

          <div>
            <div className={`${styles.passBanner} ${passed ? styles.passTrue : styles.passFalse}`}>
              {passed ? '🏆' : '📌'} {passed ? t.passedBadge : t.failedBadge}
            </div>
            <h2 style={{ margin: '0 0 0.4rem 0', fontSize: '1.5rem' }}>
              {examMeta[locale]?.title || examMeta.title} — {readinessTier}
            </h2>
            <div className={styles.statsRow} style={{ margin: '1rem 0' }}>
              <div className={styles.statBox}>
                <div className={styles.statValue}>{correctCount}/{totalCount}</div>
                <div className={styles.statLabel}>{t.correctTotal}</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statValue}>{formatTime(elapsedSec)}</div>
                <div className={styles.statLabel}>{t.timeUsed}</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statValue}>{avgSec}s</div>
                <div className={styles.statLabel}>{t.avgPerQ}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {missedQuestions.length > 0 && (
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => {
                    setUntimed(true);
                    startFresh('study', missedQuestions);
                  }}
                >
                  {t.retryMissedBtn} ({missedQuestions.length})
                </button>
              )}
              <button type="button" className={styles.secondaryBtn} onClick={() => startFresh(mode)}>
                {t.retakeExamBtn}
              </button>
              {onExit && (
                <button type="button" className={styles.secondaryBtn} onClick={onExit}>
                  {t.backToHub}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Domain Breakdown */}
        <div className={styles.domainBreakdownCard}>
          <h3 style={{ marginTop: 0, marginBottom: '1.15rem' }}>📊 {t.domainBreakdownTitle}</h3>
          {[1, 2, 3, 4, 5].map((dId) => {
            const dItems = graded.filter((g) => g.q.domain === dId);
            if (dItems.length === 0) return null;
            const dCorrect = dItems.filter((g) => g.correct).length;
            const dPct = Math.round((dCorrect / dItems.length) * 100);
            const dMeta = DOMAINS[dId];
            const barColor = dPct >= 75 ? '#34a853' : dPct >= 60 ? '#fbbc04' : '#ea4335';
            return (
              <div key={dId} className={styles.domainBarRow}>
                <div className={styles.domainBarHeader}>
                  <span>
                    {dMeta.icon} {dMeta[locale].name}
                  </span>
                  <span style={{ color: barColor }}>
                    {dCorrect}/{dItems.length} ({dPct}%)
                    {dPct < 70 && (
                      <span style={{ marginLeft: '0.5rem', fontSize: '0.78rem', opacity: 0.9 }}>
                        • {t.weakDomainNotice}
                      </span>
                    )}
                  </span>
                </div>
                <div className={styles.domainBarTrack}>
                  <div
                    className={styles.domainBarFill}
                    style={{ width: `${dPct}%`, backgroundColor: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Question Review */}
        <div className={styles.reviewControls}>
          <h3 style={{ margin: 0 }}>🔍 {t.reviewHeading}</h3>
          <div className={styles.reviewFilterGroup}>
            {[
              ['all', `${t.reviewAll} (${totalCount})`],
              ['incorrect', `${t.reviewIncorrect} (${totalCount - correctCount})`],
              ['flagged', `${t.reviewFlagged} (${flaggedCount})`],
              ['correct', `${t.reviewCorrect} (${correctCount})`],
            ].map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`${styles.chipToggle} ${reviewFilter === val ? styles.chipToggleActive : ''}`}
                onClick={() => setReviewFilter(val)}
              >
                {lbl}
              </button>
            ))}
            <select
              value={reviewDomain}
              onChange={(e) => setReviewDomain(e.target.value)}
              className={styles.chipToggle}
              aria-label="Filter by domain"
            >
              <option value="all">{t.filterAll} Domains</option>
              {[1, 2, 3, 4, 5].map((dId) => (
                <option key={dId} value={dId}>
                  {DOMAINS[dId][locale].short}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredReview.length === 0 ? (
          <div className={styles.reviewItemCard} style={{ textAlign: 'center', opacity: 0.75 }}>
            {t.noMatchingFilter}
          </div>
        ) : (
          filteredReview.map(({ q, idx, sel, correct, isFlagged }) => {
            const locQ = q[locale] || q.en;
            const dMeta = DOMAINS[q.domain];
            return (
              <div
                key={q.id}
                className={`${styles.reviewItemCard} ${correct ? styles.reviewItemCorrect : styles.reviewItemIncorrect}`}
              >
                <div className={styles.questionMetaRow}>
                  <div className={styles.metaBadges}>
                    <span className={styles.qNumberBadge}>#{idx + 1}</span>
                    <span className={styles.domainTag} style={{ color: dMeta.color }}>
                      {dMeta.icon} {dMeta[locale].short} ({q.subdomain})
                    </span>
                    {q.type === 'multi' && <span className={styles.multiBadge}>{t.chooseTwo}</span>}
                    {isFlagged && <span className={styles.multiBadge}>🔖 {t.flaggedBtn}</span>}
                  </div>
                  <span style={{ fontWeight: 800, color: correct ? '#34a853' : '#ea4335', fontSize: '0.88rem' }}>
                    {correct ? t.correctVerdict : `❌ ${t.yourAnswer}: ${sel.length ? sel.join(', ') : t.noAnswer} • ${t.correctAnswerLabel}: ${q.correctAnswers.join(', ')}`}
                  </span>
                </div>

                <div className={styles.questionPrompt}>{locQ.question}</div>
                {q.codeSnippet && <pre className={styles.codeBlock}>{q.codeSnippet}</pre>}

                <div className={styles.optionsStack}>
                  {locQ.options.map((opt) => {
                    const isCor = q.correctAnswers.includes(opt.label);
                    const isSel = sel.includes(opt.label);
                    let cls = `${styles.optionCard} ${styles.optionLocked}`;
                    if (isCor && isSel) cls += ` ${styles.optionCorrect}`;
                    else if (isCor && !isSel) cls += ` ${styles.optionMissed}`;
                    else if (!isCor && isSel) cls += ` ${styles.optionIncorrect}`;
                    return (
                      <div key={opt.label} className={cls}>
                        <span className={`${styles.optionControl} ${q.type === 'multi' ? styles.optionControlSquare : ''}`}>
                          {opt.label}
                        </span>
                        <span className={styles.optionText}>{opt.text}</span>
                      </div>
                    );
                  })}
                </div>

                <div className={styles.explanationPanel}>
                  <div className={styles.explanationSectionTitle}>💡 {t.rationaleTitle}</div>
                  <div className={styles.explanationText}>{locQ.explanation}</div>
                  {locQ.examTip && (
                    <div className={styles.examTipBox}>
                      <strong>{t.examTipLabel}</strong> {locQ.examTip}
                    </div>
                  )}
                  {locQ.distractors && Object.keys(locQ.distractors).length > 0 && (
                    <div className={styles.distractorBlock}>
                      <div className={styles.distractorTitle}>{t.distractorTitle}</div>
                      {Object.entries(locQ.distractors).map(([lbl, reason]) => (
                        <div key={lbl} className={styles.distractorRow}>
                          <span className={styles.distractorKey}>• {t.optionWord} {lbl}: </span>
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className={styles.docLinkRow}>
                    <div className={styles.tagChips}>
                      {(q.tags || []).map((tag) => (
                        <span key={tag} className={styles.tagChip}>#{tag}</span>
                      ))}
                    </div>
                    {q.docUrl && (
                      <a href={q.docUrl} target="_blank" rel="noopener noreferrer">
                        {t.officialDocs}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    );
  }

  // =========================================================================
  // PHASE 2: ACTIVE EXAM / STUDY WORKSPACE
  // =========================================================================
  const locQ = currentQuestion[locale] || currentQuestion.en;
  const dMeta = DOMAINS[currentQuestion.domain];
  const selectedForQ = answers[currentQuestion.id] || [];
  const isStudyChecked = mode === 'study' && Boolean(checkedIds[currentQuestion.id]);
  const isCurrentCorrect = isStudyChecked && isSelectionCorrect(selectedForQ, currentQuestion.correctAnswers);
  const isBookmarked = simState.bookmarkedIds.includes(currentQuestion.id);
  const isFlagged = Boolean(flagged[currentQuestion.id]);
  const eliminatedForQ = eliminated[currentQuestion.id] || {};

  let timerClass = styles.timerBox;
  if (!untimed && remainingSec <= 300) timerClass += ` ${styles.timerCritical}`;
  else if (!untimed && remainingSec <= 900) timerClass += ` ${styles.timerWarning}`;

  const paletteItems = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      if (paletteFilter === 'unanswered') return (answers[q.id] || []).length < (q.selectCount || 1);
      if (paletteFilter === 'flagged') return Boolean(flagged[q.id]);
      return true;
    });

  return (
    <div className={styles.simulatorRoot}>
      {/* Sticky Top Control Bar */}
      <div className={styles.examTopBar}>
        <div className={styles.topBarLeft}>
          {onExit && (
            <button type="button" className={styles.secondaryBtn} style={{ padding: '0.4rem 0.75rem', fontSize: '0.82rem' }} onClick={onExit}>
              ←
            </button>
          )}
          <span className={styles.topBarTitle}>{examMeta[locale]?.shortTitle || examMeta[locale]?.title || examMeta.title}</span>
          <span className={styles.modePill}>{mode === 'exam' ? t.examModePill : t.studyModePill}</span>
        </div>

        <div className={styles.topBarCenter}>
          <span className={styles.progressStat}>
            {t.answered}: <strong>{answeredCount}/{questions.length}</strong>
          </span>
          <span className={styles.progressStat}>
            🔖 <strong>{flaggedCount}</strong>
          </span>
          {!untimed ? (
            <div className={timerClass}>
              <span>⏱️</span>
              <span>{formatTime(remainingSec)}</span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'inherit',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  marginLeft: '0.2rem',
                }}
              >
                {paused ? `▶ ${t.resume}` : `⏸ ${t.pause}`}
              </button>
            </div>
          ) : (
            <div className={styles.timerBox}>
              <span>⏳ {formatTime(elapsedSec)}</span>
            </div>
          )}
          <button
            type="button"
            className={styles.successBtn}
            style={{ padding: '0.48rem 1rem', fontSize: '0.85rem' }}
            onClick={() => setShowSubmitModal(true)}
          >
            ✓ {t.finishBtn}
          </button>
        </div>
      </div>

      {/* Main 2-Column Exam Workspace */}
      <div className={styles.examLayout}>
        <div className={styles.questionStage}>
          <div className={styles.questionMetaRow}>
            <div className={styles.metaBadges}>
              <span className={styles.qNumberBadge}>
                {t.questionOf(currentIdx + 1, questions.length)}
              </span>
              <span className={styles.domainTag} style={{ color: dMeta.color }}>
                {dMeta.icon} {dMeta[locale].short} • {currentQuestion.subdomain}
              </span>
              {currentQuestion.type === 'multi' && (
                <span className={styles.multiBadge}>✦ {t.chooseTwo}</span>
              )}
              <span
                className={`${styles.difficultyBadge} ${
                  currentQuestion.difficulty === 'hardcore' ? styles.difficultyHardcore : ''
                }`}
              >
                {t.difficultyLabels[currentQuestion.difficulty] || currentQuestion.difficulty}
              </span>
            </div>

            <div className={styles.questionActions}>
              <button
                type="button"
                className={`${styles.iconToggleBtn} ${isFlagged ? styles.flagActive : ''}`}
                onClick={() => setFlagged((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }))}
              >
                🔖 {isFlagged ? t.flaggedBtn : t.flagBtn}
              </button>
              <button
                type="button"
                className={`${styles.iconToggleBtn} ${isBookmarked ? styles.bookmarkActive : ''}`}
                onClick={() => handleToggleBookmark(currentQuestion.id)}
              >
                {isBookmarked ? '⭐' : '☆'} {isBookmarked ? t.bookmarkedBtn : t.bookmarkBtn}
              </button>
            </div>
          </div>

          <div className={styles.questionPrompt}>{locQ.question}</div>

          {currentQuestion.codeSnippet && (
            <pre className={styles.codeBlock}>{currentQuestion.codeSnippet}</pre>
          )}

          <div className={styles.selectHint}>
            <span>{currentQuestion.type === 'multi' ? `☑️ ${t.chooseTwo}` : `🔘 ${t.chooseOne}`}</span>
            <span style={{ opacity: 0.7 }}>{t.strikeHint}</span>
          </div>

          <div className={styles.optionsStack}>
            {locQ.options.map((opt) => {
              const isSel = selectedForQ.includes(opt.label);
              const isElim = Boolean(eliminatedForQ[opt.label]);
              const isCor = currentQuestion.correctAnswers.includes(opt.label);

              let cardClass = styles.optionCard;
              if (isStudyChecked) {
                cardClass += ` ${styles.optionLocked}`;
                if (isCor && isSel) cardClass += ` ${styles.optionCorrect}`;
                else if (isCor && !isSel) cardClass += ` ${styles.optionMissed}`;
                else if (!isCor && isSel) cardClass += ` ${styles.optionIncorrect}`;
              } else {
                if (isSel) cardClass += ` ${styles.optionSelected}`;
                if (isElim) cardClass += ` ${styles.optionEliminated}`;
              }

              return (
                <div key={opt.label} className={styles.optionRow}>
                  <button
                    type="button"
                    className={cardClass}
                    onClick={() => handleOptionToggle(currentQuestion, opt.label)}
                  >
                    <span
                      className={`${styles.optionControl} ${
                        currentQuestion.type === 'multi' ? styles.optionControlSquare : ''
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className={styles.optionText}>{opt.text}</span>
                  </button>
                  {!isStudyChecked && (
                    <button
                      type="button"
                      className={`${styles.strikeBtn} ${isElim ? styles.strikeBtnActive : ''}`}
                      title="Cross out option"
                      onClick={() => handleToggleEliminate(currentQuestion.id, opt.label)}
                    >
                      ✕
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Study Mode Immediate Explanation */}
          {isStudyChecked && (
            <div className={styles.explanationPanel}>
              <div
                className={`${styles.resultVerdict} ${
                  isCurrentCorrect ? styles.verdictCorrect : styles.verdictIncorrect
                }`}
              >
                {isCurrentCorrect
                  ? t.correctVerdict
                  : t.incorrectVerdict(currentQuestion.correctAnswers.join(', '))}
              </div>

              <div className={styles.explanationSectionTitle}>💡 {t.rationaleTitle}</div>
              <div className={styles.explanationText}>{locQ.explanation}</div>

              {locQ.examTip && (
                <div className={styles.examTipBox}>
                  <strong>{t.examTipLabel}</strong> {locQ.examTip}
                </div>
              )}

              {locQ.distractors && Object.keys(locQ.distractors).length > 0 && (
                <div className={styles.distractorBlock}>
                  <div className={styles.distractorTitle}>{t.distractorTitle}</div>
                  {Object.entries(locQ.distractors).map(([lbl, reason]) => (
                    <div key={lbl} className={styles.distractorRow}>
                      <span className={styles.distractorKey}>• {t.optionWord} {lbl}: </span>
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className={styles.docLinkRow}>
                <div className={styles.tagChips}>
                  {(currentQuestion.tags || []).map((tag) => (
                    <span key={tag} className={styles.tagChip}>#{tag}</span>
                  ))}
                </div>
                {currentQuestion.docUrl && (
                  <a href={currentQuestion.docUrl} target="_blank" rel="noopener noreferrer">
                    {t.officialDocs}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Bottom Stage Navigation */}
          <div className={styles.stageFooter}>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              {t.prevBtn}
            </button>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              {mode === 'study' && !isStudyChecked && (
                <button
                  type="button"
                  className={styles.primaryBtn}
                  disabled={selectedForQ.length < (currentQuestion.selectCount || 1)}
                  onClick={() => handleCheckStudyAnswer(currentQuestion)}
                >
                  ✓ {t.checkAnswerBtn}
                </button>
              )}

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  className={mode === 'study' && !isStudyChecked ? styles.secondaryBtn : styles.primaryBtn}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                >
                  {t.nextBtn}
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.successBtn}
                  onClick={() => setShowSubmitModal(true)}
                >
                  🏁 {t.submitExamBtn}
                </button>
              )}
            </div>
          </div>

          <div className={styles.kbdHint}>{t.kbdHint}</div>
        </div>

        {/* Right Navigator Palette */}
        <aside className={styles.palettePanel}>
          <div className={styles.paletteTitle}>
            <span>{t.navigatorTitle}</span>
            <span style={{ color: 'var(--ifm-color-primary)' }}>
              {Math.round((answeredCount / Math.max(1, questions.length)) * 100)}%
            </span>
          </div>

          <div className={styles.paletteFilters}>
            {[
              ['all', t.filterAll],
              ['unanswered', `${t.filterUnanswered} (${questions.length - answeredCount})`],
              ['flagged', `${t.filterFlagged} (${flaggedCount})`],
            ].map(([fKey, fLabel]) => (
              <button
                key={fKey}
                type="button"
                className={`${styles.paletteFilterBtn} ${
                  paletteFilter === fKey ? styles.paletteFilterActive : ''
                }`}
                onClick={() => setPaletteFilter(fKey)}
              >
                {fLabel}
              </button>
            ))}
          </div>

          <div className={styles.paletteGrid}>
            {paletteItems.map(({ q, idx }) => {
              const sel = answers[q.id] || [];
              const isAns = sel.length >= (q.selectCount || 1);
              const isCur = idx === currentIdx;
              const isFlg = Boolean(flagged[q.id]);
              const isChk = mode === 'study' && Boolean(checkedIds[q.id]);
              const isCor = isChk && isSelectionCorrect(sel, q.correctAnswers);

              let cellCls = styles.paletteCell;
              if (isChk) {
                cellCls += isCor ? ` ${styles.paletteCorrect}` : ` ${styles.paletteIncorrect}`;
              } else if (isAns) {
                cellCls += ` ${styles.paletteAnswered}`;
              }
              if (isCur) cellCls += ` ${styles.paletteCurrent}`;

              return (
                <button
                  key={q.id}
                  type="button"
                  className={cellCls}
                  onClick={() => setCurrentIdx(idx)}
                >
                  {idx + 1}
                  {isFlg && <span className={styles.paletteFlagDot} />}
                </button>
              );
            })}
          </div>

          <div className={styles.paletteLegend}>
            <span className={styles.legendItem}>
              <span className={styles.legendSwatch} style={{ background: 'rgba(66,133,244,0.45)' }} />
              {t.legendAnswered}
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendSwatch} style={{ background: '#fbbc04' }} />
              {t.legendFlagged}
            </span>
            {mode === 'study' && (
              <>
                <span className={styles.legendItem}>
                  <span className={styles.legendSwatch} style={{ background: '#34a853' }} />
                  {t.legendCorrect}
                </span>
                <span className={styles.legendItem}>
                  <span className={styles.legendSwatch} style={{ background: '#ea4335' }} />
                  {t.legendIncorrect}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            className={styles.successBtn}
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => setShowSubmitModal(true)}
          >
            🏁 {t.finishBtn}
          </button>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className={styles.modalBackdrop} onClick={() => setShowSubmitModal(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0 }}>🏁 {t.modalTitle}</h3>
            {questions.length - answeredCount > 0 && (
              <p style={{ color: '#fbbc04', fontWeight: 600 }}>
                ⚠️ {t.modalUnanswered(questions.length - answeredCount)}
              </p>
            )}
            {flaggedCount > 0 && (
              <p style={{ opacity: 0.9 }}>🔖 {t.modalFlagged(flaggedCount)}</p>
            )}
            {questions.length - answeredCount === 0 && (
              <p style={{ opacity: 0.9 }}>✅ {t.modalReady}</p>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.7rem', marginTop: '1.5rem' }}>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setShowSubmitModal(false)}
              >
                {t.modalCancel}
              </button>
              <button type="button" className={styles.successBtn} onClick={finishExam}>
                {t.modalConfirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
