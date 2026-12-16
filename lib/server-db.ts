import fs from 'node:fs/promises';
import path from 'node:path';
import { createInitialStudyOsState } from './pyq-data';
import { calculateGateScore, scheduleFsrsCard } from './study-engine';
import { OFFICIAL_GATE_ECE_SYLLABUS, SYLLABUS_VERSION } from './syllabus-data';
import type {
  DailyTask,
  FsrsRating,
  MistakeEntry,
  Question,
  QuestionAttempt,
  SavedDiagram,
  StudyOsState,
  StudySession,
  SyncMutation,
  TopicProgress,
} from './types';

interface PersistedServerStore {
  state: StudyOsState;
  processedMutationIds: string[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'study-os-store.json');

let memoryStore: PersistedServerStore | null = null;

async function ensureStore(): Promise<PersistedServerStore> {
  if (memoryStore) return memoryStore;
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as PersistedServerStore;
    if (parsed?.state?.subjects?.length) {
      if (parsed.state.syllabusVersion !== SYLLABUS_VERSION) {
        parsed.state.syllabusVersion = SYLLABUS_VERSION;
        parsed.state.subjects = OFFICIAL_GATE_ECE_SYLLABUS;
        await persistStore(parsed);
      } else {
        parsed.state.subjects = OFFICIAL_GATE_ECE_SYLLABUS;
      }
      memoryStore = parsed;
      return memoryStore;
    }
  } catch {
    // Initialize fresh store
  }

  memoryStore = {
    state: createInitialStudyOsState(),
    processedMutationIds: [],
  };
  await persistStore(memoryStore);
  return memoryStore;
}

async function persistStore(store: PersistedServerStore): Promise<void> {
  memoryStore = store;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Fallback to in-memory if filesystem is read-only
  }
}

export async function getServerState(): Promise<StudyOsState> {
  const store = await ensureStore();
  return store.state;
}

export async function updateTopicProgressServer(
  topicId: string,
  patch: Partial<TopicProgress>
): Promise<TopicProgress> {
  const store = await ensureStore();
  const existing = store.state.progressByTopic[topicId] ?? {
    topicId,
    completedChecklistIds: [],
    theoryCompleted: false,
    practiceCompleted: false,
    confidence: 0,
    notes: '',
    updatedAt: new Date().toISOString(),
  };

  const incomingTime = patch.updatedAt ? new Date(patch.updatedAt).getTime() : Date.now();
  const existingTime = existing.updatedAt ? new Date(existing.updatedAt).getTime() : 0;

  if (incomingTime >= existingTime) {
    const updated: TopicProgress = {
      ...existing,
      ...patch,
      topicId,
      updatedAt: patch.updatedAt ?? new Date().toISOString(),
    };
    store.state.progressByTopic[topicId] = updated;
    store.state.lastSyncedAt = new Date().toISOString();
    await persistStore(store);
    return updated;
  }

  return existing;
}

export async function addStudySessionServer(session: StudySession): Promise<StudySession> {
  const store = await ensureStore();
  if (!store.state.sessions.some((s) => s.id === session.id)) {
    store.state.sessions.unshift(session);
    store.state.lastSyncedAt = new Date().toISOString();
    await persistStore(store);
  }
  return session;
}

export async function addQuestionServer(question: Question): Promise<Question> {
  const store = await ensureStore();
  if (!store.state.questions.some((q) => q.id === question.id)) {
    store.state.questions.unshift(question);
    store.state.lastSyncedAt = new Date().toISOString();
    await persistStore(store);
  }
  return question;
}

export async function recordAttemptServer(input: {
  id?: string;
  questionId: string;
  selectedOptionIndex?: number;
  selectedOptionIndices?: number[];
  natAnswer?: number;
  timeSpentSeconds: number;
  mistakeCategory?: MistakeEntry['category'];
  mistakeNote?: string;
}): Promise<{ attempt: QuestionAttempt; mistake?: MistakeEntry }> {
  const store = await ensureStore();
  const question = store.state.questions.find((q) => q.id === input.questionId);
  if (!question) {
    throw new Error(`Question ${input.questionId} not found`);
  }

  const graded = calculateGateScore(question, {
    selectedOptionIndex: input.selectedOptionIndex,
    selectedOptionIndices: input.selectedOptionIndices,
    natAnswer: input.natAnswer,
  });

  const attempt: QuestionAttempt = {
    id: input.id ?? `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    questionId: question.id,
    topicId: question.topicId,
    subjectId: question.subjectId,
    selectedOptionIndex: input.selectedOptionIndex,
    selectedOptionIndices: input.selectedOptionIndices,
    natAnswer: input.natAnswer,
    isCorrect: graded.isCorrect,
    marksAwarded: graded.marksAwarded,
    timeSpentSeconds: input.timeSpentSeconds,
    attemptedAt: new Date().toISOString(),
  };

  if (!store.state.attempts.some((a) => a.id === attempt.id)) {
    store.state.attempts.unshift(attempt);
  }

  let createdMistake: MistakeEntry | undefined;
  if (!graded.isCorrect && input.mistakeCategory) {
    createdMistake = {
      id: `mis-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      questionId: question.id,
      topicId: question.topicId,
      subjectId: question.subjectId,
      category: input.mistakeCategory,
      note: input.mistakeNote || question.explanation,
      resolved: false,
      createdAt: new Date().toISOString(),
    };
    store.state.mistakes.unshift(createdMistake);
  }

  store.state.lastSyncedAt = new Date().toISOString();
  await persistStore(store);
  return { attempt, mistake: createdMistake };
}

