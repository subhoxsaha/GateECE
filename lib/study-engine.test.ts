import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateGateScore,
  computeEngineeringPlot,
  computeOverallSyllabusPercent,
  computeSubjectAnalytics,
  computeTopicCompletionRatio,
  scheduleFsrsCard,
} from './study-engine';
import { OFFICIAL_GATE_ECE_SYLLABUS } from './syllabus-data';
import { SEED_FLASHCARDS, SEED_PROGRESS, SEED_QUESTIONS } from './pyq-data';
import type { Question, TopicProgress } from './types';

test('GATE syllabus includes all 10 official ECE subjects with detailed research text', () => {
  assert.equal(OFFICIAL_GATE_ECE_SYLLABUS.length, 10);
  for (const subject of OFFICIAL_GATE_ECE_SYLLABUS) {
    assert.ok(
      subject.overview && subject.overview.trim().length > 100,
      `Subject ${subject.code} must have a detailed overview`
    );
    for (const chapter of subject.chapters) {
      for (const topic of chapter.topics) {
        assert.ok(
          topic.theoryOverview && topic.theoryOverview.trim().length > 180,
          `Topic ${topic.id} must have a multi-paragraph theoryOverview`
        );
        assert.ok(
          topic.keyTakeaways && topic.keyTakeaways.length >= 2,
          `Topic ${topic.id} must have at least 2 keyTakeaways`
        );
        assert.ok(
          topic.commonPitfalls && topic.commonPitfalls.length >= 2,
          `Topic ${topic.id} must have at least 2 commonPitfalls`
        );
        for (const item of topic.checklist) {
          assert.ok(
            item.explanation && item.explanation.trim().length > 80,
            `Subtopic ${item.id} in ${topic.id} must have a detailed explanation`
          );
        }
      }
    }
  }
  const ftTopic = OFFICIAL_GATE_ECE_SYLLABUS.flatMap((s) =>
    s.chapters.flatMap((c) => c.topics)
  ).find((t) => t.id === 'top-sig-ft');
  assert.ok(ftTopic, 'Fourier Transform topic must exist');
  assert.equal(ftTopic.checklist.length, 6);
});

test('GATE MCQ, MSQ, and NAT scoring computes marks and negative marking accurately', () => {
  const mcq1: Question = {
    id: 't1',
    topicId: 'top-sig-ft',
    subjectId: 'sub-sig',
    source: 'Official GATE PYQ',
    type: 'MCQ',
    marks: 1,
    prompt: 'Test MCQ',
    options: ['A', 'B', 'C', 'D'],
    correctOptionIndex: 2,
    explanation: 'C is right',
  };
  assert.deepEqual(calculateGateScore(mcq1, { selectedOptionIndex: 2 }), {
    isCorrect: true,
    marksAwarded: 1,
    maxMarks: 1,
  });
  assert.deepEqual(calculateGateScore(mcq1, { selectedOptionIndex: 0 }), {
    isCorrect: false,
    marksAwarded: -0.33,
    maxMarks: 1,
  });

  const mcq2: Question = { ...mcq1, id: 't2', marks: 2 };
  assert.equal(calculateGateScore(mcq2, { selectedOptionIndex: 1 }).marksAwarded, -0.67);

  const msq = SEED_QUESTIONS.find((q) => q.type === 'MSQ')!;
  assert.equal(
    calculateGateScore(msq, { selectedOptionIndices: msq.correctOptionIndices }).marksAwarded,
    msq.marks
  );
  assert.equal(calculateGateScore(msq, { selectedOptionIndices: [0] }).marksAwarded, 0);

  const nat = SEED_QUESTIONS.find((q) => q.id === 'q-sig-ft-2023')!;
  assert.equal(calculateGateScore(nat, { natAnswer: 4.0 }).isCorrect, true);
  assert.equal(calculateGateScore(nat, { natAnswer: 3.1 }).marksAwarded, 0);
});

test('FSRS scheduler increases interval on Good/Easy and resets reps on Again', () => {
  const card = SEED_FLASHCARDS[0];
  const now = new Date('2026-12-15T10:00:00Z');

  const goodNext = scheduleFsrsCard(card, 'good', now);
  assert.ok(goodNext.intervalDays >= 2);
  assert.equal(goodNext.reps, card.reps + 1);
  assert.ok(new Date(goodNext.dueAt).getTime() > now.getTime());

  const easyNext = scheduleFsrsCard(card, 'easy', now);
  assert.ok(easyNext.intervalDays >= goodNext.intervalDays);

  const againNext = scheduleFsrsCard(card, 'again', now);
  assert.equal(againNext.reps, 0);
  assert.equal(againNext.lapses, card.lapses + 1);
  assert.equal(againNext.state, 'relearning');
});

test('Topic completion and syllabus progress reflect evidence-based checklist and flags', () => {
  const ftTopic = OFFICIAL_GATE_ECE_SYLLABUS.flatMap((s) =>
    s.chapters.flatMap((c) => c.topics)
  ).find((t) => t.id === 'top-sig-ft')!;

  const partial: TopicProgress = {
    topicId: 'top-sig-ft',
    completedChecklistIds: ['chk-ft-1', 'chk-ft-2', 'chk-ft-3'], // 3/6 = 0.5 -> 0.25 weight
    theoryCompleted: true, // +0.25
    practiceCompleted: false, // +0
    confidence: 3,
    notes: '',
    updatedAt: new Date().toISOString(),
  };
  assert.equal(computeTopicCompletionRatio(ftTopic, partial), 0.5);

  const overall = computeOverallSyllabusPercent(OFFICIAL_GATE_ECE_SYLLABUS, SEED_PROGRESS);
  assert.ok(overall > 0 && overall <= 100);
});

test('Analytics and engineering curve plotter return deterministic metrics', () => {
  const analytics = computeSubjectAnalytics(
    OFFICIAL_GATE_ECE_SYLLABUS,
    SEED_PROGRESS,
    [],
    []
  );
  assert.equal(analytics.rows.length, 10);

  const bode = computeEngineeringPlot('bode_lpf', 1000, 1);
  assert.ok(bode.points.length > 20);
  assert.ok(bode.points[0].y > bode.points[bode.points.length - 1].y);
});

import { normalizeMathSymbols, tokenizeEngineeringProse } from './text-format';

test('Engineering text formatter converts subscripts, superscripts, and math symbols without mangling filenames', () => {
  const normalized = normalizeMathSymbols('Spectrum X(jw) = 4/(2 + jw), 2pi, sqrt(R_th^2 + X_th^2)');
  assert.ok(normalized.includes('X(jω)'));
  assert.ok(normalized.includes('2π'));
  assert.ok(normalized.includes('√('));

  const subTokens = tokenizeEngineeringProse('Check V_th, R_th. and C_dep,max plus S/N_0 and e^{-x/L_p}.');
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === 'th'));
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === 'dep,max'));
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === '0'));
  assert.ok(subTokens.some((t) => t.type === 'sup' && t.value === '-x/L_p'));

  const fileTokens = tokenizeEngineeringProse('Open lecture_notes.pdf for details.');
  assert.equal(fileTokens.filter((t) => t.type === 'sub').length, 0);

  const mathTokens = tokenizeEngineeringProse('Inline $X(j\\omega)$ and block $$E = mc^2$$');
  assert.ok(mathTokens.some((t) => t.type === 'mathInline' && t.value === 'X(j\\omega)'));
  assert.ok(mathTokens.some((t) => t.type === 'mathBlock' && t.value === 'E = mc^2'));
});
