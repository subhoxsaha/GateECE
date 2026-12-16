'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Plus,
  Trash2,
} from 'lucide-react';
import { EngineeringText } from './EngineeringText';
import {
  computeOverallSyllabusPercent,
  computeSubjectAnalytics,
  formatDurationClock,
} from '@/lib/study-engine';
import type { DailyTask, StudyOsState, Topic } from '@/lib/types';

interface DashboardViewProps {
  state: StudyOsState;
  activeTopic: Topic;
  nowMs: number;
  onOpenTopic: (topicId: string) => void;
  onToggleTask: (taskId: string) => void;
  onAddTask: (title: string, topicId?: string) => void;
  onDeleteTask: (taskId: string) => void;
  onGoToSection: (
    section: 'syllabus' | 'practice' | 'revision' | 'visual-lab' | 'analytics'
  ) => void;
}

export function DashboardView({
  state,
  activeTopic,
  nowMs,
  onOpenTopic,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onGoToSection,
}: DashboardViewProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTopicId, setNewTaskTopicId] = useState<string>('');

  const syllabusPercent = computeOverallSyllabusPercent(state.subjects, state.progressByTopic);
  const analytics = computeSubjectAnalytics(
    state.subjects,
    state.progressByTopic,
    state.attempts,
    state.sessions
  );

  const todayIso = new Date(nowMs).toISOString().slice(0, 10);
  const todayStudySeconds = state.sessions
    .filter((s) => s.startedAt.slice(0, 10) === todayIso)
    .reduce((acc, s) => acc + s.durationSeconds, 0);

  const dueRevisionsCount = state.flashcards.filter(
    (c) => new Date(c.dueAt).getTime() <= nowMs
  ).length;

  const activeSubject = state.subjects.find((s) => s.id === activeTopic.subjectId);
  const activeProgress = state.progressByTopic[activeTopic.id];
  const allTopics = state.subjects.flatMap((s) =>
    s.chapters.flatMap((c) => c.topics.map((t) => ({ topic: t, subjectTitle: s.title })))
  );

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (!trimmed) return;
    onAddTask(trimmed, newTaskTopicId || undefined);
    setNewTaskTitle('');
    setNewTaskTopicId('');
  };

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Header Greeting */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
            Good morning!
          </h1>
          <p className="text-sm text-slate-600 mt-0.5 sm:mt-1">
            Your preparation overview · Syllabus {state.syllabusVersion}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span>{state.subjects.length} official subjects</span>
          <span aria-hidden="true">·</span>
          <span>Offline-first local store</span>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-5">
          <p className="text-xs sm:text-[13px] font-medium text-slate-600">Syllabus completion</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums mt-1.5 sm:mt-2">
            {syllabusPercent}%
          </p>
          <div className="mt-2.5 sm:mt-3 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-600 rounded-full transition-all"
              style={{ width: `${syllabusPercent}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-5">
          <p className="text-xs sm:text-[13px] font-medium text-slate-600">Study time today</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums mt-1.5 sm:mt-2">
            {formatDurationClock(todayStudySeconds)}
          </p>
          <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 sm:mt-2 tabular-nums">
            Target: {Math.round(state.dailyTargetMinutes / 60)} hours
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-5">
          <p className="text-xs sm:text-[13px] font-medium text-slate-600">Due FSRS revisions</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums mt-1.5 sm:mt-2">
            {dueRevisionsCount}
          </p>
          <button
            type="button"
            onClick={() => onGoToSection('revision')}
            className="mt-1 sm:mt-2 py-1 min-h-[36px] sm:min-h-0 text-xs sm:text-[13px] font-medium text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            Start review <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-5">
          <p className="text-xs sm:text-[13px] font-medium text-slate-600">PYQ accuracy</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums mt-1.5 sm:mt-2">
            {analytics.overallAccuracy}%
          </p>
          <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 sm:mt-2 tabular-nums">
            {state.attempts.length} attempts · {state.mistakes.filter((m) => !m.resolved).length} open
          </p>
        </div>
      </section>

      {/* Main Split: Continue Learning Focal Card + Today's Tasks */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Focal Anchor: Continue Learning */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-[13px] font-medium text-slate-500">Continue learning</span>
            <span className="text-xs sm:text-[13px] text-slate-500">
              {activeProgress?.theoryCompleted ? 'Theory completed' : 'Theory in progress'} ·{' '}
              {activeProgress?.practiceCompleted ? 'Practice completed' : 'Practice pending'}
            </span>
          </div>

          <div>
            <p className="text-xs sm:text-sm font-medium text-sky-700 mb-1">
              {activeSubject?.title ?? 'Signals and Systems'}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
              {activeTopic.title}
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              <EngineeringText text={activeTopic.summary} />
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-3 border-t border-slate-100">
            <div className="text-xs sm:text-[13px] text-slate-500 tabular-nums">
              Theory · Derivations · Practice · Confidence {activeProgress?.confidence ?? 0}/5
            </div>
            <button
              type="button"
              onClick={() => onOpenTopic(activeTopic.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Resume topic
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Today's Tasks */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-950">
              Today&apos;s tasks
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {state.tasks.filter((t) => t.completed).length}/{state.tasks.length} done
            </span>
          </div>

          <ul className="divide-y divide-slate-100">
            {state.tasks.length === 0 ? (
              <li className="py-6 text-center text-sm text-slate-500">
                No tasks planned yet. Add a study milestone below.
              </li>
            ) : (
              state.tasks.map((task: DailyTask) => (
                <li key={task.id} className="py-1.5 sm:py-2 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-1.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      aria-label={`Toggle task "${task.title}"`}
                      className="min-w-[44px] min-h-[44px] -ml-2 -my-1 flex items-center justify-center shrink-0"
                    >
                      <span
                        className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                          task.completed
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white hover:border-sky-600'
                        }`}
                      >
                        {task.completed && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    <div className="min-w-0 flex-1 py-1.5">
                      <p
                        className={`text-sm leading-snug break-words ${
                          task.completed ? 'line-through text-slate-400' : 'text-slate-800'
                        }`}
                      >
                        {task.title}
                      </p>
                      {task.topicId && (
                        <button
                          type="button"
                          onClick={() => onOpenTopic(task.topicId!)}
                          className="text-xs text-sky-700 hover:underline mt-0.5 inline-flex items-center min-h-[28px]"
                        >
                          Open linked topic
                        </button>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label={`Delete task "${task.title}"`}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-100 shrink-0"
                  >
                    <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                </li>
              ))
            )}
          </ul>

          <form onSubmit={handleAddTaskSubmit} className="pt-2 border-t border-slate-100 space-y-2.5">
            <div className="flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add today's study task..."
                aria-label="New study task title"
                className="flex-1 min-w-0 h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
              <button
                type="submit"
                aria-label="Add task"
                className="inline-flex items-center gap-1 px-4 h-11 sm:h-9 rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700 shrink-0"
              >
                <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                Add
              </button>
            </div>
            <select
              aria-label="Link task to syllabus topic"
              value={newTaskTopicId}
              onChange={(e) => setNewTaskTopicId(e.target.value)}
              className="w-full h-11 sm:h-8 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm sm:text-xs text-slate-600 focus:outline-none"
            >
              <option value="">Optional: Link to syllabus topic...</option>
              {allTopics.map(({ topic, subjectTitle }) => (
                <option key={topic.id} value={topic.id}>
                  {subjectTitle} — {topic.title}
                </option>
              ))}
            </select>
          </form>
        </div>
      </section>

      {/* Subject Progress Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-950">
              10 GATE ECE Syllabus Subjects
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Evidence-based completion across checklist, theory, and numerical practice
            </p>
          </div>
          <button
            type="button"
            onClick={() => onGoToSection('syllabus')}
            className="text-xs font-medium text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 min-h-[36px]"
          >
            Explore all subjects <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {analytics.rows.map((row) => (
            <div key={row.subjectId} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={() => onGoToSection('syllabus')}
                  className="font-medium text-slate-800 hover:text-sky-700 truncate text-left"
                >
                  {row.title}
                </button>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0 ml-2">
                  {row.completionPercent}% · {row.examWeightPercent}% wt
                </span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-slate-800 rounded-full transition-all"
                  style={{ width: `${row.completionPercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
