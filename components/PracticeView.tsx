'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  XCircle,
} from 'lucide-react';
import { EngineeringText } from './EngineeringText';
import { FormulaDisplay } from './FormulaDisplay';
import { calculateGateScore, formatTimerSeconds } from '@/lib/study-engine';
import type {
  MistakeCategory,
  MistakeEntry,
  Question,
  QuestionAttempt,
  QuestionType,
  Subject,
} from '@/lib/types';

interface PracticeViewProps {
  subjects: Subject[];
  questions: Question[];
  attempts: QuestionAttempt[];
  mistakes: MistakeEntry[];
  initialTopicFilter?: string;
  onSubmitAttempt: (payload: {
    question: Question;
    selectedOptionIndex?: number;
    selectedOptionIndices?: number[];
    natAnswer?: number;
    timeSpentSeconds: number;
  }) => void;
  onLogMistake: (payload: {
    questionId: string;
    topicId: string;
    subjectId: string;
    category: MistakeCategory;
    note: string;
  }) => void;
  onToggleMistakeResolved: (mistakeId: string) => void;
  onAddQuestion: (q: Omit<Question, 'id'>) => void;
  onOpenTopic: (topicId: string) => void;
}

type PracticeTab = 'solver' | 'mistakes' | 'add';

export function PracticeView({
  subjects,
  questions,
  attempts,
  mistakes,
  initialTopicFilter,
  onSubmitAttempt,
  onLogMistake,
  onToggleMistakeResolved,
  onAddQuestion,
  onOpenTopic,
}: PracticeViewProps) {
  const [tab, setTab] = useState<PracticeTab>('solver');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>(initialTopicFilter ?? 'all');
  const [typeFilter, setTypeFilter] = useState<'ALL' | QuestionType>('ALL');
  const [currentIdx, setCurrentIdx] = useState(0);

  // Answer state for active question
  const [selectedMcq, setSelectedMcq] = useState<number | undefined>(undefined);
  const [selectedMsq, setSelectedMsq] = useState<number[]>([]);
  const [natInput, setNatInput] = useState<string>('');
  const [lastResult, setLastResult] = useState<{
    isCorrect: boolean;
    marksAwarded: number;
    maxMarks: number;
  } | null>(null);
  const [qSeconds, setQSeconds] = useState(0);
  const [mistakeCat, setMistakeCat] = useState<MistakeCategory>('Conceptual Gap');
  const [mistakeNote, setMistakeNote] = useState('');
  const [mistakeSavedMsg, setMistakeSavedMsg] = useState(false);

  // Custom question form state
  const allTopics = useMemo(
    () =>
      subjects.flatMap((s) =>
        s.chapters.flatMap((c) => c.topics.map((t) => ({ topic: t, subject: s })))
      ),
    [subjects]
  );
  const [newTopicId, setNewTopicId] = useState<string>(allTopics[0]?.topic.id ?? 'top-sig-ft');
  const [newType, setNewType] = useState<QuestionType>('MCQ');
  const [newMarks, setNewMarks] = useState<1 | 2>(1);
  const [newPrompt, setNewPrompt] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '']);
  const [newCorrectIdx, setNewCorrectIdx] = useState(0);
  const [newNatMin, setNewNatMin] = useState('');
  const [newNatMax, setNewNatMax] = useState('');
  const [newExplanation, setNewExplanation] = useState('');
  const [formError, setFormError] = useState('');

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
      if (topicFilter !== 'all' && q.topicId !== topicFilter) return false;
      if (typeFilter !== 'ALL' && q.type !== typeFilter) return false;
      return true;
    });
  }, [questions, subjectFilter, topicFilter, typeFilter]);

  const activeQuestion = filteredQuestions[currentIdx] ?? filteredQuestions[0];
  const activeQuestionId = activeQuestion?.id;

  // Question timer
  useEffect(() => {
    if (tab !== 'solver' || !activeQuestionId || lastResult) return;
    const id = setInterval(() => setQSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [tab, activeQuestionId, lastResult]);

  const resetQuestionInputs = () => {
    setSelectedMcq(undefined);
    setSelectedMsq([]);
    setNatInput('');
    setLastResult(null);
    setQSeconds(0);
    setMistakeNote('');
    setMistakeSavedMsg(false);
  };

  const handleSelectQuestion = (idx: number) => {
    setCurrentIdx(idx);
    resetQuestionInputs();
  };

  const handleCheckAnswer = () => {
    if (!activeQuestion) return;
    const parsedNat = natInput.trim() === '' ? undefined : Number(natInput);
    const payload = {
      selectedOptionIndex: selectedMcq,
      selectedOptionIndices: selectedMsq,
      natAnswer: parsedNat,
    };
    const graded = calculateGateScore(activeQuestion, payload);
    setLastResult(graded);
    onSubmitAttempt({
      question: activeQuestion,
      ...payload,
      timeSpentSeconds: Math.max(1, qSeconds),
    });
  };

  const handleSaveMistake = () => {
    if (!activeQuestion) return;
    onLogMistake({
      questionId: activeQuestion.id,
      topicId: activeQuestion.topicId,
      subjectId: activeQuestion.subjectId,
      category: mistakeCat,
      note: mistakeNote.trim() || activeQuestion.explanation,
    });
    setMistakeSavedMsg(true);
  };

  const handleCreateCustomQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!newPrompt.trim()) {
      setFormError('Question prompt is required.');
      return;
    }
    const target = allTopics.find((t) => t.topic.id === newTopicId);
    if (!target) return;

    if (newType === 'NAT') {
      const minV = Number(newNatMin);
      const maxV = Number(newNatMax || newNatMin);
      if (Number.isNaN(minV) || Number.isNaN(maxV)) {
        setFormError('Provide valid numeric bounds for NAT answer.');
        return;
      }
      onAddQuestion({
        topicId: target.topic.id,
        subjectId: target.subject.id,
        source: 'Custom Bank',
        type: 'NAT',
        marks: newMarks,
        prompt: newPrompt.trim(),
        natRange: [Math.min(minV, maxV), Math.max(minV, maxV)],
        explanation: newExplanation.trim() || 'Custom practice question.',
      });
    } else {
      const cleanedOpts = newOptions.map((o) => o.trim()).filter(Boolean);
      if (cleanedOpts.length < 2) {
        setFormError('Provide at least 2 options for MCQ/MSQ.');
        return;
      }
      onAddQuestion({
        topicId: target.topic.id,
        subjectId: target.subject.id,
        source: 'Custom Bank',
        type: newType,
        marks: newMarks,
        prompt: newPrompt.trim(),
        options: cleanedOpts,
        correctOptionIndex: newType === 'MCQ' ? newCorrectIdx : undefined,
        correctOptionIndices: newType === 'MSQ' ? [newCorrectIdx] : undefined,
        explanation: newExplanation.trim() || 'Custom practice question.',
      });
    }

    setNewPrompt('');
    setNewOptions(['', '', '', '']);
    setNewNatMin('');
    setNewNatMax('');
    setNewExplanation('');
    setTab('solver');
  };

  const totalScore = attempts.reduce((acc, a) => acc + a.marksAwarded, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            Practice & Question Bank
          </h1>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {questions.length} GATE questions · {attempts.length} attempts · Net score{' '}
            {totalScore.toFixed(2)} marks
          </p>
        </div>

        <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
          {(
            [
              { id: 'solver', label: 'PYQ & Practice', shortLabel: 'Practice' },
              {
                id: 'mistakes',
                label: `Mistake Notebook (${mistakes.length})`,
                shortLabel: `Mistakes (${mistakes.length})`,
              },
              { id: 'add', label: 'Add Question', shortLabel: 'Add Q' },
            ] as Array<{ id: PracticeTab; label: string; shortLabel: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-2 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors text-center whitespace-nowrap ${
                tab === item.id
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <span className="sm:hidden">{item.shortLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {tab === 'solver' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <select
              aria-label="Filter by subject"
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setTopicFilter('all');
                setCurrentIdx(0);
                resetQuestionInputs();
              }}
              className="w-full sm:w-auto h-11 sm:h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm sm:text-xs font-medium text-slate-800"
            >
              <option value="all">All 10 Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} · {s.title}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by topic"
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                setCurrentIdx(0);
                resetQuestionInputs();
              }}
              className="w-full sm:w-auto h-11 sm:h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm sm:text-xs font-medium text-slate-800 sm:max-w-[260px]"
            >
              <option value="all">All Topics</option>
              {allTopics
                .filter((t) => subjectFilter === 'all' || t.subject.id === subjectFilter)
                .map(({ topic }) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.title}
                  </option>
                ))}
            </select>

            <div className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 sm:p-0.5 bg-slate-100 rounded-lg w-full sm:w-auto sm:ml-auto">
              {(['ALL', 'MCQ', 'MSQ', 'NAT'] as const).map((qt) => (
                <button
                  key={qt}
                  type="button"
                  onClick={() => {
                    setTypeFilter(qt);
                    setCurrentIdx(0);
                    resetQuestionInputs();
                  }}
                  className={`px-2.5 py-2 sm:py-1 text-xs font-medium rounded-md text-center ${
                    typeFilter === qt ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {qt}
                </button>
              ))}
            </div>
          </div>

          {!activeQuestion ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 text-center space-y-3">
              <p className="text-sm text-slate-600">
                No questions match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubjectFilter('all');
                  setTopicFilter('all');
                  setTypeFilter('ALL');
                }}
                className="px-4 py-2.5 rounded-lg text-sm sm:text-xs font-medium bg-slate-900 text-white"
              >
                Reset question filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
              {/* Active Question Card */}
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
                {/* Mobile Question Stepper */}
                {filteredQuestions.length > 1 && (
                  <div className="lg:hidden flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectQuestion(
                          (currentIdx - 1 + filteredQuestions.length) % filteredQuestions.length
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 min-h-[40px] rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                      Question {currentIdx + 1} / {filteredQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectQuestion((currentIdx + 1) % filteredQuestions.length)
                      }
                      className="inline-flex items-center gap-1 px-3 min-h-[40px] rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="text-xs font-medium text-slate-500 tabular-nums">
                    {activeQuestion.source}
                    {activeQuestion.year ? ` · ${activeQuestion.year}` : ''} ·{' '}
                    <span className="text-slate-900 font-semibold">{activeQuestion.type}</span> ·{' '}
                    {activeQuestion.marks} Mark{activeQuestion.marks > 1 ? 's' : ''}
                    {activeQuestion.type === 'MCQ'
                      ? ` (-${activeQuestion.marks === 1 ? '0.33' : '0.67'} negative)`
                      : ' (No negative marking)'}
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {formatTimerSeconds(qSeconds)}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-base text-slate-950 leading-[1.68] font-medium">
                    <EngineeringText text={activeQuestion.prompt} />
                  </p>
                  {activeQuestion.formulaLatex && (
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
                      <FormulaDisplay latex={activeQuestion.formulaLatex} block />
                    </div>
                  )}
                </div>

                {/* Answer Input Area */}
                {activeQuestion.type === 'MCQ' && activeQuestion.options && (
                  <div className="space-y-2.5">
                    {activeQuestion.options.map((opt, idx) => (
                      <label
                        key={idx}
                        className={`flex items-center gap-3 p-3.5 min-h-[48px] rounded-lg border cursor-pointer transition-colors ${
                          selectedMcq === idx
                            ? 'border-sky-600 bg-sky-50/50'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`mcq-${activeQuestion.id}`}
                          checked={selectedMcq === idx}
                          disabled={Boolean(lastResult)}
                          onChange={() => setSelectedMcq(idx)}
                          className="accent-sky-600 w-4 h-4 shrink-0"
                        />
                        <span className="font-mono text-xs text-slate-500">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="text-sm text-slate-900 leading-relaxed">
                          <EngineeringText text={opt} />
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                {activeQuestion.type === 'MSQ' && activeQuestion.options && (
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-500">
                      Select all correct options (Multiple Select Question).
                    </p>
                    {activeQuestion.options.map((opt, idx) => {
                      const checked = selectedMsq.includes(idx);
                      return (
                        <label
                          key={idx}
                          className={`flex items-center gap-3 p-3.5 min-h-[48px] rounded-lg border cursor-pointer transition-colors ${
                            checked
                              ? 'border-sky-600 bg-sky-50/50'
                              : 'border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={Boolean(lastResult)}
                            onChange={() =>
                              setSelectedMsq((prev) =>
                                prev.includes(idx)
                                  ? prev.filter((i) => i !== idx)
                                  : [...prev, idx]
                              )
                            }
                            className="accent-sky-600 w-4 h-4 shrink-0"
                          />
                          <span className="font-mono text-xs text-slate-500">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span className="text-sm text-slate-900 leading-relaxed">
                            <EngineeringText text={opt} />
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {activeQuestion.type === 'NAT' && (
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-600">
                      Numerical Answer{' '}
                      {activeQuestion.natUnit ? `(${activeQuestion.natUnit})` : ''}
                    </label>
                      <input
                      type="number"
                      step="any"
                      value={natInput}
                      disabled={Boolean(lastResult)}
                      onChange={(e) => setNatInput(e.target.value)}
                      placeholder="Enter numerical value..."
                      aria-label="Numerical answer value"
                      className="w-full sm:max-w-xs h-11 sm:h-10 px-3 rounded-lg border border-slate-200 font-mono text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                    />
                  </div>
                )}

                {/* Action Footer */}
                {!lastResult ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenTopic(activeQuestion.topicId)}
                      className="text-sm sm:text-xs font-medium text-sky-700 hover:underline self-start py-1"
                    >
                      Review topic notes
                    </button>
                    <button
                      type="button"
                      onClick={handleCheckAnswer}
                      className="w-full sm:w-auto px-5 min-h-[44px] rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                    >
                      Submit answer
                    </button>
                  </div>
                ) : (
                  <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {lastResult.isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600" />
                        )}
                        <span
                          className={`text-sm font-semibold ${
                            lastResult.isCorrect ? 'text-emerald-800' : 'text-rose-800'
                          }`}
                        >
                          {lastResult.isCorrect ? 'Correct' : 'Incorrect'} ·{' '}
                          <span className="font-mono tabular-nums">
                            {lastResult.marksAwarded > 0
                              ? `+${lastResult.marksAwarded}`
                              : lastResult.marksAwarded}{' '}
                            / {lastResult.maxMarks} marks
                          </span>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectQuestion((currentIdx + 1) % filteredQuestions.length)
                        }
                        className="px-4 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 shrink-0"
                      >
                        Next question
                      </button>
                    </div>

                    <p className="text-sm text-slate-700 leading-[1.68]">
                      <EngineeringText text={activeQuestion.explanation} />
                    </p>

                    {!lastResult.isCorrect && (
                      <div className="pt-3 border-t border-slate-200 space-y-2.5">
                        <p className="text-xs font-semibold text-slate-700">
                          Log to Mistake Notebook
                        </p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
                          <select
                            aria-label="Mistake error classification"
                            value={mistakeCat}
                            onChange={(e) => setMistakeCat(e.target.value as MistakeCategory)}
                            className="w-full sm:w-auto h-11 sm:h-8 px-2.5 rounded-md border border-slate-300 bg-white text-sm sm:text-xs"
                          >
                            <option value="Conceptual Gap">Conceptual Gap</option>
                            <option value="Formula Recall">Formula Recall</option>
                            <option value="Calculation Slip">Calculation Slip</option>
                            <option value="Misread Question">Misread Question</option>
                          </select>
                          <input
                            type="text"
                            value={mistakeNote}
                            onChange={(e) => setMistakeNote(e.target.value)}
                            placeholder="What went wrong?"
                            aria-label="Mistake note"
                            className="flex-1 min-w-0 h-11 sm:h-8 px-3 rounded-md border border-slate-300 bg-white text-base sm:text-xs"
                          />
                          <button
                            type="button"
                            onClick={handleSaveMistake}
                            disabled={mistakeSavedMsg}
                            className="w-full sm:w-auto px-4 min-h-[44px] sm:min-h-0 sm:h-8 rounded-md text-sm sm:text-xs font-medium bg-rose-600 text-white hover:bg-rose-700 disabled:bg-emerald-600 shrink-0"
                          >
                            {mistakeSavedMsg ? 'Logged' : 'Save mistake'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Question Navigator Rail */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                <h2 className="font-display text-sm font-semibold text-slate-950">
                  Question Queue ({filteredQuestions.length})
                </h2>
                <div className="grid grid-cols-5 gap-2">
                  {filteredQuestions.map((q, idx) => {
                    const attempted = attempts.find((a) => a.questionId === q.id);
                    const isCurrent = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleSelectQuestion(idx)}
                        className={`h-10 sm:h-9 rounded-lg font-mono text-xs font-medium border transition-colors ${
                          isCurrent
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : attempted?.isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : attempted && !attempted.isCorrect
                            ? 'bg-rose-50 border-rose-200 text-rose-800'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-500">
                  Official GATE PYQs and custom items are separated by source label.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'mistakes' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-950">
              Mistake Notebook
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {mistakes.filter((m) => !m.resolved).length} active ·{' '}
              {mistakes.filter((m) => m.resolved).length} resolved
            </span>
          </div>

          {mistakes.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No mistakes logged yet. Incorrect answers in the solver can be classified here.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {mistakes.map((m) => (
                <li key={m.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span className="font-semibold text-slate-800">{m.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{m.resolved ? 'Resolved' : 'Needs Review'}</span>
                    </div>
                    <p className="text-sm text-slate-900 leading-relaxed">
                      <EngineeringText text={m.note} />
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenTopic(m.topicId)}
                      className="flex-1 sm:flex-none px-3.5 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md text-xs font-medium border border-slate-200 hover:bg-slate-50"
                    >
                      Open Topic
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleMistakeResolved(m.id)}
                      className={`flex-1 sm:flex-none px-3.5 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md text-xs font-medium ${
                        m.resolved
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {m.resolved ? 'Reopen' : 'Mark Resolved'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {tab === 'add' && (
        <form
          onSubmit={handleCreateCustomQuestion}
          className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4 max-w-2xl"
        >
          <h2 className="font-display text-base font-semibold text-slate-950">
            Add Custom Practice Question
          </h2>
          {formError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {formError}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              aria-label="Select syllabus topic"
              value={newTopicId}
              onChange={(e) => setNewTopicId(e.target.value)}
              className="sm:col-span-2 h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-sm sm:text-xs"
            >
              {allTopics.map(({ topic, subject }) => (
                <option key={topic.id} value={topic.id}>
                  {subject.code} — {topic.title}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <select
                aria-label="Question type"
                value={newType}
                onChange={(e) => setNewType(e.target.value as QuestionType)}
                className="flex-1 h-11 sm:h-9 px-2.5 rounded-lg border border-slate-200 text-sm sm:text-xs"
              >
                <option value="MCQ">MCQ</option>
                <option value="MSQ">MSQ</option>
                <option value="NAT">NAT</option>
              </select>
              <select
                aria-label="Question marks"
                value={newMarks}
                onChange={(e) => setNewMarks(Number(e.target.value) as 1 | 2)}
                className="w-24 sm:w-20 h-11 sm:h-9 px-2.5 rounded-lg border border-slate-200 text-sm sm:text-xs"
              >
                <option value={1}>1 Mk</option>
                <option value={2}>2 Mk</option>
              </select>
            </div>
          </div>

          <textarea
            rows={3}
            value={newPrompt}
            onChange={(e) => setNewPrompt(e.target.value)}
            placeholder="Enter question statement..."
            aria-label="Question statement"
            className="w-full p-3 rounded-lg border border-slate-200 text-base sm:text-sm"
          />

          {newType === 'NAT' ? (
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                step="any"
                value={newNatMin}
                onChange={(e) => setNewNatMin(e.target.value)}
                placeholder="Min accepted value"
                aria-label="Minimum NAT value"
                className="h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm font-mono"
              />
              <input
                type="number"
                step="any"
                value={newNatMax}
                onChange={(e) => setNewNatMax(e.target.value)}
                placeholder="Max accepted value"
                aria-label="Maximum NAT value"
                className="h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm font-mono"
              />
            </div>
          ) : (
            <div className="space-y-2.5">
              {newOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="new-correct-opt"
                    checked={newCorrectIdx === idx}
                    onChange={() => setNewCorrectIdx(idx)}
                    aria-label={`Mark option ${idx + 1} correct`}
                    className="w-5 h-5 sm:w-4 sm:h-4 accent-sky-600 shrink-0"
                  />
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const copy = [...newOptions];
                      copy[idx] = e.target.value;
                      setNewOptions(copy);
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          <input
            type="text"
            value={newExplanation}
            onChange={(e) => setNewExplanation(e.target.value)}
            placeholder="Solution notes / explanation..."
            aria-label="Solution explanation"
            className="w-full h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm"
          />

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700"
          >
            <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            Save question to bank
          </button>
        </form>
      )}
    </div>
  );
}
