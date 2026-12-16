'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnalyticsView } from './AnalyticsView';
import { AppShell, type NavSection } from './AppShell';
import { DashboardView } from './DashboardView';
import { PracticeView } from './PracticeView';
import { RevisionView } from './RevisionView';
import { SyllabusExplorer } from './SyllabusExplorer';
import { TopicWorkspace } from './TopicWorkspace';
import { VisualLabView } from './VisualLabView';
import {
  clearSyncMutations,
  createMutationId,
  enqueueSyncMutation,
  loadLocalState,
  loadSyncQueue,
  saveLocalState,
} from '@/lib/offline-store';
import { createInitialStudyOsState } from '@/lib/pyq-data';
import { calculateGateScore, scheduleFsrsCard } from '@/lib/study-engine';
import type {
  DailyTask,
  Flashcard,
  FsrsRating,
  MistakeCategory,
  MistakeEntry,
  Question,
  QuestionAttempt,
  SavedDiagram,
  StudyOsState,
  StudySession,
  SyncMutation,
  TopicProgress,
} from '@/lib/types';

export function StudyOsClient() {
  const [state, setState] = useState<StudyOsState>(() => createInitialStudyOsState());
  const [hydrated, setHydrated] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('top-sig-ft');
  const [practiceTopicFilter, setPracticeTopicFilter] = useState<string | undefined>(undefined);
  const [labDiagramId, setLabDiagramId] = useState<string | undefined>(undefined);

  // Study timer state
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerMode, setTimerMode] = useState<StudySession['mode']>('Theory');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Offline sync queue state
  const [pendingQueue, setPendingQueue] = useState<SyncMutation[]>([]);
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const flushSyncQueue = useCallback(async (queueSnapshot?: SyncMutation[]) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const queue = queueSnapshot ?? (await loadSyncQueue());
    if (queue.length === 0) return;

    setIsSyncing(true);
    try {
      const res = await fetch('/api/v1/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mutations: queue }),
      });
      if (res.ok) {
        const data = (await res.json()) as { appliedIds: string[]; state?: StudyOsState };
        const remaining = await clearSyncMutations(data.appliedIds ?? queue.map((q) => q.mutationId));
        setPendingQueue(remaining);
        if (data.state) {
          setState((prev) => ({ ...prev, lastSyncedAt: data.state!.lastSyncedAt }));
        }
      }
    } catch {
      // Offline or server unreachable; queue stays safely in IndexedDB
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Hydrate from IndexedDB/localStorage on mount and monitor online status
  useEffect(() => {
    let active = true;
    (async () => {
      const [localState, queue] = await Promise.all([loadLocalState(), loadSyncQueue()]);
      if (!active) return;
      setState(localState);
      setPendingQueue(queue);
      setHydrated(true);
      setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
      if (queue.length > 0) {
        flushSyncQueue(queue);
      }
    })();

    const onOnline = () => {
      setIsOnline(true);
      flushSyncQueue();
    };
    const onOffline = () => setIsOnline(false);

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      active = false;
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [flushSyncQueue]);

  // Persist local state whenever modified post-hydration
  useEffect(() => {
    if (!hydrated) return;
    saveLocalState(state);
  }, [state, hydrated]);

  // Study timer ticker
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const queueAndSync = useCallback(
    async (entityType: SyncMutation['entityType'], payload: unknown) => {
      const mutation: SyncMutation = {
        mutationId: createMutationId(entityType),
        entityType,
        payload,
        createdAt: new Date().toISOString(),
      };
      const updatedQueue = await enqueueSyncMutation(mutation);
      setPendingQueue(updatedQueue);
      if (typeof navigator === 'undefined' || navigator.onLine) {
        flushSyncQueue(updatedQueue);
      }
    },
    [flushSyncQueue]
  );

  // Periodic clock tick for due revision checks
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  // Resolve selected topic + subject + chapter safely
  const selectedContext = (() => {
    for (const subject of state.subjects) {
      for (const chapter of subject.chapters) {
        const topic = chapter.topics.find((t) => t.id === selectedTopicId);
        if (topic) return { subject, chapter, topic };
      }
    }
    const fallbackSubject = state.subjects[0];
    const fallbackChapter = fallbackSubject.chapters[0];
    const fallbackTopic = fallbackChapter.topics[0];
    return { subject: fallbackSubject, chapter: fallbackChapter, topic: fallbackTopic };
  })();

  const activeProgress: TopicProgress = state.progressByTopic[selectedContext.topic.id] ?? {
    topicId: selectedContext.topic.id,
    completedChecklistIds: [],
    theoryCompleted: false,
    practiceCompleted: false,
    confidence: 0,
    notes: '',
    updatedAt: new Date().toISOString(),
  };

  const handleOpenTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setActiveSection('workspace');
  };

  const handleUpdateProgress = (topicId: string, patch: Partial<TopicProgress>) => {
    let nextProgress!: TopicProgress;
    setState((prev) => {
      const existing = prev.progressByTopic[topicId] ?? {
        topicId,
        completedChecklistIds: [],
        theoryCompleted: false,
        practiceCompleted: false,
        confidence: 0,
        notes: '',
        updatedAt: new Date().toISOString(),
      };
      nextProgress = {
        ...existing,
        ...patch,
        topicId,
        updatedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        progressByTopic: {
          ...prev.progressByTopic,
          [topicId]: nextProgress,
        },
      };
    });
    setTimeout(() => {
      if (nextProgress) queueAndSync('progress', nextProgress);
    }, 0);
  };

  const handleSaveTimerSession = () => {
    if (timerSeconds <= 0) return;
    const now = Date.now();
    const session: StudySession = {
      id: `ses-${now}`,
      topicId: selectedContext.topic.id,
      subjectId: selectedContext.subject.id,
      durationSeconds: timerSeconds,
      mode: timerMode,
      startedAt: new Date(now - timerSeconds * 1000).toISOString(),
      endedAt: new Date(now).toISOString(),
    };
    setTimerRunning(false);
    setTimerSeconds(0);
    setState((prev) => ({ ...prev, sessions: [session, ...prev.sessions] }));
    queueAndSync('session', session);
  };

  const handleToggleTask = (taskId: string) => {
    let updatedTask: DailyTask | undefined;
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        updatedTask = { ...t, completed: !t.completed };
        return updatedTask;
      }),
    }));
    setTimeout(() => {
      if (updatedTask) queueAndSync('task', updatedTask);
    }, 0);
  };

  const handleAddTask = (title: string, topicId?: string) => {
    const newTask: DailyTask = {
      id: `task-${Date.now()}`,
      title,
      topicId,
      completed: false,
      dueDate: new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, tasks: [newTask, ...prev.tasks] }));
    queueAndSync('task', newTask);
  };

  const handleDeleteTask = (taskId: string) => {
    setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== taskId) }));
  };

  const handleSubmitAttempt = (payload: {
    question: Question;
    selectedOptionIndex?: number;
    selectedOptionIndices?: number[];
    natAnswer?: number;
    timeSpentSeconds: number;
  }) => {
    const graded = calculateGateScore(payload.question, {
      selectedOptionIndex: payload.selectedOptionIndex,
      selectedOptionIndices: payload.selectedOptionIndices,
      natAnswer: payload.natAnswer,
    });
    const attempt: QuestionAttempt = {
      id: `att-${Date.now()}`,
      questionId: payload.question.id,
      topicId: payload.question.topicId,
      subjectId: payload.question.subjectId,
      selectedOptionIndex: payload.selectedOptionIndex,
      selectedOptionIndices: payload.selectedOptionIndices,
      natAnswer: payload.natAnswer,
      isCorrect: graded.isCorrect,
      marksAwarded: graded.marksAwarded,
      timeSpentSeconds: payload.timeSpentSeconds,
      attemptedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, attempts: [attempt, ...prev.attempts] }));
    queueAndSync('attempt', attempt);
  };

  const handleLogMistake = (payload: {
    questionId: string;
    topicId: string;
    subjectId: string;
    category: MistakeCategory;
    note: string;
  }) => {
    const entry: MistakeEntry = {
      id: `mis-${Date.now()}`,
      ...payload,
      resolved: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, mistakes: [entry, ...prev.mistakes] }));
    queueAndSync('mistake', entry);
  };

  const handleToggleMistakeResolved = (mistakeId: string) => {
    let updated: MistakeEntry | undefined;
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.map((m) => {
        if (m.id !== mistakeId) return m;
        updated = { ...m, resolved: !m.resolved };
        return updated;
      }),
    }));
    setTimeout(() => {
      if (updated) queueAndSync('mistake', updated);
    }, 0);
  };

  const handleAddQuestion = (q: Omit<Question, 'id'>) => {
    const full: Question = { ...q, id: `q-custom-${Date.now()}` };
    setState((prev) => ({ ...prev, questions: [full, ...prev.questions] }));
    queueAndSync('question', full);
  };

  const handleReviewCard = (cardId: string, rating: FsrsRating) => {
    let updatedCard: Flashcard | undefined;
    setState((prev) => ({
      ...prev,
      flashcards: prev.flashcards.map((c) => {
        if (c.id !== cardId) return c;
        updatedCard = scheduleFsrsCard(c, rating, new Date());
        return updatedCard;
      }),
    }));
    setTimeout(() => {
      if (updatedCard) queueAndSync('flashcard', updatedCard);
    }, 0);
  };

  const handleAddFlashcard = (payload: {
    topicId: string;
    subjectId: string;
    front: string;
    formulaLatex?: string;
    back: string;
  }) => {
    const newCard: Flashcard = {
      id: `fc-${Date.now()}`,
      topicId: payload.topicId,
      subjectId: payload.subjectId,
      front: payload.front,
      formulaLatex: payload.formulaLatex,
      back: payload.back,
      source: 'Verified Formula',
      state: 'new',
      stability: 1.0,
      difficulty: 5.0,
      reps: 0,
      lapses: 0,
      intervalDays: 0,
      dueAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, flashcards: [newCard, ...prev.flashcards] }));
    queueAndSync('flashcard', newCard);
  };

  const handleSaveDiagram = (diagram: SavedDiagram) => {
    setState((prev) => {
      const exists = prev.diagrams.some((d) => d.id === diagram.id);
      return {
        ...prev,
        diagrams: exists
          ? prev.diagrams.map((d) => (d.id === diagram.id ? diagram : d))
          : [diagram, ...prev.diagrams],
      };
    });
    queueAndSync('diagram', diagram);
  };

  const handleRestoreState = async (nextState: StudyOsState) => {
    setState(nextState);
    await saveLocalState(nextState);
    try {
      await fetch('/api/v1/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ restoreState: nextState }),
      });
    } catch {
      // Offline restore works locally
    }
  };

  const dueRevisionCount = useMemo(
    () => state.flashcards.filter((c) => new Date(c.dueAt).getTime() <= nowMs).length,
    [state.flashcards, nowMs]
  );

  return (
    <AppShell
      activeSection={activeSection}
      onNavigate={(section) => {
        if (section === 'practice') setPracticeTopicFilter(undefined);
        setActiveSection(section);
      }}
      onOpenTopic={handleOpenTopic}
      subjects={state.subjects}
      selectedTopic={selectedContext.topic}
      timerRunning={timerRunning}
      timerSeconds={timerSeconds}
      timerMode={timerMode}
      onTimerModeChange={setTimerMode}
      onToggleTimer={() => setTimerRunning((r) => !r)}
      onSaveTimerSession={handleSaveTimerSession}
      onResetTimer={() => setTimerSeconds(0)}
      pendingSyncCount={pendingQueue.length}
      isOnline={isOnline}
      isSyncing={isSyncing}
      onSyncNow={() => flushSyncQueue()}
      dueRevisionCount={dueRevisionCount}
    >
      {activeSection === 'dashboard' && (
        <DashboardView
          state={state}
          activeTopic={selectedContext.topic}
          nowMs={nowMs}
          onOpenTopic={handleOpenTopic}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onGoToSection={(sec) => setActiveSection(sec)}
        />
      )}

      {activeSection === 'syllabus' && (
        <SyllabusExplorer
          subjects={state.subjects}
          progressByTopic={state.progressByTopic}
          syllabusVersion={state.syllabusVersion}
          onOpenTopic={handleOpenTopic}
        />
      )}

      {activeSection === 'workspace' && (
        <TopicWorkspace
          key={selectedContext.topic.id}
          topic={selectedContext.topic}
          subject={selectedContext.subject}
          chapter={selectedContext.chapter}
          progress={activeProgress}
          topicQuestions={state.questions.filter((q) => q.topicId === selectedContext.topic.id)}
          topicDiagrams={state.diagrams.filter((d) => d.topicId === selectedContext.topic.id)}
          onBackToSyllabus={() => setActiveSection('syllabus')}
          onUpdateProgress={handleUpdateProgress}
          onOpenDiagramInLab={(diagramId) => {
            setLabDiagramId(diagramId);
            setActiveSection('visual-lab');
          }}
          onOpenPracticeForTopic={(topicId) => {
            setPracticeTopicFilter(topicId);
            setActiveSection('practice');
          }}
        />
      )}

      {activeSection === 'practice' && (
        <PracticeView
          key={practiceTopicFilter ?? 'all'}
          subjects={state.subjects}
          questions={state.questions}
          attempts={state.attempts}
          mistakes={state.mistakes}
          initialTopicFilter={practiceTopicFilter}
          onSubmitAttempt={handleSubmitAttempt}
          onLogMistake={handleLogMistake}
          onToggleMistakeResolved={handleToggleMistakeResolved}
          onAddQuestion={handleAddQuestion}
          onOpenTopic={handleOpenTopic}
        />
      )}

      {activeSection === 'visual-lab' && (
        <VisualLabView
          key={labDiagramId ?? 'default'}
          subjects={state.subjects}
          diagrams={state.diagrams}
          initialDiagramId={labDiagramId}
          initialTopicId={selectedContext.topic.id}
          onSaveDiagram={handleSaveDiagram}
        />
      )}

      {activeSection === 'revision' && (
        <RevisionView
          subjects={state.subjects}
          flashcards={state.flashcards}
          nowMs={nowMs}
          onReviewCard={handleReviewCard}
          onAddFlashcard={handleAddFlashcard}
          onOpenTopic={handleOpenTopic}
        />
      )}

      {activeSection === 'analytics' && (
        <AnalyticsView
          state={state}
          pendingMutations={pendingQueue}
          onOpenTopic={handleOpenTopic}
          onRestoreState={handleRestoreState}
        />
      )}
    </AppShell>
  );
}
