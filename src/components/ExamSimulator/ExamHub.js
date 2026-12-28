import React, { useState, useMemo } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { DOMAINS, EXAM_CATALOG } from '@site/src/data/exams/metadata';
import { ALL_QUESTIONS, getExamQuestions } from '@site/src/data/exams';
import ExamSimulator from './index';
import { loadSimulatorState, clearAllProgress } from './storage';
import styles from './styles.module.css';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const HUB_TEXT = {
  en: {
    badge: 'Official Blueprint • 170 Exam-Caliber Questions • EN & ES',
    title: 'GCP Professional Data Engineer Exam Simulator',
    subtitle: 'Full-length 2-hour certification simulations, official-pattern diagnostics, Boss-Mode troubleshooting, multi-select (Choose TWO) questions, and custom domain drills.',
    statBank: 'Question Bank',
    statPracticed: 'Practiced',
    statAccuracy: 'Overall Accuracy',
    statMissed: 'Missed Queue',
    statSaved: 'Bookmarked',
    domainMasteryHeading: 'Cumulative Mastery by Official Exam Domain',
    notAttemptedYet: 'Not attempted yet',
    examsHeading: 'Certification Mock Exams & Official Diagnostic',
    launchExam: '⏱️ Exam Mode',
    launchStudy: '📚 Study Mode',
    bestLabel: 'Best',
    qsUnit: 'Qs',
    minUnit: 'min',
    builderHeading: '⚡ Custom Practice Drill Builder',
    builderDesc: 'Build a targeted practice test focused on specific blueprint domains, boss-mode troubleshooting, multi-select questions, or your missed/bookmarked bank.',
    builderDomains: '1. Blueprint Domains',
    builderDifficulty: '2. Difficulty Level',
    builderFocus: '3. Smart Filter',
    builderSize: '4. Length & Mode',
    allDomains: 'All 5 Domains',
    diffAll: 'All Levels',
    diffOfficial: 'Official Pattern',
    diffExam: 'Exam Level',
    diffHardcore: 'Boss Mode',
    focusAll: 'All Questions',
    focusUnseen: 'Only Unseen',
    focusMissed: 'Only Missed',
    focusBookmarked: 'Bookmarked',
    focusMulti: 'Multi-Select (Choose TWO)',
    focusCode: 'With SQL / Beam / CLI Code',
    modeStudy: 'Study Mode',
    modeExam: 'Timed Exam',
    matchingLabel: (n) => `${n} matching questions available`,
    startDrillBtn: '🚀 Launch Custom Drill',
    quickDrillMissed: '🎯 Drill All Missed Questions',
    quickDrillSaved: '⭐ Drill Bookmarked Questions',
    historyHeading: 'Recent Exam Attempts',
    colDate: 'Date',
    colExam: 'Exam',
    colMode: 'Mode',
    colScore: 'Score',
    colStatus: 'Result',
    colTime: 'Duration',
    passWord: 'PASS',
    failWord: 'REVIEW',
    resetProgress: 'Reset All Local Progress',
    resetConfirm: 'Reset all saved exam history, domain mastery stats, and bookmarks?',
    customTitle: 'Custom Targeted Drill',
  },
  es: {
    badge: 'Blueprint Oficial • 170 Preguntas Nivel Examen • EN & ES',
    title: 'Simulador de Examen GCP Professional Data Engineer',
    subtitle: 'Simulacros completos de 2 horas, diagnóstico estilo oficial, Modo Jefe de troubleshooting, preguntas de selección múltiple (Elige DOS) y entrenamientos a medida.',
    statBank: 'Banco de Preguntas',
    statPracticed: 'Practicadas',
    statAccuracy: 'Precisión Global',
    statMissed: 'Pendientes de Repaso',
    statSaved: 'Guardadas',
    domainMasteryHeading: 'Dominio Acumulado por Sección Oficial del Examen',
    notAttemptedYet: 'Sin intentos aún',
    examsHeading: 'Simulacros Completos y Diagnóstico Oficial',
    launchExam: '⏱️ Modo Simulacro',
    launchStudy: '📚 Modo Estudio',
    bestLabel: 'Mejor',
    qsUnit: 'Pregs',
    minUnit: 'min',
    builderHeading: '⚡ Generador de Entrenamiento Personalizado',
    builderDesc: 'Crea un test a medida filtrando por dominios del temario, dificultad Modo Jefe, preguntas de selección múltiple, fragmentos SQL/Beam o tus preguntas falladas.',
    builderDomains: '1. Dominios del Temario',
    builderDifficulty: '2. Nivel de Dificultad',
    builderFocus: '3. Filtro Inteligente',
    builderSize: '4. Longitud y Modo',
    allDomains: 'Los 5 Dominios',
    diffAll: 'Todos los Niveles',
    diffOfficial: 'Patrón Oficial',
    diffExam: 'Nivel Examen',
    diffHardcore: 'Modo Jefe',
    focusAll: 'Todas las Preguntas',
    focusUnseen: 'Solo No Vistas',
    focusMissed: 'Solo Falladas',
    focusBookmarked: 'Guardadas (⭐)',
    focusMulti: 'Selección Múltiple (Elige DOS)',
    focusCode: 'Con Código SQL / Beam / CLI',
    modeStudy: 'Modo Estudio',
    modeExam: 'Simulacro Cronometrado',
    matchingLabel: (n) => `${n} preguntas coinciden con tus filtros`,
    startDrillBtn: '🚀 Iniciar Test Personalizado',
    quickDrillMissed: '🎯 Repasar Todas las Falladas',
    quickDrillSaved: '⭐ Practicar Guardadas',
    historyHeading: 'Historial de Intentos Recientes',
    colDate: 'Fecha',
    colExam: 'Examen',
    colMode: 'Modo',
    colScore: 'Nota',
    colStatus: 'Estado',
    colTime: 'Duración',
    passWord: 'APROBADO',
    failWord: 'REPASAR',
    resetProgress: 'Reiniciar Todo el Progreso Local',
    resetConfirm: '¿Seguro que quieres borrar todo tu historial de exámenes, estadísticas y marcadores?',
    customTitle: 'Entrenamiento Personalizado',
  },
};

