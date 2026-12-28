/**
 * Aggregated GCP Professional Data Engineer Question Bank (170 Bilingual Questions)
 */
import { DOMAINS, EXAM_CATALOG, PASSING_SCORE } from './metadata.js';
import { officialDiagnosticQuestions } from './officialDiagnostic.js';
import { mockExam1AQuestions } from './mockExam1A.js';
import { mockExam1BQuestions } from './mockExam1B.js';
import { mockExam2AQuestions } from './mockExam2A.js';
import { mockExam2BQuestions } from './mockExam2B.js';
import { mockExam3AQuestions } from './mockExam3A.js';
import { mockExam3BQuestions } from './mockExam3B.js';

export const EXAMS_BY_ID = {
  'official-diagnostic': officialDiagnosticQuestions,
  'mock-1': [...mockExam1AQuestions, ...mockExam1BQuestions],
  'mock-2': [...mockExam2AQuestions, ...mockExam2BQuestions],
  'mock-3': [...mockExam3AQuestions, ...mockExam3BQuestions],
};

export const ALL_QUESTIONS = [
  ...EXAMS_BY_ID['official-diagnostic'],
  ...EXAMS_BY_ID['mock-1'],
  ...EXAMS_BY_ID['mock-2'],
  ...EXAMS_BY_ID['mock-3'],
];

export function getExamQuestions(examId) {
  return EXAMS_BY_ID[examId] || [];
}

export { DOMAINS, EXAM_CATALOG, PASSING_SCORE };
