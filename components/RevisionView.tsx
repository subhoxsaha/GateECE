'use client';

import React, { useMemo, useState } from 'react';
import { Eye, Plus, RotateCcw } from 'lucide-react';
import { EngineeringText } from './EngineeringText';
import { FormulaDisplay } from './FormulaDisplay';
import { scheduleFsrsCard } from '@/lib/study-engine';
import type { Flashcard, FsrsRating, Subject } from '@/lib/types';

interface RevisionViewProps {
  subjects: Subject[];
  flashcards: Flashcard[];
  nowMs: number;
  onReviewCard: (cardId: string, rating: FsrsRating) => void;
  onAddFlashcard: (payload: {
    topicId: string;
    subjectId: string;
    front: string;
    formulaLatex?: string;
    back: string;
  }) => void;
  onOpenTopic: (topicId: string) => void;
}

type RevisionTab = 'due' | 'all' | 'formulas';

export function RevisionView({
  subjects,
  flashcards,
  nowMs,
  onReviewCard,
  onAddFlashcard,
  onOpenTopic,
}: RevisionViewProps) {
  const [tab, setTab] = useState<RevisionTab>('due');
  const [revealed, setRevealed] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const allTopics = useMemo(
    () =>
      subjects.flatMap((s) =>
        s.chapters.flatMap((c) => c.topics.map((t) => ({ topic: t, subject: s })))
      ),
    [subjects]
  );

  const [newTopicId, setNewTopicId] = useState(allTopics[0]?.topic.id ?? 'top-sig-ft');
  const [newFront, setNewFront] = useState('');
  const [newFormula, setNewFormula] = useState('');
  const [newBack, setNewBack] = useState('');

  const dueCards = useMemo(() => {
    return flashcards.filter((c) => new Date(c.dueAt).getTime() <= nowMs);
  }, [flashcards, nowMs]);

  const activeCard = dueCards[0];

  const previewIntervals = useMemo(() => {
    if (!activeCard) return null;
    const now = new Date(nowMs);
    return {
      again: scheduleFsrsCard(activeCard, 'again', now).intervalDays,
      hard: scheduleFsrsCard(activeCard, 'hard', now).intervalDays,
      good: scheduleFsrsCard(activeCard, 'good', now).intervalDays,
      easy: scheduleFsrsCard(activeCard, 'easy', now).intervalDays,
    };
  }, [activeCard, nowMs]);

  const handleRate = (rating: FsrsRating) => {
    if (!activeCard) return;
    onReviewCard(activeCard.id, rating);
    setRevealed(false);
  };

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const target = allTopics.find((t) => t.topic.id === newTopicId);
    if (!target) return;
    onAddFlashcard({
      topicId: target.topic.id,
      subjectId: target.subject.id,
      front: newFront.trim(),
      formulaLatex: newFormula.trim() || undefined,
      back: newBack.trim(),
    });
    setNewFront('');
    setNewFormula('');
    setNewBack('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            FSRS Revision & Formula Book
          </h1>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {dueCards.length} cards due now · {flashcards.length} total cards in memory queue
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto">
          <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
            {(
              [
                { id: 'due', mobileLabel: `Due (${dueCards.length})`, label: `Due Today (${dueCards.length})` },
                { id: 'all', mobileLabel: 'All Cards', label: 'All Cards' },
                { id: 'formulas', mobileLabel: 'Formulas', label: 'Formula Book' },
              ] as Array<{ id: RevisionTab; mobileLabel: string; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-2 sm:px-3 py-2 sm:py-1.5 text-[13px] sm:text-xs font-medium rounded-md whitespace-nowrap text-center ${
                  tab === item.id ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                }`}
              >
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((s) => !s)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
          >
            <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            New Card
          </button>
        </div>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddCardSubmit}
          className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 max-w-2xl"
        >
          <h2 className="font-display text-base sm:text-sm font-semibold text-slate-950">
            Create Formula Flashcard
          </h2>
          <select
            aria-label="Flashcard topic"
            value={newTopicId}
            onChange={(e) => setNewTopicId(e.target.value)}
            className="w-full h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-xs bg-white"
          >
            {allTopics.map(({ topic, subject }) => (
              <option key={topic.id} value={topic.id}>
                {subject.code} — {topic.title}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            placeholder="Front prompt (question or theorem)..."
            aria-label="Flashcard front prompt"
            className="w-full h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm"
          />
          <input
            type="text"
            value={newFormula}
            onChange={(e) => setNewFormula(e.target.value)}
            placeholder="Optional LaTeX formula (e.g. X(jw) = ...)"
            aria-label="Flashcard LaTeX formula"
            className="w-full h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm font-mono"
          />
          <textarea
            rows={2}
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            placeholder="Back answer / boundary conditions..."
            aria-label="Flashcard back answer"
            className="w-full p-3 rounded-lg border border-slate-200 text-base sm:text-sm"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 sm:flex-none px-4 min-h-[42px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700"
            >
              Save flashcard
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex-1 sm:flex-none px-4 min-h-[42px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium border border-slate-200 text-slate-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {tab === 'due' && (
        <div className="max-w-2xl">
          {!activeCard ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 text-center space-y-3">
              <RotateCcw className="w-8 h-8 text-emerald-600 mx-auto" />
              <h2 className="font-display text-lg font-semibold text-slate-950">
                All due revisions complete
              </h2>
              <p className="text-sm text-slate-600">
                Your FSRS schedule is up to date. Browse the Formula Book or All Cards tab to study ahead.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5 sm:space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-xs text-slate-500 tabular-nums">
                <span>
                  {activeCard.source} · State: {activeCard.state} · Stability{' '}
                  {activeCard.stability}d
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTopic(activeCard.topicId)}
                  className="text-sky-700 hover:underline font-medium min-h-[36px] inline-flex items-center"
                >
                  Open Topic
                </button>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-lg font-semibold text-slate-950 leading-snug">
                  <EngineeringText text={activeCard.front} />
                </h2>

                {revealed && (
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    {activeCard.formulaLatex && (
                      <div className="p-3.5 sm:p-4 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
                        <FormulaDisplay latex={activeCard.formulaLatex} block />
                      </div>
                    )}
                    <p className="text-[15px] sm:text-sm text-slate-700 leading-[1.68]">
                      <EngineeringText text={activeCard.back} />
                    </p>
                  </div>
                )}
              </div>

              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="w-full h-12 sm:h-11 rounded-lg bg-slate-900 text-white text-[15px] sm:text-sm font-medium hover:bg-slate-800 inline-flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Reveal Answer
                </button>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRate('again')}
                    className="min-h-[54px] p-3 sm:p-2.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-900 text-center"
                  >
                    <span className="block text-sm sm:text-xs font-semibold">Again</span>
                    <span className="block text-xs sm:text-[11px] font-mono tabular-nums text-rose-700 mt-0.5">
                      15 min
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('hard')}
                    className="min-h-[54px] p-3 sm:p-2.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900 text-center"
                  >
                    <span className="block text-sm sm:text-xs font-semibold">Hard</span>
                    <span className="block text-xs sm:text-[11px] font-mono tabular-nums text-amber-700 mt-0.5">
                      {previewIntervals?.hard ?? 1}d
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('good')}
                    className="min-h-[54px] p-3 sm:p-2.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-900 text-center"
                  >
                    <span className="block text-sm sm:text-xs font-semibold">Good</span>
                    <span className="block text-xs sm:text-[11px] font-mono tabular-nums text-sky-700 mt-0.5">
                      {previewIntervals?.good ?? 2}d
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('easy')}
                    className="min-h-[54px] p-3 sm:p-2.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-center"
                  >
                    <span className="block text-sm sm:text-xs font-semibold">Easy</span>
                    <span className="block text-xs sm:text-[11px] font-mono tabular-nums text-emerald-700 mt-0.5">
                      {previewIntervals?.easy ?? 4}d
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === 'all' && (
        <>
          <div className="sm:hidden space-y-3">
            {flashcards.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5"
              >
                <p className="text-[15px] font-medium text-slate-950 leading-snug">
                  <EngineeringText text={c.front} />
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1 border-t border-slate-100">
                  <span className="capitalize font-medium">{c.state}</span>
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <span>Interval: {c.intervalDays}d</span>
                    <span>Due: {new Date(c.dueAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden sm:block bg-white border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Prompt</th>
                  <th className="py-3 px-4">State</th>
                  <th className="py-3 px-4 text-right">Interval</th>
                  <th className="py-3 px-4 text-right">Next Due</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {flashcards.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-medium text-slate-900">
                      <EngineeringText text={c.front} />
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">{c.state}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                      {c.intervalDays}d
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 tabular-nums">
                      {new Date(c.dueAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allTopics
            .filter(({ topic }) => Boolean(topic.keyFormulaLatex))
            .map(({ topic, subject }) => (
              <div
                key={topic.id}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{subject.title}</span>
                  <button
                    type="button"
                    onClick={() => onOpenTopic(topic.id)}
                    className="text-sky-700 hover:underline font-medium min-h-[32px] inline-flex items-center shrink-0"
                  >
                    Open Topic
                  </button>
                </div>
                <h3 className="font-display text-[15px] sm:text-sm font-semibold text-slate-950">
                  {topic.title}
                </h3>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
                  <FormulaDisplay latex={topic.keyFormulaLatex!} block />
                </div>
                {topic.keyFormulaCaption && (
                  <p className="text-[13px] sm:text-xs text-slate-600 leading-relaxed">
                    <EngineeringText text={topic.keyFormulaCaption} />
                  </p>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