export default function ExamHub() {
  const { i18n } = useDocusaurusContext();
  const locale = i18n?.currentLocale === 'es' ? 'es' : 'en';
  const t = HUB_TEXT[locale];

  const [simState, setSimState] = useState(() => loadSimulatorState());
  const [activeLaunch, setActiveLaunch] = useState(null);
  // activeLaunch: { examId, mode, autoStart } | { customQuestions, customConfig, mode, autoStart }

  // Custom Drill Builder state
  const [selectedDomains, setSelectedDomains] = useState([1, 2, 3, 4, 5]);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedFocus, setSelectedFocus] = useState('all');
  const [drillLength, setDrillLength] = useState(20);
  const [drillMode, setDrillMode] = useState('study');

  const refreshState = () => setSimState(loadSimulatorState());

  // Global stats
  const practicedIds = Object.keys(simState.questionStats);
  const totalAttempts = practicedIds.reduce((sum, id) => sum + (simState.questionStats[id]?.attempts || 0), 0);
  const totalCorrect = practicedIds.reduce((sum, id) => sum + (simState.questionStats[id]?.correct || 0), 0);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const missedQuestionIds = useMemo(
    () => practicedIds.filter((id) => simState.questionStats[id] && !simState.questionStats[id].lastCorrect),
    [practicedIds, simState.questionStats]
  );

  // Domain mastery stats
  const domainMastery = useMemo(() => {
    return [1, 2, 3, 4, 5].map((dId) => {
      const qs = ALL_QUESTIONS.filter((q) => q.domain === dId);
      let seen = 0;
      let lastOk = 0;
      qs.forEach((q) => {
        const st = simState.questionStats[q.id];
        if (st && st.attempts > 0) {
          seen += 1;
          if (st.lastCorrect) lastOk += 1;
        }
      });
      return {
        domain: DOMAINS[dId],
        total: qs.length,
        seen,
        accuracy: seen > 0 ? Math.round((lastOk / seen) * 100) : null,
      };
    });
  }, [simState.questionStats]);

  // Custom drill matching questions
  const matchingCustomQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (!selectedDomains.includes(q.domain)) return false;
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      if (selectedFocus === 'unseen' && simState.questionStats[q.id]?.attempts > 0) return false;
      if (selectedFocus === 'missed' && (!simState.questionStats[q.id] || simState.questionStats[q.id].lastCorrect)) return false;
      if (selectedFocus === 'bookmarked' && !simState.bookmarkedIds.includes(q.id)) return false;
      if (selectedFocus === 'multi' && q.type !== 'multi') return false;
      if (selectedFocus === 'code' && !q.codeSnippet) return false;
      return true;
    });
  }, [selectedDomains, selectedDifficulty, selectedFocus, simState.questionStats, simState.bookmarkedIds]);

  const toggleDomain = (dId) => {
    setSelectedDomains((prev) => {
      if (prev.includes(dId)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((d) => d !== dId);
      }
      return [...prev, dId].sort();
    });
  };

  const launchCustomDrill = (qsPool, titleOverride = null, modeOverride = drillMode) => {
    const picked = shuffleArray(qsPool).slice(0, titleOverride ? qsPool.length : drillLength);
    if (picked.length === 0) return;
    setActiveLaunch({
      customQuestions: picked,
      customConfig: {
        id: `custom-${Date.now()}`,
        durationMinutes: Math.max(10, Math.round(picked.length * 2.4)),
        en: { title: titleOverride || t.customTitle, shortTitle: titleOverride || t.customTitle, badge: 'Custom Drill' },
        es: { title: titleOverride || t.customTitle, shortTitle: titleOverride || t.customTitle, badge: 'Test a Medida' },
      },
      mode: modeOverride,
      autoStart: true,
    });
  };

  // If inside an active exam simulator view
  if (activeLaunch) {
    return (
      <div className={styles.hubContainer}>
        <ExamSimulator
          examId={activeLaunch.examId}
          customQuestions={activeLaunch.customQuestions}
          customConfig={activeLaunch.customConfig}
          initialMode={activeLaunch.mode}
          autoStart={activeLaunch.autoStart}
          onExit={() => {
            refreshState();
            setActiveLaunch(null);
            if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    );
  }

  return (
    <div className={styles.hubContainer}>
      {/* Hero Telemetry */}
      <section className={styles.hubHero}>
        <span className={styles.examBadge}>{t.badge}</span>
        <h1 className={styles.hubTitle}>{t.title}</h1>
        <p className={styles.briefingSubtitle} style={{ margin: '0 auto 1.5rem auto' }}>
          {t.subtitle}
        </p>

        <div className={styles.statsRow} style={{ maxWidth: '920px', margin: '0 auto' }}>
          <div className={styles.statBox}>
            <div className={styles.statValue}>{ALL_QUESTIONS.length}</div>
            <div className={styles.statLabel}>{t.statBank}</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statValue}>
              {practicedIds.length}/{ALL_QUESTIONS.length}
            </div>
            <div className={styles.statLabel}>{t.statPracticed}</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statValue} style={{ color: overallAccuracy >= 70 ? '#34a853' : 'var(--ifm-color-primary)' }}>
              {totalAttempts > 0 ? `${overallAccuracy}%` : '—'}
            </div>
            <div className={styles.statLabel}>{t.statAccuracy}</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statValue} style={{ color: missedQuestionIds.length > 0 ? '#ea4335' : '#34a853' }}>
              {missedQuestionIds.length}
            </div>
            <div className={styles.statLabel}>{t.statMissed}</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statValue} style={{ color: '#fbbc04' }}>
              {simState.bookmarkedIds.length}
            </div>
            <div className={styles.statLabel}>{t.statSaved}</div>
          </div>
        </div>

        {(missedQuestionIds.length > 0 || simState.bookmarkedIds.length > 0) && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
            {missedQuestionIds.length > 0 && (
              <button
                type="button"
                className={styles.dangerBtn}
                onClick={() =>
                  launchCustomDrill(
                    ALL_QUESTIONS.filter((q) => missedQuestionIds.includes(q.id)),
                    t.quickDrillMissed,
                    'study'
                  )
                }
              >
                {t.quickDrillMissed} ({missedQuestionIds.length})
              </button>
            )}
            {simState.bookmarkedIds.length > 0 && (
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() =>
                  launchCustomDrill(
                    ALL_QUESTIONS.filter((q) => simState.bookmarkedIds.includes(q.id)),
                    t.quickDrillSaved,
                    'study'
                  )
                }
              >
                {t.quickDrillSaved} ({simState.bookmarkedIds.length})
              </button>
            )}
          </div>
        )}
      </section>

      {/* Official Exams Catalog */}
      <h2 style={{ marginBottom: '1rem' }}>📝 {t.examsHeading}</h2>
      <div className={styles.hubGrid}>
        {EXAM_CATALOG.map((exam) => {
          const loc = exam[locale] || exam.en;
          const qs = getExamQuestions(exam.id);
          const multiCnt = qs.filter((q) => q.type === 'multi').length;
          const prior = simState.history.filter((h) => h.examId === exam.id);
          const best = prior.length > 0 ? Math.max(...prior.map((h) => h.scorePct)) : null;

          return (
            <div key={exam.id} className={styles.examCatalogCard}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <span
                    className={styles.examBadge}
                    style={{
                      marginBottom: 0,
                      borderColor: `${exam.badgeColor}66`,
                      background: `${exam.badgeColor}1f`,
                      color: exam.badgeColor,
                    }}
                  >
                    {loc.badge}
                  </span>
                  {best !== null && (
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: best >= 70 ? '#34a853' : '#fbbc04',
                      }}
                    >
                      🏆 {t.bestLabel}: {best}%
                    </span>
                  )}
                </div>

                <h3 style={{ margin: '0.2rem 0 0.5rem 0', fontSize: '1.15rem' }}>{loc.title}</h3>
                <p style={{ fontSize: '0.88rem', opacity: 0.84, lineHeight: 1.5, marginBottom: '0.9rem' }}>
                  {loc.subtitle}
                </p>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.15rem', fontSize: '0.78rem', fontWeight: 700, opacity: 0.8 }}>
                  <span>📋 {qs.length} {t.qsUnit}</span>
                  <span>•</span>
                  <span>⏱️ {exam.durationMinutes} {t.minUnit}</span>
                  <span>•</span>
                  <span>☑️ {multiCnt} Multi-Select</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  style={{ flex: 1, justifyContent: 'center', padding: '0.6rem 0.9rem', fontSize: '0.86rem' }}
                  onClick={() => setActiveLaunch({ examId: exam.id, mode: 'exam', autoStart: false })}
                >
                  {t.launchExam}
                </button>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  style={{ flex: 1, justifyContent: 'center', padding: '0.6rem 0.9rem', fontSize: '0.86rem' }}
                  onClick={() => setActiveLaunch({ examId: exam.id, mode: 'study', autoStart: true })}
                >
                  {t.launchStudy}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Domain Mastery Matrix */}
      <h2 style={{ marginBottom: '1rem' }}>📊 {t.domainMasteryHeading}</h2>
      <div className={styles.masteryGrid}>
        {domainMastery.map(({ domain, total, seen, accuracy }) => {
          const barColor =
            accuracy === null ? 'var(--ifm-color-emphasis-300)' : accuracy >= 75 ? '#34a853' : accuracy >= 60 ? '#fbbc04' : '#ea4335';
          return (
            <div key={domain.id} className={styles.masteryCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                <span style={{ fontWeight: 800, fontSize: '0.88rem' }}>
                  {domain.icon} {domain[locale].short}
                </span>
                <span style={{ fontSize: '0.75rem', opacity: 0.72, fontWeight: 700 }}>
                  ~{domain.weight}%
                </span>
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: accuracy !== null ? barColor : 'inherit', marginBottom: '0.35rem' }}>
                {accuracy !== null ? `${accuracy}%` : '—'}
              </div>
              <div className={styles.domainBarTrack} style={{ marginBottom: '0.45rem' }}>
                <div
                  className={styles.domainBarFill}
                  style={{ width: `${accuracy || 0}%`, backgroundColor: barColor }}
                />
              </div>
              <div style={{ fontSize: '0.76rem', opacity: 0.72 }}>
                {seen > 0 ? `${seen} / ${total} ${t.statPracticed.toLowerCase()}` : t.notAttemptedYet}
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Practice Drill Builder */}
      <section className={styles.customBuilderCard}>
        <h2 style={{ marginTop: 0, marginBottom: '0.35rem' }}>{t.builderHeading}</h2>
        <p style={{ opacity: 0.82, fontSize: '0.92rem', marginBottom: '1rem' }}>{t.builderDesc}</p>

        <div className={styles.builderGrid}>
          <div>
            <div className={styles.builderGroupTitle}>{t.builderDomains}</div>
            <div className={styles.chipToggleGroup}>
              <button
                type="button"
                className={`${styles.chipToggle} ${selectedDomains.length === 5 ? styles.chipToggleActive : ''}`}
                onClick={() => setSelectedDomains([1, 2, 3, 4, 5])}
              >
                {t.allDomains}
              </button>
              {[1, 2, 3, 4, 5].map((dId) => (
                <button
                  key={dId}
                  type="button"
                  className={`${styles.chipToggle} ${selectedDomains.includes(dId) ? styles.chipToggleActive : ''}`}
                  onClick={() => toggleDomain(dId)}
                >
                  {DOMAINS[dId].icon} D{dId}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.builderGroupTitle}>{t.builderDifficulty}</div>
            <div className={styles.chipToggleGroup}>
              {[
                ['all', t.diffAll],
                ['official', t.diffOfficial],
                ['exam', t.diffExam],
                ['hardcore', t.diffHardcore],
              ].map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  className={`${styles.chipToggle} ${selectedDifficulty === val ? styles.chipToggleActive : ''}`}
                  onClick={() => setSelectedDifficulty(val)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.builderGroupTitle}>{t.builderFocus}</div>
            <div className={styles.chipToggleGroup}>
              {[
                ['all', t.focusAll],
                ['unseen', t.focusUnseen],
                ['missed', t.focusMissed],
                ['bookmarked', t.focusBookmarked],
                ['multi', t.focusMulti],
                ['code', t.focusCode],
              ].map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  className={`${styles.chipToggle} ${selectedFocus === val ? styles.chipToggleActive : ''}`}
                  onClick={() => setSelectedFocus(val)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.builderGroupTitle}>{t.builderSize}</div>
            <div className={styles.chipToggleGroup} style={{ marginBottom: '0.6rem' }}>
              {[10, 20, 30, 50].map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`${styles.chipToggle} ${drillLength === len ? styles.chipToggleActive : ''}`}
                  onClick={() => setDrillLength(len)}
                >
                  {len} {t.qsUnit}
                </button>
              ))}
            </div>
            <div className={styles.chipToggleGroup}>
              <button
                type="button"
                className={`${styles.chipToggle} ${drillMode === 'study' ? styles.chipToggleActive : ''}`}
                onClick={() => setDrillMode('study')}
              >
                📚 {t.modeStudy}
              </button>
              <button
                type="button"
                className={`${styles.chipToggle} ${drillMode === 'exam' ? styles.chipToggleActive : ''}`}
                onClick={() => setDrillMode('exam')}
              >
                ⏱️ {t.modeExam}
              </button>
            </div>
          </div>
        </div>

        <div className={styles.optionsBar}>
          <span style={{ fontWeight: 700, fontSize: '0.92rem', color: matchingCustomQuestions.length > 0 ? 'var(--ifm-color-primary)' : '#ea4335' }}>
            {t.matchingLabel(matchingCustomQuestions.length)}
          </span>
          <button
            type="button"
            className={styles.primaryBtn}
            disabled={matchingCustomQuestions.length === 0}
            onClick={() => launchCustomDrill(matchingCustomQuestions)}
          >
            {t.startDrillBtn} ({Math.min(drillLength, matchingCustomQuestions.length)})
          </button>
        </div>
      </section>

      {/* Attempt History */}
      {simState.history.length > 0 && (
        <section className={styles.historyTableWrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.8rem' }}>
            <h3 style={{ margin: 0 }}>📜 {t.historyHeading}</h3>
            <button
              type="button"
              className={styles.dangerBtn}
              style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
              onClick={() => {
                if (typeof window !== 'undefined' && window.confirm(t.resetConfirm)) {
                  setSimState(clearAllProgress());
                }
              }}
            >
              🗑️ {t.resetProgress}
            </button>
          </div>
          <table>
            <thead>
              <tr>
                <th>{t.colDate}</th>
                <th>{t.colExam}</th>
                <th>{t.colMode}</th>
                <th>{t.colScore}</th>
                <th>{t.colStatus}</th>
                <th>{t.colTime}</th>
              </tr>
            </thead>
            <tbody>
              {simState.history.slice(0, 12).map((h) => (
                <tr key={h.id}>
                  <td>{new Date(h.timestamp).toLocaleDateString()}</td>
                  <td><strong>{h.examTitle}</strong></td>
                  <td>{h.mode === 'exam' ? t.modeExam : t.modeStudy}</td>
                  <td>
                    <strong>{h.scorePct}%</strong> ({h.correctCount}/{h.totalCount})
                  </td>
                  <td>
                    <span
                      style={{
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        background: h.passed ? 'rgba(52,168,83,0.16)' : 'rgba(234,67,53,0.16)',
                        color: h.passed ? '#34a853' : '#ea4335',
                      }}
                    >
                      {h.passed ? t.passWord : t.failWord}
                    </span>
                  </td>
                  <td>{Math.max(1, Math.round((h.durationSec || 0) / 60))} {t.minUnit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