export async function reviewFlashcardServer(cardId: string, rating: FsrsRating) {
  const store = await ensureStore();
  const idx = store.state.flashcards.findIndex((f) => f.id === cardId);
  if (idx === -1) {
    throw new Error(`Flashcard ${cardId} not found`);
  }
  const updated = scheduleFsrsCard(store.state.flashcards[idx], rating, new Date());
  store.state.flashcards[idx] = updated;
  store.state.lastSyncedAt = new Date().toISOString();
  await persistStore(store);
  return updated;
}

export async function applySyncMutationsServer(mutations: SyncMutation[]): Promise<{
  appliedIds: string[];
  state: StudyOsState;
}> {
  const store = await ensureStore();
  const processedSet = new Set(store.processedMutationIds);
  const appliedIds: string[] = [];

  for (const mut of mutations) {
    if (processedSet.has(mut.mutationId)) {
      appliedIds.push(mut.mutationId);
      continue;
    }

    if (mut.entityType === 'progress') {
      const p = mut.payload as TopicProgress;
      if (p?.topicId) {
        await updateTopicProgressServer(p.topicId, p);
      }
    } else if (mut.entityType === 'session') {
      const s = mut.payload as StudySession;
      if (s?.id && !store.state.sessions.some((x) => x.id === s.id)) {
        store.state.sessions.unshift(s);
      }
    } else if (mut.entityType === 'task') {
      const t = mut.payload as DailyTask;
      if (t?.id) {
        const idx = store.state.tasks.findIndex((x) => x.id === t.id);
        if (idx >= 0) store.state.tasks[idx] = t;
        else store.state.tasks.unshift(t);
      }
    } else if (mut.entityType === 'attempt') {
      const a = mut.payload as QuestionAttempt;
      if (a?.id && !store.state.attempts.some((x) => x.id === a.id)) {
        store.state.attempts.unshift(a);
      }
    } else if (mut.entityType === 'mistake') {
      const m = mut.payload as MistakeEntry;
      if (m?.id) {
        const idx = store.state.mistakes.findIndex((x) => x.id === m.id);
        if (idx >= 0) store.state.mistakes[idx] = m;
        else store.state.mistakes.unshift(m);
      }
    } else if (mut.entityType === 'flashcard') {
      const f = mut.payload as StudyOsState['flashcards'][number];
      if (f?.id) {
        const idx = store.state.flashcards.findIndex((x) => x.id === f.id);
        if (idx >= 0) store.state.flashcards[idx] = f;
        else store.state.flashcards.unshift(f);
      }
    } else if (mut.entityType === 'diagram') {
      const d = mut.payload as SavedDiagram;
      if (d?.id) {
        const idx = store.state.diagrams.findIndex((x) => x.id === d.id);
        if (idx >= 0) store.state.diagrams[idx] = d;
        else store.state.diagrams.unshift(d);
      }
    } else if (mut.entityType === 'question') {
      const q = mut.payload as Question;
      if (q?.id && !store.state.questions.some((x) => x.id === q.id)) {
        store.state.questions.unshift(q);
      }
    }

    processedSet.add(mut.mutationId);
    appliedIds.push(mut.mutationId);
  }

  store.processedMutationIds = Array.from(processedSet).slice(-1000);
  store.state.lastSyncedAt = new Date().toISOString();
  await persistStore(store);

  return { appliedIds, state: store.state };
}

export async function restoreFullStateServer(nextState: StudyOsState): Promise<StudyOsState> {
  const store = await ensureStore();
  store.state = {
    ...nextState,
    lastSyncedAt: new Date().toISOString(),
  };
  await persistStore(store);
  return store.state;
}
