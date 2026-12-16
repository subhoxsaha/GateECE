'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { EngineeringText } from './EngineeringText';
import { computeTopicCompletionRatio } from '@/lib/study-engine';
import type { Subject, TopicProgress } from '@/lib/types';

interface SyllabusExplorerProps {
  subjects: Subject[];
  progressByTopic: Record<string, TopicProgress>;
  syllabusVersion: string;
  onOpenTopic: (topicId: string) => void;
}

type FilterMode = 'all' | 'in_progress' | 'completed' | 'pending_practice';

export function SyllabusExplorer({
  subjects,
  progressByTopic,
  syllabusVersion,
  onOpenTopic,
}: SyllabusExplorerProps) {
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({
    'sub-sig': true,
    'sub-net': true,
  });
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});
  const [filterText, setFilterText] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  const toggleSubject = (subjectId: string) => {
    setExpandedSubjects((prev) => ({ ...prev, [subjectId]: !prev[subjectId] }));
  };

  const toggleChapter = (chapterId: string) => {
    setCollapsedChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const filteredSubjects = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return subjects
      .map((sub) => {
        const chapters = sub.chapters
          .map((ch) => {
            const topics = ch.topics.filter((top) => {
              const prog = progressByTopic[top.id];
              const ratio = computeTopicCompletionRatio(top, prog);
              if (filterMode === 'completed' && ratio < 1) return false;
              if (filterMode === 'in_progress' && (ratio === 0 || ratio >= 1)) return false;
              if (filterMode === 'pending_practice' && prog?.practiceCompleted) return false;

              if (!q) return true;
              return (
                top.title.toLowerCase().includes(q) ||
                top.summary.toLowerCase().includes(q) ||
                (top.theoryOverview ?? '').toLowerCase().includes(q) ||
                top.checklist.some(
                  (item) =>
                    item.label.toLowerCase().includes(q) ||
                    (item.explanation ?? '').toLowerCase().includes(q)
                ) ||
                sub.title.toLowerCase().includes(q) ||
                ch.title.toLowerCase().includes(q)
              );
            });
            return { ...ch, topics };
          })
          .filter((ch) => ch.topics.length > 0);
        return { ...sub, chapters };
      })
      .filter((sub) => sub.chapters.length > 0);
  }, [subjects, progressByTopic, filterText, filterMode]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            Official GATE ECE Syllabus
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Version {syllabusVersion} · Select any topic to open its structured workspace
          </p>
        </div>

        <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
          {(
            [
              { id: 'all', label: 'All Topics' },
              { id: 'in_progress', label: 'In Progress' },
              { id: 'pending_practice', label: 'Practice Pending' },
              { id: 'completed', label: 'Completed' },
            ] as Array<{ id: FilterMode; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id)}
              className={`px-3 min-h-[40px] sm:min-h-0 sm:py-1.5 text-[13px] sm:text-xs font-medium rounded-md transition-colors text-center whitespace-nowrap ${
                filterMode === tab.id
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Filter subjects, chapters, or topics..."
          aria-label="Filter syllabus"
          className="w-full h-11 sm:h-10 pl-10 pr-4 rounded-lg border border-slate-200 bg-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
        />
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm text-slate-600">
            No syllabus topics match the current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterText('');
              setFilterMode('all');
            }}
            className="mt-3 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredSubjects.map((subject) => {
            const isExpanded = Boolean(expandedSubjects[subject.id] || filterText.trim().length > 0);
            const allSubTopics = subject.chapters.flatMap((c) => c.topics);
            const avgRatio =
              allSubTopics.length === 0
                ? 0
                : Math.round(
                    (allSubTopics.reduce(
                      (acc, t) => acc + computeTopicCompletionRatio(t, progressByTopic[t.id]),
                      0
                    ) /
                      allSubTopics.length) *
                      100
                  );

            return (
              <div
                key={subject.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleSubject(subject.id)}
                  aria-expanded={isExpanded}
                  className="w-full px-3.5 py-3.5 sm:px-5 sm:py-4 min-h-[64px] flex items-center justify-between gap-3 sm:gap-4 hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <h2 className="font-display text-base font-semibold text-slate-950">
                        {subject.title}
                      </h2>
                      <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5 tabular-nums">
                        {subject.code} · {subject.examWeightPercent}% exam weight ·{' '}
                        {subject.chapters.length} chapters · {allSubTopics.length} topics
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden sm:block w-28 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-sky-600 rounded-full"
                        style={{ width: `${avgRatio}%` }}
                      />
                    </div>
                    <span className="font-mono text-sm sm:text-xs font-medium text-slate-700 tabular-nums w-10 text-right">
                      {avgRatio}%
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 divide-y divide-slate-100">
                    {subject.overview && (
                      <div className="px-3.5 py-3.5 sm:px-5 bg-white text-sm text-slate-600 leading-[1.68]">
                        <p className="max-w-[74ch]">
                          <EngineeringText text={subject.overview} />
                        </p>
                      </div>
                    )}
                    {subject.chapters.map((chapter) => {
                      const isChapterOpen =
                        filterText.trim().length > 0 || !collapsedChapters[chapter.id];
                      const chapterPct =
                        chapter.topics.length === 0
                          ? 0
                          : Math.round(
                              (chapter.topics.reduce(
                                (acc, t) =>
                                  acc + computeTopicCompletionRatio(t, progressByTopic[t.id]),
                                0
                              ) /
                                chapter.topics.length) *
                                100
                            );

                      return (
                        <div key={chapter.id} className="px-3.5 py-3.5 sm:px-5 bg-slate-50/50 space-y-3">
                          <button
                            type="button"
                            onClick={() => toggleChapter(chapter.id)}
                            aria-expanded={isChapterOpen}
                            className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left rounded-md px-1 -mx-1 hover:bg-slate-100/80 transition-colors"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {isChapterOpen ? (
                                <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              )}
                              <h3 className="text-xs sm:text-[13px] font-semibold text-slate-700 tracking-wide truncate">
                                Chapter {chapter.order}. {chapter.title}
                              </h3>
                            </div>
                            <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                              {chapter.topics.length}{' '}
                              {chapter.topics.length === 1 ? 'topic' : 'topics'} · {chapterPct}%
                            </span>
                          </button>
                          {isChapterOpen && (
                            <div className="space-y-2.5">
                              {chapter.topics.map((topic) => {
                                const prog = progressByTopic[topic.id];
                                const pct = Math.round(
                                  computeTopicCompletionRatio(topic, prog) * 100
                                );
                                const conf = prog?.confidence ?? 0;

                                return (
                                  <div
                                    key={topic.id}
                                    className="bg-white border border-slate-200 rounded-lg p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
                                  >
                                    <div className="min-w-0">
                                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-[13px] text-slate-500 mb-1">
                                        <span>{topic.weightage} Priority</span>
                                        <span aria-hidden="true">·</span>
                                        <span className="tabular-nums">
                                          {topic.checklist.length} subtopics
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span>
                                          {prog?.theoryCompleted ? 'Theory done' : 'Theory pending'}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span>
                                          {prog?.practiceCompleted
                                            ? 'Practice done'
                                            : 'Practice pending'}
                                        </span>
                                        {conf > 0 && (
                                          <>
                                            <span aria-hidden="true">·</span>
                                            <span className="tabular-nums">
                                              Confidence {conf}/5
                                            </span>
                                          </>
                                        )}
                                      </div>
                                      <h4 className="font-display text-[15px] sm:text-sm font-semibold text-slate-950">
                                        {topic.title}
                                      </h4>
                                      <p className="text-[13px] sm:text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                                        <EngineeringText text={topic.summary} />
                                      </p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2.5 sm:gap-4 shrink-0 pt-1 sm:pt-0">
                                      <div className="flex items-center justify-between sm:block">
                                        <span className="text-xs text-slate-500 sm:hidden">
                                          Mastery
                                        </span>
                                        <span className="font-mono text-sm sm:text-xs text-slate-600 tabular-nums">
                                          {pct}% mastery
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => onOpenTopic(topic.id)}
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] sm:min-h-[36px] rounded-lg text-sm sm:text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
                                      >
                                        Open Workspace
                                        <ArrowRight className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
