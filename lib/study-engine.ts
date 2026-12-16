import type {
  Flashcard,
  FsrsRating,
  Question,
  QuestionAttempt,
  StudySession,
  Subject,
  SubjectAnalyticsRow,
  Topic,
  TopicProgress,
} from './types';

export interface GradeResult {
  isCorrect: boolean;
  marksAwarded: number;
  maxMarks: number;
}

/**
 * Computes official GATE ECE scoring:
 * - MCQ 1 mark: +1 correct, -1/3 wrong
 * - MCQ 2 marks: +2 correct, -2/3 wrong
 * - MSQ: exact match gets full marks, otherwise 0 (no negative)
 * - NAT: value inside inclusive tolerance range gets full marks, otherwise 0 (no negative)
 */
export function calculateGateScore(
  question: Question,
  answer: {
    selectedOptionIndex?: number;
    selectedOptionIndices?: number[];
    natAnswer?: number;
  }
): GradeResult {
  const maxMarks = question.marks;

  if (question.type === 'MCQ') {
    if (answer.selectedOptionIndex === undefined || answer.selectedOptionIndex === null) {
      return { isCorrect: false, marksAwarded: 0, maxMarks };
    }
    const isCorrect = answer.selectedOptionIndex === question.correctOptionIndex;
    const penalty = maxMarks === 1 ? -1 / 3 : -2 / 3;
    return {
      isCorrect,
      marksAwarded: Number((isCorrect ? maxMarks : penalty).toFixed(2)),
      maxMarks,
    };
  }

  if (question.type === 'MSQ') {
    const selected = [...new Set(answer.selectedOptionIndices ?? [])].sort((a, b) => a - b);
    const expected = [...new Set(question.correctOptionIndices ?? [])].sort((a, b) => a - b);
    const isCorrect =
      selected.length > 0 &&
      selected.length === expected.length &&
      selected.every((v, idx) => v === expected[idx]);
    return {
      isCorrect,
      marksAwarded: isCorrect ? maxMarks : 0,
      maxMarks,
    };
  }

  // NAT
  const val = answer.natAnswer;
  if (val === undefined || Number.isNaN(val) || !question.natRange) {
    return { isCorrect: false, marksAwarded: 0, maxMarks };
  }
  const [minVal, maxVal] = question.natRange;
  const isCorrect = val >= minVal && val <= maxVal;
  return {
    isCorrect,
    marksAwarded: isCorrect ? maxMarks : 0,
    maxMarks,
  };
}

/**
 * Lightweight FSRS-inspired spaced repetition scheduler.
 * Keeps card state deterministic and offline-capable.
 */
export function scheduleFsrsCard(
  card: Flashcard,
  rating: FsrsRating,
  now: Date = new Date()
): Flashcard {
  const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));
  let stability = card.stability || 1;
  let difficulty = card.difficulty || 5;
  let reps = card.reps || 0;
  let lapses = card.lapses || 0;
  let intervalDays = 1;
  let nextState: Flashcard['state'] = 'review';

  if (rating === 'again') {
    lapses += 1;
    reps = 0;
    difficulty = clamp(difficulty + 0.8, 1, 10);
    stability = Math.max(0.5, Number((stability * 0.4).toFixed(2)));
    intervalDays = 0; // Due again today / relearning
    nextState = 'relearning';
  } else if (rating === 'hard') {
    reps += 1;
    difficulty = clamp(difficulty + 0.3, 1, 10);
    stability = Number((stability * 1.25 + 0.5).toFixed(2));
    intervalDays = Math.max(1, Math.round(stability));
    nextState = 'review';
  } else if (rating === 'good') {
    reps += 1;
    difficulty = clamp(difficulty - 0.1, 1, 10);
    const growth = card.state === 'new' ? 2.0 : 2.2 - difficulty * 0.08;
    stability = Number(Math.max(1.5, stability * Math.max(1.3, growth)).toFixed(2));
    intervalDays = Math.max(1, Math.round(stability));
    nextState = 'review';
  } else {
    // easy
    reps += 1;
    difficulty = clamp(difficulty - 0.4, 1, 10);
    const growth = card.state === 'new' ? 3.5 : 2.8 - difficulty * 0.07;
    stability = Number(Math.max(3, stability * Math.max(1.6, growth)).toFixed(2));
    intervalDays = Math.max(3, Math.round(stability * 1.3));
    nextState = 'review';
  }

  const dueDate = new Date(now.getTime());
  if (intervalDays === 0) {
    dueDate.setMinutes(dueDate.getMinutes() + 15);
  } else {
    dueDate.setDate(dueDate.getDate() + intervalDays);
  }

  return {
    ...card,
    state: nextState,
    stability,
    difficulty: Number(difficulty.toFixed(2)),
    reps,
    lapses,
    intervalDays,
    dueAt: dueDate.toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}

/**
 * Evidence-based topic completion score (0..1):
 * - 50% checklist items checked
 * - 25% theory completed flag
 * - 25% practice completed flag
 */
