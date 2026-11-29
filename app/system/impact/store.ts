/**
 * On-device storage for ImpactLab (IndexedDB).
 *
 * Projects and photos never leave this device unless a learner, with their
 * teacher's AI setting switched on, chooses to send a photo for AI analysis.
 * Photos are re-encoded before storage (see images.ts), which also strips
 * camera metadata such as GPS location.
 */

import type { ImpactAIMode, ImpactProject, ImpactStats, StoredPhoto } from './types';

const DB_NAME = 'thinkbox-impactlab';
const DB_VERSION = 1;
const PROJECTS = 'projects';
const PHOTOS = 'photos';

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('This browser cannot save ImpactLab projects.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PROJECTS)) db.createObjectStore(PROJECTS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(PHOTOS)) {
        const photos = db.createObjectStore(PHOTOS, { keyPath: 'id' });
        photos.createIndex('projectId', 'projectId', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error || new Error('Could not open ImpactLab storage.'));
    };
  });
  return dbPromise;
}

function run<T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(store, mode);
        const request = fn(tx.objectStore(store));
        tx.oncomplete = () => resolve(request.result);
        tx.onerror = () => reject(tx.error || request.error);
        tx.onabort = () => reject(tx.error || new Error('Storage was interrupted.'));
      })
  );
}

export const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

// ─── Projects ────────────────────────────────────────────────────────────────

export async function listProjects(): Promise<ImpactProject[]> {
  const all = await run<ImpactProject[]>(PROJECTS, 'readonly', (s) => s.getAll() as IDBRequest<ImpactProject[]>);
  return all.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveProject(project: ImpactProject): Promise<ImpactProject> {
  const next = { ...project, updatedAt: Date.now() };
  await run(PROJECTS, 'readwrite', (s) => s.put(next));
  return next;
}

export async function deleteProject(id: string): Promise<void> {
  const photos = await listPhotoIds(id);
  await Promise.all(photos.map((photoId) => deletePhoto(photoId)));
  await run(PROJECTS, 'readwrite', (s) => s.delete(id));
}

// ─── Photos ──────────────────────────────────────────────────────────────────

export async function savePhoto(photo: StoredPhoto): Promise<void> {
  await run(PHOTOS, 'readwrite', (s) => s.put(photo));
}

export async function getPhoto(id: string): Promise<StoredPhoto | undefined> {
  return run<StoredPhoto | undefined>(PHOTOS, 'readonly', (s) => s.get(id) as IDBRequest<StoredPhoto | undefined>);
}

export async function deletePhoto(id: string): Promise<void> {
  await run(PHOTOS, 'readwrite', (s) => s.delete(id));
}

async function listPhotoIds(projectId: string): Promise<string[]> {
  return run<string[]>(PHOTOS, 'readonly', (s) => s.index('projectId').getAllKeys(projectId) as IDBRequest<string[]>);
}

// ─── Small settings kept in localStorage ─────────────────────────────────────

const AI_MODE_KEY = 'tb-impact-ai-mode';
const STATS_KEY = 'tb-impact-stats';
const AGE_KEY = 'tb-impact-age';

/** Teacher-controlled. Defaults to text-only: photos are never sent unless a teacher allows it. */
export function getAIMode(): ImpactAIMode {
  try {
    const value = localStorage.getItem(AI_MODE_KEY);
    return value === 'off' || value === 'text' || value === 'text-photos' ? value : 'text';
  } catch {
    return 'text';
  }
}

export function setAIMode(mode: ImpactAIMode) {
  try { localStorage.setItem(AI_MODE_KEY, mode); } catch { /* ignore */ }
}

export function getSavedAgeBand(): 'younger' | 'older' {
  try { return localStorage.getItem(AGE_KEY) === 'younger' ? 'younger' : 'older'; } catch { return 'older'; }
}

export function setSavedAgeBand(band: 'younger' | 'older') {
  try { localStorage.setItem(AGE_KEY, band); } catch { /* ignore */ }
}

export function computeStats(projects: ImpactProject[]): ImpactStats {
  return {
    started: projects.length,
    completed: projects.filter((p) => p.completedAt).length,
    verified: projects.filter((p) => p.verification).length,
    areas: new Set(projects.filter((p) => p.completedAt).map((p) => p.areaId)).size,
  };
}

export function readCachedStats(): ImpactStats {
  try {
    const parsed = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
    return {
      started: Number(parsed.started) || 0,
      completed: Number(parsed.completed) || 0,
      verified: Number(parsed.verified) || 0,
      areas: Number(parsed.areas) || 0,
    };
  } catch {
    return { started: 0, completed: 0, verified: 0, areas: 0 };
  }
}

export function cacheStats(stats: ImpactStats) {
  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch { /* ignore */ }
}
