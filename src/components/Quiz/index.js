import React, { useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

export default function Quiz({
  id,
  question,
  options = [],
  correctAnswer,
  explanation,
  distractors = {},
  domain,
}) {
  const { i18n } = useDocusaurusContext();
  const currentLocale = i18n?.currentLocale || 'en';
  const isEs = currentLocale === 'es';

  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Normalize options array: handles ['A. text', 'B. text'] or [{label: 'A', text: '...'}] or plain array
  const parsedOptions = options.map((opt, idx) => {
    if (typeof opt === 'string') {
      const match = opt.match(/^([A-D])\.\s*(.*)$/);
      if (match) {
        return { label: match[1], text: match[2] };
      }
      const label = String.fromCharCode(65 + idx);
      return { label, text: opt };
    }
    return opt;
  });

  const correctLabel = String(correctAnswer).trim().toUpperCase();

  const handleSelect = (label) => {
    if (!submitted) {
      setSelected(label);
    }
  };

  const handleSubmit = () => {
    if (selected && !submitted) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const isCorrect = submitted && selected === correctLabel;

  return (
    <div className={styles.quizContainer} id={id}>
      <div className={styles.header}>
        {domain && <span className={styles.domainBadge}>{domain}</span>}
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
              ? `❌ Incorrecto (Opción Correcta: ${correctLabel})`
              : `❌ Incorrect (Correct Option: ${correctLabel})`}
          </span>
        )}
      </div>

      <div className={styles.questionText}>{question}</div>

      <div className={styles.optionsList}>
        {parsedOptions.map((opt) => {
          const isThisSelected = selected === opt.label;
          let itemClass = styles.optionItem;

          if (!submitted && isThisSelected) {
            itemClass += ` ${styles.optionSelected}`;
          }

          if (submitted) {
            if (opt.label === correctLabel) {
              itemClass += ` ${styles.optionCorrect}`;
            } else if (isThisSelected && opt.label !== correctLabel) {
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
            disabled={!selected}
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
                ? `Justificación Arquitectónica (Opción ${correctLabel})`
                : `Architectural Rationale (Option ${correctLabel})`}
            </span>
          </div>
          <div className={styles.explanationBody}>{explanation}</div>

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
                  <span className={styles.distractorLabel}>• Opción {lbl}: </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
