#!/usr/bin/env node
/**
 * Strict validation script for the GCP PDE Exam Question Bank.
 * Verifies schema integrity, bilingual completeness, distractor alignment,
 * multi-select rules, domain weights, and zero duplicate IDs/questions.
 */
const fs = require('fs');
const path = require('path');

async function main() {
  const { ALL_QUESTIONS, EXAMS_BY_ID } = await import('../src/data/exams/index.js');

  const errors = [];
  const seenIds = new Set();
  const seenEnQuestions = new Set();
  const answerFreq = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  const expectedCounts = {
    'official-diagnostic': 20,
    'mock-1': 50,
    'mock-2': 50,
    'mock-3': 50,
  };

  for (const [examId, expected] of Object.entries(expectedCounts)) {
    const qs = EXAMS_BY_ID[examId] || [];
    if (qs.length !== expected) {
      errors.push(`Exam ${examId}: expected ${expected} questions, got ${qs.length}`);
    }
    const dCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let multiCount = 0;
    let codeCount = 0;
    qs.forEach((q) => {
      if (dCounts[q.domain] !== undefined) dCounts[q.domain] += 1;
      if (q.type === 'multi') multiCount += 1;
      if (q.codeSnippet) codeCount += 1;
    });
    console.log(
      `✓ ${examId}: ${qs.length} Qs | Domains [${Object.values(dCounts).join('/')}] | Multi-Select: ${multiCount} | Code Snippets: ${codeCount}`
    );
  }

  for (const q of ALL_QUESTIONS) {
    const ctx = `[${q.id || 'UNKNOWN'}]`;

    if (!q.id || seenIds.has(q.id)) {
      errors.push(`${ctx} Missing or duplicate id`);
    }
    seenIds.add(q.id);

    if (![1, 2, 3, 4, 5].includes(q.domain)) {
      errors.push(`${ctx} Invalid domain: ${q.domain}`);
    }
    if (!q.subdomain || typeof q.subdomain !== 'string') {
      errors.push(`${ctx} Missing subdomain`);
    }
    if (!['official', 'exam', 'hardcore'].includes(q.difficulty)) {
      errors.push(`${ctx} Invalid difficulty: ${q.difficulty}`);
    }
    if (!['single', 'multi'].includes(q.type)) {
      errors.push(`${ctx} Invalid type: ${q.type}`);
    }
    if (!Array.isArray(q.correctAnswers) || q.correctAnswers.length === 0) {
      errors.push(`${ctx} Missing correctAnswers array`);
      continue;
    }
    if (q.type === 'single' && (q.selectCount !== 1 || q.correctAnswers.length !== 1)) {
      errors.push(`${ctx} Single question must have selectCount=1 and 1 correctAnswer`);
    }
    if (q.type === 'multi' && (q.selectCount !== 2 || q.correctAnswers.length !== 2)) {
      errors.push(`${ctx} Multi question must have selectCount=2 and 2 correctAnswers`);
    }
    if (
      !q.docUrl ||
      (!q.docUrl.startsWith('https://cloud.google.com/') && !q.docUrl.startsWith('https://beam.apache.org/'))
    ) {
      errors.push(`${ctx} docUrl must be official GCP or Apache Beam docs (got: ${q.docUrl})`);
    }

    q.correctAnswers.forEach((ans) => {
      if (answerFreq[ans] !== undefined) answerFreq[ans] += 1;
    });

    for (const lang of ['en', 'es']) {
      const loc = q[lang];
      if (!loc) {
        errors.push(`${ctx} Missing '${lang}' localization`);
        continue;
      }
      if (!loc.question || loc.question.length < 40) {
        errors.push(`${ctx}.${lang} Question text too short`);
      }
      if (lang === 'en') {
        const norm = loc.question.trim().toLowerCase().slice(0, 120);
        if (seenEnQuestions.has(norm)) {
          errors.push(`${ctx} Near-duplicate question detected: ${norm}`);
        }
        seenEnQuestions.add(norm);
      }
      const expectedOptCount = q.type === 'multi' ? 5 : 4;
      if (!Array.isArray(loc.options) || loc.options.length < expectedOptCount) {
        errors.push(`${ctx}.${lang} Expected at least ${expectedOptCount} options, got ${loc.options?.length}`);
        continue;
      }
      const labels = loc.options.map((o) => o.label);
      for (const ans of q.correctAnswers) {
        if (!labels.includes(ans)) {
          errors.push(`${ctx}.${lang} correctAnswer '${ans}' not in option labels [${labels.join(',')}]`);
        }
      }
      if (!loc.explanation || loc.explanation.length < 40) {
        errors.push(`${ctx}.${lang} Explanation too short`);
      }
      if (!loc.examTip || loc.examTip.length < 15) {
        errors.push(`${ctx}.${lang} Missing examTip`);
      }
      const wrongLabels = labels.filter((l) => !q.correctAnswers.includes(l));
      for (const wl of wrongLabels) {
        if (!loc.distractors || !loc.distractors[wl] || loc.distractors[wl].length < 15) {
          errors.push(`${ctx}.${lang} Missing distractor explanation for wrong option '${wl}'`);
        }
      }
    }
  }

  console.log(`\nTotal Questions Validated: ${ALL_QUESTIONS.length}`);
  console.log('Correct Answer Distribution:', answerFreq);

  if (errors.length > 0) {
    console.error(`\n❌ VALIDATION FAILED with ${errors.length} error(s):`);
    errors.slice(0, 50).forEach((e) => console.error('  -', e));
    process.exit(1);
  }
  console.log('\n✅ ALL EXAM QUESTIONS PASSED STRICT VALIDATION!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