export function computeTopicCompletionRatio(
  topic: Topic,
  progress?: TopicProgress
): number {
  if (!progress) return 0;
  const totalChecklist = Math.max(1, topic.checklist.length);
  const checkedCount = progress.completedChecklistIds.filter((id) =>
    topic.checklist.some((c) => c.id === id)
  ).length;
  const checklistRatio = checkedCount / totalChecklist;
  const theoryRatio = progress.theoryCompleted ? 1 : 0;
  const practiceRatio = progress.practiceCompleted ? 1 : 0;
  return checklistRatio * 0.5 + theoryRatio * 0.25 + practiceRatio * 0.25;
}

export function computeOverallSyllabusPercent(
  subjects: Subject[],
  progressByTopic: Record<string, TopicProgress>
): number {
  const topics = subjects.flatMap((s) => s.chapters.flatMap((c) => c.topics));
  if (topics.length === 0) return 0;
  const sum = topics.reduce(
    (acc, topic) => acc + computeTopicCompletionRatio(topic, progressByTopic[topic.id]),
    0
  );
  return Math.round((sum / topics.length) * 100);
}

export function computeSubjectAnalytics(
  subjects: Subject[],
  progressByTopic: Record<string, TopicProgress>,
  attempts: QuestionAttempt[],
  sessions: StudySession[]
): {
  rows: SubjectAnalyticsRow[];
  overallAccuracy: number;
  readinessScore: number;
  totalStudyMinutes: number;
} {
  const rows: SubjectAnalyticsRow[] = subjects.map((subject) => {
    const topics = subject.chapters.flatMap((c) => c.topics);
    const completionRatio =
      topics.length === 0
        ? 0
        : topics.reduce(
            (acc, t) => acc + computeTopicCompletionRatio(t, progressByTopic[t.id]),
            0
          ) / topics.length;

    const subjectAttempts = attempts.filter((a) => a.subjectId === subject.id);
    const correctAttempts = subjectAttempts.filter((a) => a.isCorrect).length;
    const accuracyPercent =
      subjectAttempts.length === 0
        ? 0
        : Math.round((correctAttempts / subjectAttempts.length) * 100);

    const studySeconds = sessions
      .filter((s) => s.subjectId === subject.id)
      .reduce((acc, s) => acc + s.durationSeconds, 0);

    const confidenceSum = topics.reduce(
      (acc, t) => acc + (progressByTopic[t.id]?.confidence ?? 0),
      0
    );
    const ratedCount = topics.filter((t) => (progressByTopic[t.id]?.confidence ?? 0) > 0).length;
    const avgConfidence = ratedCount === 0 ? 0 : Number((confidenceSum / ratedCount).toFixed(1));

    const weakTopics: SubjectAnalyticsRow['weakTopics'] = [];
    for (const topic of topics) {
      const prog = progressByTopic[topic.id];
      const topicAttempts = subjectAttempts.filter((a) => a.topicId === topic.id);
      const topicWrong = topicAttempts.filter((a) => !a.isCorrect).length;
      const conf = prog?.confidence ?? 0;

      if (topicAttempts.length >= 1 && topicWrong / topicAttempts.length > 0.4) {
        weakTopics.push({
          topicId: topic.id,
          title: topic.title,
          reason: `${Math.round(((topicAttempts.length - topicWrong) / topicAttempts.length) * 100)}% PYQ accuracy`,
          confidence: conf,
        });
      } else if (conf > 0 && conf <= 2) {
        weakTopics.push({
          topicId: topic.id,
          title: topic.title,
          reason: `Low confidence (${conf}/5)`,
          confidence: conf,
        });
      } else if (prog?.theoryCompleted && !prog.practiceCompleted) {
        weakTopics.push({
          topicId: topic.id,
          title: topic.title,
          reason: 'Theory done, practice pending',
          confidence: conf,
        });
      }
    }

    return {
      subjectId: subject.id,
      code: subject.code,
      title: subject.title,
      examWeightPercent: subject.examWeightPercent,
      completionPercent: Math.round(completionRatio * 100),
      attemptsCount: subjectAttempts.length,
      accuracyPercent,
      studyMinutes: Math.round(studySeconds / 60),
      avgConfidence,
      weakTopics: weakTopics.slice(0, 3),
    };
  });

  const totalAttempts = attempts.length;
  const totalCorrect = attempts.filter((a) => a.isCorrect).length;
  const overallAccuracy = totalAttempts === 0 ? 0 : Math.round((totalCorrect / totalAttempts) * 100);

  const weightedCompletion = rows.reduce(
    (acc, r) => acc + (r.completionPercent * r.examWeightPercent) / 100,
    0
  );
  const readinessScore = Math.min(
    100,
    Math.round(weightedCompletion * 0.65 + overallAccuracy * 0.35)
  );
  const totalStudyMinutes = Math.round(
    sessions.reduce((acc, s) => acc + s.durationSeconds, 0) / 60
  );

  return {
    rows,
    overallAccuracy,
    readinessScore,
    totalStudyMinutes,
  };
}

