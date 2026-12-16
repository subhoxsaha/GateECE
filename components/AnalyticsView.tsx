'use client';

import React, { useMemo, useState } from 'react';
import { Download, FileText, Search, Upload } from 'lucide-react';
import { EngineeringText } from './EngineeringText';
import {
  computeSubjectAnalytics,
  formatDurationClock,
} from '@/lib/study-engine';
import type { StudyOsState, SyncMutation } from '@/lib/types';

interface AnalyticsViewProps {
  state: StudyOsState;
  pendingMutations: SyncMutation[];
  onOpenTopic: (topicId: string) => void;
  onRestoreState: (nextState: StudyOsState) => void;
}

type AnalyticsTab = 'performance' | 'library' | 'backup';

export function AnalyticsView({
  state,
  pendingMutations,
  onOpenTopic,
  onRestoreState,
}: AnalyticsViewProps) {
  const [tab, setTab] = useState<AnalyticsTab>('performance');
  const [pdfQuery, setPdfQuery] = useState('');
  const [restoreMsg, setRestoreMsg] = useState('');

  const analytics = useMemo(
    () =>
      computeSubjectAnalytics(
        state.subjects,
        state.progressByTopic,
        state.attempts,
        state.sessions
      ),
    [state]
  );

  const weakTopics = useMemo(
    () =>
      analytics.rows.flatMap((row) =>
        row.weakTopics.map((wt) => ({ ...wt, subjectTitle: row.title, code: row.code }))
      ),
    [analytics]
  );

  const filteredPdfs = useMemo(() => {
    const q = pdfQuery.trim().toLowerCase();
    if (!q) return state.pdfLibrary;
    return state.pdfLibrary.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.keyExcerpts.some((e) => e.toLowerCase().includes(q))
    );
  }, [state.pdfLibrary, pdfQuery]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gate-ece-study-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StudyOsState;
      if (!parsed.subjects || !parsed.progressByTopic) {
        setRestoreMsg('Invalid backup JSON structure.');
        return;
      }
      onRestoreState(parsed);
      setRestoreMsg('Backup restored locally and queued for server sync.');
    } catch {
      setRestoreMsg('Could not parse JSON backup file.');
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            Analytics, Library & Backup
          </h1>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            Readiness index {analytics.readinessScore}/100 · {analytics.totalStudyMinutes} min
            total logged study
          </p>
        </div>

        <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full md:w-auto">
          {(
            [
              { id: 'performance', mobileLabel: 'Analytics', label: 'Subject Analytics' },
              { id: 'library', mobileLabel: 'PDFs', label: 'PDF Library' },
              { id: 'backup', mobileLabel: 'Backup', label: 'Offline Sync & Backup' },
            ] as Array<{ id: AnalyticsTab; mobileLabel: string; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-2 sm:px-3.5 py-2 sm:py-1.5 text-[13px] sm:text-xs font-medium rounded-md whitespace-nowrap text-center ${
                tab === item.id ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              <span className="sm:hidden">{item.mobileLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {tab === 'performance' && (
        <div className="space-y-5 sm:space-y-6">
          <div className="md:hidden space-y-3">
            {analytics.rows.map((r) => (
              <div
                key={r.subjectId}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-display text-[15px] font-semibold text-slate-950 leading-snug">
                    {r.code} · {r.title}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                    {r.examWeightPercent}% wt
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                    <span>Syllabus completion</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {r.completionPercent}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-sky-600 rounded-full"
                      style={{ width: `${r.completionPercent}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">Attempts</p>
                    <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                      {r.attemptsCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Accuracy</p>
                    <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                      {r.attemptsCount > 0 ? `${r.accuracyPercent}%` : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Study Time</p>
                    <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                      {r.studyMinutes}m
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Confidence</p>
                    <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                      {r.avgConfidence > 0 ? `${r.avgConfidence}/5` : '—'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4 text-right">Weight</th>
                  <th className="py-3 px-4 text-right">Completion</th>
                  <th className="py-3 px-4 text-right">Attempts</th>
                  <th className="py-3 px-4 text-right">Accuracy</th>
                  <th className="py-3 px-4 text-right">Study Time</th>
                  <th className="py-3 px-4 text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {analytics.rows.map((r) => (
                  <tr key={r.subjectId} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-medium text-slate-900">
                      {r.code} · {r.title}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-slate-500">
                      {r.examWeightPercent}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                      {r.completionPercent}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                      {r.attemptsCount}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                      {r.attemptsCount > 0 ? `${r.accuracyPercent}%` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                      {r.studyMinutes}m
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                      {r.avgConfidence > 0 ? `${r.avgConfidence}/5` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-start">
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
              <h2 className="font-display text-base font-semibold text-slate-950">
                Weak Topics Requiring Focus
              </h2>
              {weakTopics.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No weak topics flagged right now. Attempt more PYQs or update confidence ratings.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {weakTopics.map((wt) => (
                    <li
                      key={wt.topicId}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900">{wt.title}</p>
                        <p className="text-[13px] sm:text-xs text-slate-500">
                          {wt.code} · {wt.reason}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenTopic(wt.topicId)}
                        className="px-3.5 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md border border-slate-200 text-xs font-medium hover:bg-slate-50 shrink-0"
                      >
                        Review
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
              <h2 className="font-display text-base font-semibold text-slate-950">
                Recent Study Sessions
              </h2>
              <ul className="divide-y divide-slate-100">
                {state.sessions.slice(0, 6).map((ses) => {
                  const sub = state.subjects.find((s) => s.id === ses.subjectId);
                  return (
                    <li key={ses.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900">
                          {sub?.title ?? ses.subjectId} · {ses.mode}
                        </p>
                        <p className="text-[13px] sm:text-xs text-slate-500">
                          {new Date(ses.startedAt).toLocaleString()}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-700 tabular-nums shrink-0">
                        {formatDurationClock(ses.durationSeconds)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      )}

      {tab === 'library' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={pdfQuery}
              onChange={(e) => setPdfQuery(e.target.value)}
              placeholder="Search reference chapters, excerpts, concepts..."
              aria-label="Search PDF reference library"
              className="w-full h-11 sm:h-10 pl-10 pr-4 rounded-lg border border-slate-200 bg-white text-base sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPdfs.map((pdf) => (
              <div
                key={pdf.id}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <FileText className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <h3 className="font-display text-[15px] sm:text-sm font-semibold text-slate-950">
                        {pdf.title}
                      </h3>
                      <p className="text-[13px] sm:text-xs text-slate-500">
                        {pdf.authorOrSource} · {pdf.pages} pages
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenTopic(pdf.topicId)}
                    className="text-xs font-medium text-sky-700 hover:underline shrink-0 min-h-[36px] inline-flex items-center"
                  >
                    Open Topic
                  </button>
                </div>
                <p className="text-sm sm:text-xs text-slate-600 leading-relaxed">
                  <EngineeringText text={pdf.summary} />
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                  {pdf.keyExcerpts.map((ex, i) => (
                    <li key={i} className="text-[13px] sm:text-xs text-slate-700 leading-relaxed">
                      • <EngineeringText text={ex} />
                    </li>
                  ))}
                </ul>
                <p className="text-xs sm:text-[11px] text-slate-500">{pdf.tags.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'backup' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-start">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
            <h2 className="font-display text-base font-semibold text-slate-950">
              Local Backup & Restore
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your syllabus progress, notes, PYQ attempts, mistakes, FSRS cards, and diagrams are
              stored locally in IndexedDB and synchronized with the local API store.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExportJson}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
              >
                <Download className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                Download JSON Backup
              </button>

              <label className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-sm sm:text-xs font-medium border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer">
                <Upload className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                Restore from JSON
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="sr-only"
                />
              </label>
            </div>
            {restoreMsg && <p className="text-sm sm:text-xs font-medium text-sky-700">{restoreMsg}</p>}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-slate-950">
                Offline Pending Sync Queue
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                {pendingMutations.length} pending
              </span>
            </div>
            {pendingMutations.length === 0 ? (
              <p className="text-sm text-slate-500">
                All local changes are synchronized with the backend store. Last sync:{' '}
                {new Date(state.lastSyncedAt).toLocaleString()}
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 text-[13px] sm:text-xs">
                {pendingMutations.slice(0, 8).map((mut) => (
                  <li key={mut.mutationId} className="py-2 flex justify-between gap-2 text-slate-600">
                    <span className="truncate">
                      {mut.entityType} · {mut.mutationId}
                    </span>
                    <span className="font-mono shrink-0">
                      {new Date(mut.createdAt).toLocaleTimeString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
