import React, { useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

export default function Quiz({
  id,
  question,
  options = [],
  correctAnswer,
  correctAnswers,
  explanation,
  examTip,
  codeSnippet,
  docUrl,
  distractors = {},
  domain,
  difficulty,
}) {
  const { i18n } = useDocusaurusContext();
  const currentLocale = i18n?.currentLocale || 'en';
  const isEs = currentLocale === 'es';

  const normalizedCorrect = Array.isArray(correctAnswers) && correctAnswers.length > 0
    ? correctAnswers.map((a) => String(a).trim().toUpperCase())
    : [String(correctAnswer || 'A').trim().toUpperCase()];

  const isMulti = normalizedCorrect.length > 1;
  const requiredCount = normalizedCorrect.length;

  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const parsedOptions = options.map((opt, idx) => {
    if (typeof opt === 'string') {
      const match = opt.match(/^([A-E])\.\s*(.*)$/);
      if (match) {
        return { label: match[1], text: match[2] };
      }
      const label = String.fromCharCode(65 + idx);
      return { label, text: opt };
    }
    return opt;
  });

  const handleSelect = (label) => {
    if (submitted) return;
    if (isMulti) {
      setSelected((prev) => {
        if (prev.includes(label)) return prev.filter((l) => l !== label);
        if (prev.length >= requiredCount) return [...prev.slice(1), label];
        return [...prev, label];
      });
    } else {
      setSelected([label]);
    }
  };

  const handleSubmit = () => {
    if (selected.length >= requiredCount && !submitted) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelected([]);
    setSubmitted(false);
  };

  const isCorrect =
    submitted &&
    selected.length === normalizedCorrect.length &&
    [...selected].sort().every((v, i) => v === [...normalizedCorrect].sort()[i]);

  const correctLabelDisplay = normalizedCorrect.join(', ');

  return (
    <div className={styles.quizContainer} id={id}>
      <div className={styles.header}>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {domain && <span className={styles.domainBadge}>{domain}</span>}
          {isMulti && (
            <span className={styles.multiBadge}>
              {isEs ? `Elige ${requiredCount}` : `Choose ${requiredCount}`}
            </span>
          )}
          {difficulty && <span className={styles.diffBadge}>{difficulty}</span>}
        </div>
        {submitted && (
          <span
            className={`${styles.statusBadge} ${
              isCorrect ? styles.statusCorrect : styles.statusIncorrect
            }`}
          >
            {isCorrect
              ? isEs
                ? '✅ ¡Correcto!'
                : '✅ Correct!'
              : isEs
              ? `❌ Incorrecto (Correcta: ${correctLabelDisplay})`
              : `❌ Incorrect (Correct: ${correctLabelDisplay})`}
          </span>
        )}
      </div>

      <div className={styles.questionText}>{question}</div>

      {codeSnippet && <pre className={styles.codeBlock}>{codeSnippet}</pre>}

      <div className={styles.optionsList}>
        {parsedOptions.map((opt) => {
          const isThisSelected = selected.includes(opt.label);
          const isThisCorrect = normalizedCorrect.includes(opt.label);
          let itemClass = styles.optionItem;

          if (!submitted && isThisSelected) {
            itemClass += ` ${styles.optionSelected}`;
          }

          if (submitted) {
            if (isThisCorrect) {
              itemClass += ` ${styles.optionCorrect}`;
            } else if (isThisSelected && !isThisCorrect) {
              itemClass += ` ${styles.optionIncorrect}`;
            }
          }

          return (
            <div
              key={opt.label}
              className={itemClass}
              onClick={() => handleSelect(opt.label)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelect(opt.label);
                }
              }}
            >
              <span className={styles.optionLabel}>{opt.label}.</span>
              <span className={styles.optionText}>{opt.text}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.actionRow}>
        {!submitted ? (
          <button
            className={styles.submitBtn}
            onClick={handleSubmit}
            disabled={selected.length < requiredCount}
          >
            {isEs ? 'Enviar Respuesta' : 'Submit Answer'}
          </button>
        ) : (
          <button className={styles.resetBtn} onClick={handleReset}>
            {isEs ? '🔄 Intentar de Nuevo' : '🔄 Try Again'}
          </button>
        )}
      </div>

      {submitted && (
        <div className={styles.explanationBox}>
          <div className={styles.explanationHeader}>
            <span>💡</span>
            <span>
              {isEs
                ? `Justificación Arquitectónica (${correctLabelDisplay})`
                : `Architectural Rationale (${correctLabelDisplay})`}
            </span>
          </div>
          <div className={styles.explanationBody}>{explanation}</div>

          {examTip && (
            <div className={styles.examTipBox}>
              <strong>{isEs ? '🎯 Señal de Examen: ' : '🎯 Exam Signal: '}</strong>
              {examTip}
            </div>
          )}

          {distractors && Object.keys(distractors).length > 0 && (
            <div className={styles.distractorContainer}>
              <div className={styles.distractorHeader}>
                <span>⚠️</span>
                <span>
                  {isEs
                    ? '¿Por qué fallan las otras opciones? (Análisis de Distractores)'
                    : 'Why the Other Options Fail (Distractor Breakdown)'}
                </span>
              </div>
              {Object.entries(distractors).map(([lbl, reason]) => (
                <div key={lbl} className={styles.distractorItem}>
                  <span className={styles.distractorLabel}>
                    • {isEs ? 'Opción' : 'Option'} {lbl}:{' '}
                  </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          )}

          {docUrl && (
            <div className={styles.docLink}>
              <a href={docUrl} target="_blank" rel="noopener noreferrer">
                {isEs ? '📖 Documentación Oficial de Google Cloud ↗' : '📖 Official Google Cloud Docs ↗'}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
