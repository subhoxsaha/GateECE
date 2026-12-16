'use client';

import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  CircuitBoard,
  Clock,
  FileText,
  Home,
  Menu,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Square,
  X,
} from 'lucide-react';
import { formatTimerSeconds } from '@/lib/study-engine';
import type { StudySession, Subject, Topic } from '@/lib/types';

export type NavSection =
  | 'dashboard'
  | 'syllabus'
  | 'workspace'
  | 'practice'
  | 'visual-lab'
  | 'revision'
  | 'analytics';

interface AppShellProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenTopic: (topicId: string) => void;
  subjects: Subject[];
  selectedTopic: Topic;
  timerRunning: boolean;
  timerSeconds: number;
  timerMode: StudySession['mode'];
  onTimerModeChange: (mode: StudySession['mode']) => void;
  onToggleTimer: () => void;
  onSaveTimerSession: () => void;
  onResetTimer: () => void;
  pendingSyncCount: number;
  isOnline: boolean;
  isSyncing: boolean;
  onSyncNow: () => void;
  dueRevisionCount: number;
  children: React.ReactNode;
}

export function AppShell({
  activeSection,
  onNavigate,
  onOpenTopic,
  subjects,
  selectedTopic,
  timerRunning,
  timerSeconds,
  timerMode,
  onTimerModeChange,
  onToggleTimer,
  onSaveTimerSession,
  onResetTimer,
  pendingSyncCount,
  isOnline,
  isSyncing,
  onSyncNow,
  dueRevisionCount,
  children,
}: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matches: Array<{ topicId: string; title: string; subjectTitle: string }> = [];
    for (const sub of subjects) {
      for (const ch of sub.chapters) {
        for (const top of ch.topics) {
          if (
            top.title.toLowerCase().includes(q) ||
            top.summary.toLowerCase().includes(q) ||
            sub.title.toLowerCase().includes(q)
          ) {
            matches.push({ topicId: top.id, title: top.title, subjectTitle: sub.title });
          }
        }
      }
    }
    return matches.slice(0, 8);
  }, [searchQuery, subjects]);

  const navItems: Array<{
    id: NavSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    meta?: string;
  }> = [
    { id: 'dashboard', label: 'Overview', icon: Home },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen, meta: `${subjects.length}` },
    { id: 'workspace', label: 'Topic Workspace', icon: FileText },
    { id: 'practice', label: 'Practice & PYQs', icon: CheckCircle2 },
    { id: 'visual-lab', label: 'Visual Lab', icon: CircuitBoard },
    {
      id: 'revision',
      label: 'Revision',
      icon: RotateCcw,
      meta: dueRevisionCount > 0 ? `${dueRevisionCount} due` : undefined,
    },
    { id: 'analytics', label: 'Analytics & Library', icon: BarChart3 },
  ];

  const mobileItems: Array<{
    id: NavSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
    { id: 'practice', label: 'Practice', icon: CheckCircle2 },
    { id: 'revision', label: 'Revision', icon: RotateCcw },
    { id: 'analytics', label: 'Stats', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex lg:sticky lg:top-0 lg:h-screen flex-col shrink-0 border-r border-slate-200 bg-white transition-all duration-150 ${
          sidebarCollapsed ? 'w-[72px]' : 'w-[256px]'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
            >
              <span className="font-display font-bold text-base tracking-tight text-slate-950 block whitespace-nowrap">
                GATE ECE Study OS
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={sidebarCollapsed ? item.label : undefined}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!sidebarCollapsed && item.meta && (
                  <span
                    className={`text-xs tabular-nums ${
                      active ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {item.meta}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Active Study Timer + Offline Queue Dock */}
        <div className="p-3 border-t border-slate-200 space-y-3 shrink-0">
          {!sidebarCollapsed ? (
            <>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span className="font-medium text-slate-700">Study Timer</span>
                  <select
                    aria-label="Study session mode"
                    value={timerMode}
                    onChange={(e) => onTimerModeChange(e.target.value as StudySession['mode'])}
                    className="text-xs bg-transparent text-slate-600 focus:outline-none cursor-pointer"
                  >
                    <option value="Theory">Theory</option>
                    <option value="Practice">Practice</option>
                    <option value="Revision">Revision</option>
                    <option value="Visual Lab">Visual Lab</option>
                  </select>
                </div>
                <div className="font-mono text-xl font-semibold text-slate-950 tabular-nums mb-1">
                  {formatTimerSeconds(timerSeconds)}
                </div>
                <p className="text-xs text-slate-500 truncate mb-2.5" title={selectedTopic.title}>
                  {selectedTopic.title}
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onToggleTimer}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-sky-600 text-white hover:bg-sky-700 transition-colors"
                  >
                    {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {timerRunning ? 'Pause' : 'Start'}
                  </button>
                  {timerSeconds > 0 && (
                    <button
                      type="button"
                      onClick={onSaveTimerSession}
                      aria-label="Log study session"
                      title="Save session"
                      className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-md text-xs font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    >
                      <Square className="w-3 h-3 mr-1" />
                      Log
                    </button>
                  )}
                  {timerSeconds > 0 && !timerRunning && (
                    <button
                      type="button"
                      onClick={onResetTimer}
                      aria-label="Reset timer"
                      className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between px-1 text-xs text-slate-500">
                <span className="truncate">
                  {isOnline ? 'Local + Synced' : 'Offline Mode'}
                  {pendingSyncCount > 0 ? ` · ${pendingSyncCount} queued` : ''}
                </span>
                <button
                  type="button"
                  onClick={onSyncNow}
                  disabled={isSyncing || !isOnline}
                  aria-label="Sync offline queue"
                  className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 disabled:text-slate-400 font-medium"
                >
                  <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  Sync
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={onToggleTimer}
              aria-label={timerRunning ? 'Pause study timer' : 'Start study timer'}
              className="w-full p-2.5 rounded-lg bg-sky-600 text-white flex items-center justify-center hover:bg-sky-700"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer (All Modules + Study Timer + Sync) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[85vw] max-w-[320px] h-full bg-white border-r border-slate-200 flex flex-col shadow-xl">
            <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
              <span className="font-display font-bold text-base tracking-tight text-slate-950">
                GATE ECE Study OS
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close mobile menu"
                className="p-2.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Mobile drawer navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className="w-5 h-5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.meta && (
                      <span
                        className={`text-xs tabular-nums ${
                          active ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {item.meta}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-200 space-y-3 shrink-0 bg-slate-50/70">
              <div className="p-3.5 rounded-lg bg-white border border-slate-200">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span className="font-semibold text-slate-700">Study Timer</span>
                  <select
                    aria-label="Mobile study session mode"
                    value={timerMode}
                    onChange={(e) => onTimerModeChange(e.target.value as StudySession['mode'])}
                    className="text-xs bg-transparent text-slate-700 font-medium focus:outline-none"
                  >
                    <option value="Theory">Theory</option>
                    <option value="Practice">Practice</option>
                    <option value="Revision">Revision</option>
                    <option value="Visual Lab">Visual Lab</option>
                  </select>
                </div>
                <div className="font-mono text-2xl font-semibold text-slate-950 tabular-nums mb-1">
                  {formatTimerSeconds(timerSeconds)}
                </div>
                <p className="text-xs text-slate-500 truncate mb-3">{selectedTopic.title}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleTimer}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-[42px] rounded-lg text-sm font-medium bg-sky-600 text-white hover:bg-sky-700"
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {timerRunning ? 'Pause' : 'Start'}
                  </button>
                  {timerSeconds > 0 && (
                    <button
                      type="button"
                      onClick={onSaveTimerSession}
                      className="inline-flex items-center justify-center px-3 min-h-[42px] rounded-lg text-sm font-medium border border-slate-300 bg-white text-slate-700"
                    >
                      Log
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  {isOnline ? 'Local + Synced' : 'Offline Mode'}
                  {pendingSyncCount > 0 ? ` · ${pendingSyncCount} queued` : ''}
                </span>
                <button
                  type="button"
                  onClick={onSyncNow}
                  disabled={isSyncing || !isOnline}
                  className="inline-flex items-center gap-1 text-sky-700 font-medium px-2 py-1"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  Sync
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Slim Single-Row Mobile Header + Optional Expandable Search / Desktop 1-Row */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-3 sm:px-6 lg:px-8 lg:h-16 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="h-14 flex items-center justify-between gap-2 lg:hidden">
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="p-2 -ml-1.5 rounded-lg text-slate-700 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="font-display font-bold text-base tracking-tight text-slate-950 whitespace-nowrap truncate"
              >
                <span className="sm:hidden">GATE ECE</span>
                <span className="hidden sm:inline">GATE ECE Study OS</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onToggleTimer}
                aria-label={timerRunning ? 'Pause study timer' : 'Start study timer'}
                className={`inline-flex items-center gap-1.5 px-2.5 min-h-[40px] rounded-lg border text-xs font-mono font-medium tabular-nums transition-colors ${
                  timerRunning
                    ? 'border-sky-300 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {timerRunning ? (
                  <Pause className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                )}
                <span>{formatTimerSeconds(timerSeconds)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen((prev) => {
                    const next = !prev;
                    if (next) {
                      requestAnimationFrame(() => searchInputRef.current?.focus());
                    }
                    return next;
                  });
                }}
                aria-label="Toggle topic search"
                aria-expanded={mobileSearchOpen}
                className={`min-w-[44px] min-h-[44px] rounded-lg flex items-center justify-center transition-colors ${
                  mobileSearchOpen
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('workspace')}
                className={`px-3 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeSection === 'workspace'
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                Workspace
              </button>
            </div>
          </div>

          <div
            className={`relative flex-1 w-full lg:max-w-xl min-w-0 ${
              mobileSearchOpen ? 'block pb-3 lg:pb-0' : 'hidden lg:block'
            }`}
          >
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-[22px] lg:top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, notes, PYQs..."
              aria-label="Search topics, notes, PYQs"
              className="w-full h-11 lg:h-10 pl-10 pr-3 rounded-lg border border-slate-200 bg-slate-50 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-transparent"
            />
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-12 lg:top-11 bg-white border border-slate-200 rounded-lg shadow-lg py-1.5 z-50">
                {searchResults.length === 0 ? (
                  <p className="px-3.5 py-2.5 text-sm text-slate-500">
                    No matching topics found in syllabus.
                  </p>
                ) : (
                  searchResults.map((res) => (
                    <button
                      key={res.topicId}
                      type="button"
                      onMouseDown={() => {
                        onOpenTopic(res.topicId);
                        setSearchQuery('');
                        setMobileSearchOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2.5 min-h-[44px] hover:bg-slate-50 flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-medium text-slate-900 truncate">
                        {res.title}
                      </span>
                      <span className="text-xs text-slate-500 shrink-0">{res.subjectTitle}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('workspace')}
              className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Open Workspace
            </button>
          </div>
        </header>

        {/* Scrollable Workspace Viewport */}
        <main className="flex-1 px-3.5 py-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-[1280px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="h-16 flex items-center justify-around px-1.5 gap-1">
          {mobileItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-1 flex-1 min-h-[48px] rounded-lg text-xs font-medium transition-colors ${
                  active ? 'bg-sky-50 text-sky-800 font-semibold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
