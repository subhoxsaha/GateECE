'use client';

import { createInitialStudyOsState } from './pyq-data';
import { OFFICIAL_GATE_ECE_SYLLABUS, SYLLABUS_VERSION } from './syllabus-data';
import type { StudyOsState, SyncMutation } from './types';

const DB_NAME = 'gate_ece_study_os_db';
const DB_VERSION = 1;
const STATE_STORE = 'app_state';
const QUEUE_STORE = 'sync_queue';
const STATE_KEY = 'primary_state';
const LS_FALLBACK_KEY = 'gate_ece_study_os_state_v1';
const LS_QUEUE_KEY = 'gate_ece_study_os_queue_v1';

function upgradeSyllabusIfNeeded(stored: StudyOsState): StudyOsState {
  return {
    ...stored,
    syllabusVersion: SYLLABUS_VERSION,
    subjects: OFFICIAL_GATE_ECE_SYLLABUS,
  };
}

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STATE_STORE)) {
          db.createObjectStore(STATE_STORE);
        }
        if (!db.objectStoreNames.contains(QUEUE_STORE)) {
          db.createObjectStore(QUEUE_STORE, { keyPath: 'mutationId' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadLocalState(): Promise<StudyOsState> {
  const db = await openDatabase();
  if (db) {
    try {
      const stored = await new Promise<StudyOsState | undefined>((resolve) => {
        const tx = db.transaction(STATE_STORE, 'readonly');
        const store = tx.objectStore(STATE_STORE);
        const req = store.get(STATE_KEY);
        req.onsuccess = () => resolve(req.result as StudyOsState | undefined);
        req.onerror = () => resolve(undefined);
      });
      if (stored && stored.subjects?.length) {
        return upgradeSyllabusIfNeeded(stored);
      }
    } catch {
      // fall through to localStorage
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StudyOsState;
        if (parsed && parsed.subjects?.length) {
          return upgradeSyllabusIfNeeded(parsed);
        }
      }
    } catch {
      // fall through to seed
    }
  }

  return createInitialStudyOsState();
}

export async function saveLocalState(state: StudyOsState): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  const db = await openDatabase();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STATE_STORE, 'readwrite');
        const store = tx.objectStore(STATE_STORE);
        store.put(state, STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // already stored in localStorage
    }
  }
}

export async function loadSyncQueue(): Promise<SyncMutation[]> {
  const db = await openDatabase();
  if (db) {
    try {
      const items = await new Promise<SyncMutation[]>((resolve) => {
        const tx = db.transaction(QUEUE_STORE, 'readonly');
        const store = tx.objectStore(QUEUE_STORE);
        const req = store.getAll();
        req.onsuccess = () => resolve((req.result as SyncMutation[]) ?? []);
        req.onerror = () => resolve([]);
      });
      return items;
    } catch {
      // fallback
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(LS_QUEUE_KEY);
      return raw ? (JSON.parse(raw) as SyncMutation[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

export async function enqueueSyncMutation(mutation: SyncMutation): Promise<SyncMutation[]> {
  const current = await loadSyncQueue();
  const next = [...current.filter((m) => m.mutationId !== mutation.mutationId), mutation];

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LS_QUEUE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const db = await openDatabase();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(QUEUE_STORE, 'readwrite');
        const store = tx.objectStore(QUEUE_STORE);
        store.put(mutation);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore
    }
  }

  return next;
}

export async function clearSyncMutations(mutationIds: string[]): Promise<SyncMutation[]> {
  const idSet = new Set(mutationIds);
  const current = await loadSyncQueue();
  const remaining = current.filter((m) => !idSet.has(m.mutationId));

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LS_QUEUE_KEY, JSON.stringify(remaining));
    } catch {
      // ignore
    }
  }

  const db = await openDatabase();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(QUEUE_STORE, 'readwrite');
        const store = tx.objectStore(QUEUE_STORE);
        for (const id of mutationIds) {
          store.delete(id);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore
    }
  }

  return remaining;
}

export function createMutationId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