export function formatDurationClock(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function formatTimerSeconds(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Generates deterministic numerical curve data for Visual Lab engineering plots.
 */
export function computeEngineeringPlot(
  mode: 'bode_lpf' | 'step_second_order' | 'fourier_rect' | 'diode_iv',
  paramA: number,
  paramB: number
): {
  title: string;
  xLabel: string;
  yLabel: string;
  points: Array<{ x: number; y: number }>;
  annotation: string;
} {
  if (mode === 'bode_lpf') {
    // paramA = cutoff frequency fc (Hz) in log scale, paramB = filter order (1 or 2)
    const fc = Math.max(10, paramA);
    const order = Math.max(1, Math.min(3, Math.round(paramB)));
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 60; i++) {
      const logF = 1 + (i / 60) * 4; // 10 Hz to 100 kHz
      const f = Math.pow(10, logF);
      const ratio = f / fc;
      const magDb = -10 * order * Math.log10(1 + Math.pow(ratio, 2));
      points.push({ x: Number(logF.toFixed(2)), y: Number(magDb.toFixed(2)) });
    }
    return {
      title: `Low-Pass Filter Magnitude Response (Order ${order})`,
      xLabel: 'log10(Frequency Hz)',
      yLabel: 'Gain |H(jw)| dB',
      points,
      annotation: `f_c = ${fc.toFixed(0)} Hz · Roll-off = -${20 * order} dB/dec`,
    };
  }

  if (mode === 'step_second_order') {
    // paramA = damping ratio zeta, paramB = natural frequency wn (rad/s)
    const zeta = Math.max(0.05, Math.min(2.0, paramA));
    const wn = Math.max(1, paramB);
    const points: Array<{ x: number; y: number }> = [];
    const tMax = 10 / Math.max(0.5, wn * Math.min(zeta, 1));
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * tMax;
      let y = 1;
      if (zeta < 1) {
        const wd = wn * Math.sqrt(1 - zeta * zeta);
        const phi = Math.atan(Math.sqrt(1 - zeta * zeta) / zeta);
        y = 1 - (Math.exp(-zeta * wn * t) / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t + phi);
      } else if (Math.abs(zeta - 1) < 0.02) {
        y = 1 - Math.exp(-wn * t) * (1 + wn * t);
      } else {
        const s1 = -wn * (zeta - Math.sqrt(zeta * zeta - 1));
        const s2 = -wn * (zeta + Math.sqrt(zeta * zeta - 1));
        y = 1 + (s1 * Math.exp(s2 * t) - s2 * Math.exp(s1 * t)) / (s2 - s1);
      }
      points.push({ x: Number(t.toFixed(3)), y: Number(y.toFixed(4)) });
    }
    const regime = zeta < 1 ? 'Underdamped' : zeta === 1 ? 'Critically Damped' : 'Overdamped';
    return {
      title: `Second-Order Unit Step Response (${regime})`,
      xLabel: 'Time t (s)',
      yLabel: 'Amplitude c(t)',
      points,
      annotation: `zeta = ${zeta.toFixed(2)} · wn = ${wn.toFixed(1)} rad/s`,
    };
  }

  if (mode === 'fourier_rect') {
    // paramA = pulse width tau (ms), paramB = amplitude A
    const tau = Math.max(0.2, paramA);
    const amp = Math.max(0.5, paramB);
    const points: Array<{ x: number; y: number }> = [];
    for (let i = -60; i <= 60; i++) {
      const f = i * 0.15;
      const arg = Math.PI * f * tau;
      const val = Math.abs(arg) < 1e-6 ? amp * tau : amp * tau * Math.abs(Math.sin(arg) / arg);
      points.push({ x: Number(f.toFixed(2)), y: Number(val.toFixed(4)) });
    }
    return {
      title: 'Rectangular Pulse Fourier Transform |X(f)|',
      xLabel: 'Frequency f (kHz)',
      yLabel: '|X(f)| Magnitude',
      points,
      annotation: `Pulse width tau = ${tau.toFixed(1)} ms · First null at ${(1 / tau).toFixed(2)} kHz`,
    };
  }

  // diode_iv: paramA = Is (nA scale), paramB = thermal voltage Vt (mV)
  const isScale = Math.max(0.1, paramA) * 1e-6;
  const vt = Math.max(15, paramB) * 1e-3;
  const points: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= 60; i++) {
    const vd = (i / 60) * 0.85;
    const id = Math.min(50, isScale * (Math.exp(vd / (1.2 * vt)) - 1) * 1000); // mA capped at 50mA
    points.push({ x: Number(vd.toFixed(3)), y: Number(id.toFixed(3)) });
  }
  return {
    title: 'PN Junction Diode Forward I-V Characteristic',
    xLabel: 'Forward Voltage V_D (V)',
    yLabel: 'Diode Current I_D (mA)',
    points,
    annotation: `V_T = ${(vt * 1000).toFixed(1)} mV · Knee ~0.68 V`,
  };
}
