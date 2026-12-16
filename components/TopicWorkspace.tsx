'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CircuitBoard,
  FileText,
  Save,
} from 'lucide-react';
import { EngineeringText } from './EngineeringText';
import { FormulaDisplay } from './FormulaDisplay';
import { computeTopicCompletionRatio } from '@/lib/study-engine';
import type {
  Chapter,
  Question,
  SavedDiagram,
  Subject,
  Topic,
  TopicProgress,
} from '@/lib/types';

type WorkspaceTab = 'learn' | 'notes' | 'visuals' | 'practice';

interface TopicWorkspaceProps {
  topic: Topic;
  subject: Subject;
  chapter: Chapter;
  progress: TopicProgress;
  topicQuestions: Question[];
  topicDiagrams: SavedDiagram[];
  onBackToSyllabus: () => void;
  onUpdateProgress: (topicId: string, patch: Partial<TopicProgress>) => void;
  onOpenDiagramInLab: (diagramId?: string) => void;
  onOpenPracticeForTopic: (topicId: string) => void;
}

export function TopicWorkspace({
  topic,
  subject,
  chapter,
  progress,
  topicQuestions,
  topicDiagrams,
  onBackToSyllabus,
  onUpdateProgress,
  onOpenDiagramInLab,
  onOpenPracticeForTopic,
}: TopicWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('learn');
  const [draftNotes, setDraftNotes] = useState<string>(progress.notes ?? '');
  const [notesDirty, setNotesDirty] = useState(false);
  const [notesViewMode, setNotesViewMode] = useState<'edit' | 'preview' | 'split'>('edit');
  const [showSubtopicDetails, setShowSubtopicDetails] = useState(true);

  const completionPct = Math.round(computeTopicCompletionRatio(topic, progress) * 100);
  const theoryParagraphs = (topic.theoryOverview ?? topic.summary)
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

  const toggleChecklistItem = (itemId: string) => {
    const exists = progress.completedChecklistIds.includes(itemId);
    const nextIds = exists
      ? progress.completedChecklistIds.filter((id) => id !== itemId)
      : [...progress.completedChecklistIds, itemId];
    onUpdateProgress(topic.id, { completedChecklistIds: nextIds });
  };

  const handleSaveNotes = () => {
    onUpdateProgress(topic.id, { notes: draftNotes });
    setNotesDirty(false);
  };

  const appendNoteSnippet = (snippet: string) => {
    setDraftNotes((prev) => (prev.trim().length > 0 ? `${prev.replace(/\s+$/, '')}\n${snippet}` : snippet));
    setNotesDirty(true);
  };

  const tabs: Array<{ id: WorkspaceTab; label: string }> = [
    { id: 'learn', label: 'Learn' },
    { id: 'notes', label: notesDirty ? 'Notes (unsaved)' : 'Notes' },
    { id: 'visuals', label: `Visuals (${topicDiagrams.length})` },
    { id: 'practice', label: `Practice (${topicQuestions.length})` },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Breadcrumb */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-500">
            <button
              type="button"
              onClick={onBackToSyllabus}
              className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-950 py-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Syllabus
            </button>
            <span aria-hidden="true">/</span>
            <span>{subject.title}</span>
            <span aria-hidden="true">/</span>
            <span>{chapter.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] font-medium text-slate-600 tabular-nums">
            <span className={progress.theoryCompleted ? 'text-emerald-700' : 'text-slate-500'}>
              {progress.theoryCompleted ? 'Theory completed' : 'Theory pending'}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className={progress.practiceCompleted ? 'text-emerald-700' : 'text-amber-700'}>
              {progress.practiceCompleted ? 'Practice completed' : 'Practice pending'}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-slate-900">{completionPct}% mastery</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              {topic.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
              <EngineeringText text={topic.summary} />
            </p>
          </div>

          {/* Independent Tab Strip */}
          <div className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-1.5 sm:px-3.5 min-h-[40px] sm:min-h-0 sm:py-1.5 text-xs font-medium rounded-md transition-colors text-center whitespace-nowrap truncate ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'learn' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Column: Detailed Theory Brief + Subtopic Guide & Checklist */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-950">
                  Theory &amp; Engineering Brief
                </h2>
                <span className="text-xs sm:text-[13px] text-slate-500">
                  {subject.code} · {topic.weightage} weightage
                </span>
              </div>

              <div className="space-y-3.5 max-w-[68ch]">
                {theoryParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] sm:text-[15px] text-slate-700 leading-[1.72]">
                    <EngineeringText text={paragraph} />
                  </p>
                ))}
              </div>

              {topic.keyTakeaways && topic.keyTakeaways.length > 0 && (
                <div className="pt-4 border-t border-slate-100 space-y-2.5 max-w-[68ch]">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-600">
                    Key Takeaways
                  </h3>
                  <ul className="space-y-2">
                    {topic.keyTakeaways.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-[1.65]"
                      >
                        <span
                          className="font-mono text-xs text-sky-700 mt-1 shrink-0 tabular-nums"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span>
                          <EngineeringText text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {topic.commonPitfalls && topic.commonPitfalls.length > 0 && (
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg p-4 space-y-2 max-w-[68ch]">
                  <h3 className="text-xs font-semibold tracking-wide text-amber-900">
                    Common GATE Traps &amp; Boundary Checks
                  </h3>
                  <ul className="space-y-2">
                    {topic.commonPitfalls.map((trap, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-amber-950 leading-[1.65]"
                      >
                        <span className="text-amber-700 font-semibold shrink-0" aria-hidden="true">
                          –
                        </span>
                        <span>
                          <EngineeringText text={trap} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-base sm:text-lg font-semibold text-slate-950">
                    Subtopic guide &amp; learning checklist
                  </h2>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5 tabular-nums">
                    {progress.completedChecklistIds.length}/{topic.checklist.length} subtopics checked
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSubtopicDetails((prev) => !prev)}
                  className="px-3.5 py-2 sm:py-1.5 rounded-md text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {showSubtopicDetails ? 'Compact checklist' : 'Show detailed notes'}
                </button>
              </div>

              <ul className="divide-y divide-slate-100">
                {topic.checklist.map((item) => {
                  const checked = progress.completedChecklistIds.includes(item.id);
                  return (
                    <li key={item.id} className="py-4 first:pt-2 last:pb-2">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklistItem(item.id)}
                          className="sr-only"
                        />
                        <span
                          className={`w-6 h-6 sm:w-5 sm:h-5 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-sky-600 border-sky-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5" />}
                        </span>
                        <span
                          className={`text-[15px] sm:text-sm leading-snug ${
                            checked
                              ? 'text-slate-950 font-semibold'
                              : showSubtopicDetails
                                ? 'text-slate-900 font-semibold'
                                : 'text-slate-700'
                          }`}
                        >
                          <EngineeringText text={item.label} />
                        </span>
                      </label>

                      {showSubtopicDetails && (item.explanation || item.formulaLatex || item.examTip) && (
                        <div className="pl-9 sm:pl-8 mt-2.5 space-y-2.5 max-w-[64ch]">
                          {item.explanation && (
                            <p className="text-sm text-slate-600 leading-[1.68]">
                              <EngineeringText text={item.explanation} />
                            </p>
                          )}
                          {item.formulaLatex && (
                            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-950 overflow-x-auto">
                              <FormulaDisplay latex={item.formulaLatex} block />
                            </div>
                          )}
                          {item.examTip && (
                            <p className="text-[13px] text-sky-950 bg-sky-50/70 border border-sky-200/70 rounded-lg px-3.5 py-2.5 leading-[1.6]">
                              <span className="font-semibold">GATE Focus: </span>
                              <EngineeringText text={item.examTip} />
                            </p>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProgress(topic.id, { theoryCompleted: !progress.theoryCompleted })
                  }
                  className={`px-4 min-h-[44px] sm:min-h-[36px] rounded-lg text-sm sm:text-xs font-medium border transition-colors ${
                    progress.theoryCompleted
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {progress.theoryCompleted ? 'Theory Completed' : 'Mark Theory Completed'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProgress(topic.id, {
                      practiceCompleted: !progress.practiceCompleted,
                    })
                  }
                  className={`px-4 min-h-[44px] sm:min-h-[36px] rounded-lg text-sm sm:text-xs font-medium border transition-colors ${
                    progress.practiceCompleted
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {progress.practiceCompleted
                    ? 'Numerical Practice Completed'
                    : 'Mark Practice Completed'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Key Formula + Resources + Independent Confidence Rating */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-5 sm:space-y-6">
            {topic.keyFormulaLatex && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-3">
                <h2 className="font-display text-base sm:text-sm font-semibold text-slate-950">Key formula</h2>
                <div className="p-3.5 sm:p-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-950 overflow-x-auto">
                  <FormulaDisplay latex={topic.keyFormulaLatex} block />
                </div>
                {topic.keyFormulaCaption && (
                  <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                    <EngineeringText text={topic.keyFormulaCaption} />
                  </p>
                )}
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-3">
              <h2 className="font-display text-sm font-semibold text-slate-950">
                Topic resources
              </h2>
              <ul className="divide-y divide-slate-100">
                {topic.resources.map((res) => (
                  <li key={res.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {res.kind === 'pdf' ? (
                        <FileText className="w-4 h-4 text-sky-700 shrink-0" />
                      ) : (
                        <BookOpen className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">{res.title}</p>
                        <p className="text-xs text-slate-500">
                          {res.ref}
                          {res.pages ? ` · ${res.pages}` : ''}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-semibold text-slate-950">
                  Confidence level
                </h2>
                <span className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                  {progress.confidence} / 5
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onUpdateProgress(topic.id, { confidence: level })}
                    aria-label={`Set confidence level ${level} out of 5`}
                    className={`h-11 sm:h-10 rounded-lg text-sm font-mono font-medium border transition-colors ${
                      progress.confidence === level
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                Record understanding independently of checklist completion.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950">
                Topic Engineering Notes
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5">
                Supports Markdown headings, bullet lists, and LaTeX math ($...$ or $$...$$).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'edit', label: 'Edit' },
                    { id: 'preview', label: 'Formatted' },
                    { id: 'split', label: 'Split' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setNotesViewMode(mode.id)}
                    className={`${mode.id === 'split' ? 'hidden lg:inline-block' : 'inline-block'} px-3 min-h-[36px] sm:min-h-0 sm:py-1 text-xs font-medium rounded-md transition-colors ${
                      notesViewMode === mode.id
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleSaveNotes}
                className="inline-flex items-center gap-2 px-4 min-h-[42px] sm:min-h-[34px] rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700 transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                {notesDirty ? 'Save notes' : 'Saved locally'}
              </button>
            </div>
          </div>

          {notesViewMode !== 'preview' && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {[
                { label: '+ Heading', snippet: '### Key Concept' },
                { label: '+ Bullet', snippet: '- ' },
                { label: '+ Bold', snippet: '**Important:** ' },
                { label: '+ Inline Math', snippet: '$H(j\\omega) = $' },
                { label: '+ Formula Block', snippet: '$$\nX(j\\omega) = \\int_{-\\infty}^{\\infty} x(t)e^{-j\\omega t}\\,dt\n$$' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => appendNoteSnippet(btn.snippet)}
                  className="shrink-0 px-3 min-h-[40px] sm:min-h-0 sm:py-1 rounded-md border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          )}

          <div
            className={`grid gap-4 ${
              notesViewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {notesViewMode !== 'preview' && (
              <textarea
                value={draftNotes}
                onChange={(e) => {
                  setDraftNotes(e.target.value);
                  setNotesDirty(true);
                }}
                rows={12}
                aria-label="Topic notes editor"
                placeholder="Record derivations, boundary conditions, common GATE traps, and shortcut formulas..."
                className="w-full p-3.5 sm:p-4 rounded-lg border border-slate-200 bg-slate-50 font-mono text-base sm:text-sm text-slate-900 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            )}

            {notesViewMode !== 'edit' && (
              <div className="p-4 sm:p-5 rounded-lg border border-slate-200 bg-slate-50/60 min-h-[240px] overflow-x-auto">
                <EngineeringText
                  text={
                    draftNotes.trim()
                      ? draftNotes
                      : 'No notes recorded yet. Switch to **Edit** to write Markdown notes and `$...$` formulas.'
                  }
                  markdown
                />
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'visuals' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950">
                Linked Visual Diagrams & Circuits
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Every diagram is editable and linked directly to {topic.title}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenDiagramInLab()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
            >
              <CircuitBoard className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              Open in Visual Lab
            </button>
          </div>

          {topicDiagrams.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-200 rounded-lg px-4">
              <p className="text-sm text-slate-600">
                No diagrams saved for {topic.title} yet.
              </p>
              <button
                type="button"
                onClick={() => onOpenDiagramInLab()}
                className="mt-3 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700"
              >
                Create schematic or block diagram
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topicDiagrams.map((diag) => (
                <div
                  key={diag.id}
                  className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      {diag.kind.toUpperCase()} · {diag.source}
                    </p>
                    <h3 className="font-display text-sm font-semibold text-slate-950 mt-1">
                      {diag.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 tabular-nums">
                      {diag.components
                        ? `${diag.components.length} components · ${diag.wires?.length ?? 0} wires`
                        : `${diag.blocks?.length ?? 0} blocks · ${diag.edges?.length ?? 0} signal paths`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenDiagramInLab(diag.id)}
                    className="w-full sm:w-auto sm:self-start px-3.5 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md text-xs font-medium border border-slate-200 hover:bg-slate-50 text-slate-800"
                  >
                    Edit in Visual Lab
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'practice' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950">
                Topic PYQs & Practice Questions
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Official GATE marking (+1/-0.33, +2/-0.67 for MCQ; zero negative for MSQ/NAT)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPracticeForTopic(topic.id)}
              className="w-full sm:w-auto px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700"
            >
              Solve in Practice Engine
            </button>
          </div>

          {topicQuestions.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-200 rounded-lg">
              <p className="text-sm text-slate-600">
                No PYQs assigned directly to this topic yet. Add custom questions in Practice Engine.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {topicQuestions.map((q) => (
                <li key={q.id} className="py-4 space-y-1.5">
                  <div className="text-xs text-slate-500 tabular-nums">
                    {q.source}
                    {q.year ? ` · ${q.year}` : ''} · {q.type} · {q.marks} Mark
                    {q.marks > 1 ? 's' : ''}
                  </div>
                  <p className="text-sm text-slate-900 leading-relaxed">
                    <EngineeringText text={q.prompt} />
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
