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
import {
  SEED_DIAGRAMS,
  SEED_FLASHCARDS,
  SEED_PDF_LIBRARY,
  SEED_PROGRESS,
  SEED_QUESTIONS,
  SEED_SESSIONS,
  SEED_TASKS,
} from './pyq-data';
import type { Question, TopicProgress } from './types';

test('GATE syllabus includes all 10 official ECE subjects, zero-to-everything chapters, unique IDs, and valid seed references', () => {
  assert.equal(OFFICIAL_GATE_ECE_SYLLABUS.length, 10);

  const subjectIds = new Set<string>();
  const chapterIds = new Set<string>();
  const topicIds = new Set<string>();
  const checklistIds = new Set<string>();
  let totalChapters = 0;
  let totalTopics = 0;

  for (const subject of OFFICIAL_GATE_ECE_SYLLABUS) {
    assert.ok(!subjectIds.has(subject.id), `Duplicate subject id: ${subject.id}`);
    subjectIds.add(subject.id);

    assert.ok(
      subject.overview && subject.overview.trim().length > 100,
      `Subject ${subject.code} must have a detailed overview`
    );
    assert.ok(
      subject.chapters.length >= 4,
      `Subject ${subject.code} must have at least 4 granular chapters (found ${subject.chapters.length})`
    );

    for (const chapter of subject.chapters) {
      assert.ok(!chapterIds.has(chapter.id), `Duplicate chapter id: ${chapter.id}`);
      chapterIds.add(chapter.id);
      assert.equal(chapter.subjectId, subject.id);
      totalChapters += 1;

      assert.ok(chapter.topics.length >= 1, `Chapter ${chapter.id} must contain topics`);
      for (const topic of chapter.topics) {
        assert.ok(!topicIds.has(topic.id), `Duplicate topic id: ${topic.id}`);
        topicIds.add(topic.id);
        assert.equal(topic.subjectId, subject.id);
        assert.equal(topic.chapterId, chapter.id);
        totalTopics += 1;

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
        assert.ok(
          topic.checklist.length >= 3,
          `Topic ${topic.id} must have at least 3 subtopic checklist items`
        );
        for (const item of topic.checklist) {
          assert.ok(!checklistIds.has(item.id), `Duplicate checklist id: ${item.id}`);
          checklistIds.add(item.id);
          assert.ok(
            item.explanation && item.explanation.trim().length > 80,
            `Subtopic ${item.id} in ${topic.id} must have a detailed explanation`
          );
        }
      }
    }
  }

  assert.ok(totalChapters >= 45, `Expected >=45 chapters across 10 subjects, got ${totalChapters}`);
  assert.ok(totalTopics >= 50, `Expected >=50 topics across 10 subjects, got ${totalTopics}`);

  const ftTopic = OFFICIAL_GATE_ECE_SYLLABUS.flatMap((s) =>
    s.chapters.flatMap((c) => c.topics)
  ).find((t) => t.id === 'top-sig-ft');
  assert.ok(ftTopic, 'Fourier Transform topic must exist');
  assert.equal(ftTopic.checklist.length, 6);

  // Verify every seed dataset references valid topic and checklist IDs
  for (const q of SEED_QUESTIONS) {
    assert.ok(topicIds.has(q.topicId), `Question ${q.id} references unknown topic ${q.topicId}`);
  }
  for (const fc of SEED_FLASHCARDS) {
    assert.ok(topicIds.has(fc.topicId), `Flashcard ${fc.id} references unknown topic ${fc.topicId}`);
  }
  for (const [tid, prog] of Object.entries(SEED_PROGRESS)) {
    assert.ok(topicIds.has(tid), `Seed progress references unknown topic ${tid}`);
    for (const cid of prog.completedChecklistIds) {
      assert.ok(checklistIds.has(cid), `Seed progress for ${tid} references unknown checklist ${cid}`);
    }
  }
  for (const ses of SEED_SESSIONS) {
    assert.ok(topicIds.has(ses.topicId), `Session ${ses.id} references unknown topic ${ses.topicId}`);
  }
  for (const task of SEED_TASKS) {
    if (task.topicId) {
      assert.ok(topicIds.has(task.topicId), `Task ${task.id} references unknown topic ${task.topicId}`);
    }
  }
  for (const diag of SEED_DIAGRAMS) {
    assert.ok(topicIds.has(diag.topicId), `Diagram ${diag.id} references unknown topic ${diag.topicId}`);
  }
  for (const pdf of SEED_PDF_LIBRARY) {
    assert.ok(topicIds.has(pdf.topicId), `PDF ${pdf.id} references unknown topic ${pdf.topicId}`);
  }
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

  const subTokens = tokenizeEngineeringProse(
    'Check V_th, 4R_th. and C_dep,max plus S/N_0, ∫_{-∞}^∞, ∑_{k=1}^∞, and e^{-x/L_p}.'
  );
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === 'th'));
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === 'dep,max'));
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === '0'));
  assert.ok(subTokens.some((t) => t.type === 'sub' && t.value === '−∞' || (t.type === 'sub' && t.value === '-∞')));
  assert.ok(subTokens.some((t) => t.type === 'sup' && t.value === '∞'));
  assert.ok(subTokens.some((t) => t.type === 'sup' && t.value === '-x/L_p'));

  const fileTokens = tokenizeEngineeringProse('Open lecture_notes.pdf for details.');
  assert.equal(fileTokens.filter((t) => t.type === 'sub').length, 0);

  const mathTokens = tokenizeEngineeringProse('Inline $X(j\\omega)$ and block $$E = mc^2$$');
  assert.ok(mathTokens.some((t) => t.type === 'mathInline' && t.value === 'X(j\\omega)'));
  assert.ok(mathTokens.some((t) => t.type === 'mathBlock' && t.value === 'E = mc^2'));

  // Scan every topic prose field across all 10 subjects for unparsed _ or ^ artifacts
  for (const subject of OFFICIAL_GATE_ECE_SYLLABUS) {
    for (const chapter of subject.chapters) {
      for (const topic of chapter.topics) {
        const fields = [
          topic.summary,
          topic.theoryOverview ?? '',
          ...(topic.keyTakeaways ?? []),
          ...(topic.commonPitfalls ?? []),
          ...topic.checklist.flatMap((c) => [c.label, c.explanation ?? '', c.examTip ?? '']),
        ];
        for (const text of fields) {
          const toks = tokenizeEngineeringProse(text);
          for (const tk of toks) {
            if (tk.type === 'text') {
              assert.ok(
                !/[_^]/.test(tk.value),
                `Unformatted _ or ^ in ${topic.id}: "${tk.value}"`
              );
            }
            if (tk.type === 'sub' || tk.type === 'sup') {
              assert.ok(
                !/[{}]/.test(tk.value),
                `Unbalanced brace inside ${tk.type} in ${topic.id}: "${tk.value}"`
              );
            }
          }
        }
      }
    }
  }
});
