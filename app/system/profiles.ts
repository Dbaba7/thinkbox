/**
 * Learner profiles on a shared device (a class tablet or computer).
 *
 * No accounts and no passwords: each learner picks their name. The app keeps
 * using its normal progress keys in localStorage; switching learner saves the
 * current keys into that learner's snapshot and loads the other learner's.
 * The teacher dashboard reads every snapshot to report on the class.
 *
 * Signed-in (cloud) users keep a single profile, so cloud sync is never mixed up.
 */

export interface LearnerProfile {
  id: string;
  name: string;
  createdAt: number;
}

/** Everything that belongs to one learner. */
export const PROFILE_KEYS = [
  'tb-xp', 'tb-level', 'tb-streak', 'tb-streak-last-active', 'tb-quizzes-completed', 'tb-perfect-quizzes',
  'tb-backpack', 'tb-history', 'tb-topic-mastery', 'tb-achievements', 'tb-settings', 'tb-topic-queries',
  'tb-avatar', 'tb-dictionary-recent', 'tb-username', 'tb-active-days', 'tb-impact-stats', 'tb-impact-age', 'tb-onboarded',
];

const LIST = 'tb-profiles';
const ACTIVE = 'tb-profile-active';
const SNAPSHOT = (id: string) => `tb-profile-data:${id}`;
export const PICKED_THIS_SESSION = 'tb-profile-picked';

const read = <T,>(key: string, fallback: T): T => {
  try { const raw = localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; }
};

export const isSignedIn = () => { try { return Boolean(localStorage.getItem('tb-user-id')); } catch { return false; } };

/** Makes sure there is at least one profile (the existing learner) and returns the list. */
export function getProfiles(): LearnerProfile[] {
  let list = read<LearnerProfile[]>(LIST, []);
  if (!list.length) {
    const name = (() => { try { return localStorage.getItem('tb-username') || 'Learner 1'; } catch { return 'Learner 1'; } })();
    list = [{ id: 'p-1', name, createdAt: Date.now() }];
    try {
      localStorage.setItem(LIST, JSON.stringify(list));
      localStorage.setItem(ACTIVE, 'p-1');
    } catch { /* ignore */ }
  }
  return list;
}

export function getActiveProfileId(): string {
  const list = getProfiles();
  try {
    const id = localStorage.getItem(ACTIVE);
    if (id && list.some((p) => p.id === id)) return id;
  } catch { /* ignore */ }
  return list[0].id;
}

function captureLive(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of PROFILE_KEYS) {
    const v = localStorage.getItem(key);
    if (v != null) out[key] = v;
  }
  return out;
}

/** Saves the current learner, loads another, and reloads the app. */
export function switchProfile(id: string) {
  const current = getActiveProfileId();
  if (id === current) { sessionStorage.setItem(PICKED_THIS_SESSION, '1'); return; }
  localStorage.setItem(SNAPSHOT(current), JSON.stringify(captureLive()));
  for (const key of PROFILE_KEYS) localStorage.removeItem(key);
  const next = read<Record<string, string>>(SNAPSHOT(id), {});
  for (const [k, v] of Object.entries(next)) localStorage.setItem(k, v);
  const profile = getProfiles().find((p) => p.id === id);
  if (profile) localStorage.setItem('tb-username', profile.name);
  localStorage.setItem(ACTIVE, id);
  sessionStorage.setItem(PICKED_THIS_SESSION, '1');
  sessionStorage.removeItem('tb-impact-active');
  window.location.reload();
}

export function addProfile(name: string): LearnerProfile {
  const clean = name.trim().replace(/\s+/g, ' ').slice(0, 24) || 'Learner';
  const list = getProfiles();
  const profile = { id: `p-${Date.now().toString(36)}`, name: clean, createdAt: Date.now() };
  localStorage.setItem(LIST, JSON.stringify([...list, profile]));
  return profile;
}

export function renameProfile(id: string, name: string) {
  const clean = name.trim().replace(/\s+/g, ' ').slice(0, 24);
  if (!clean) return;
  localStorage.setItem(LIST, JSON.stringify(getProfiles().map((p) => (p.id === id ? { ...p, name: clean } : p))));
  if (id === getActiveProfileId()) localStorage.setItem('tb-username', clean);
}

export function removeProfile(id: string) {
  if (id === getActiveProfileId()) return;
  localStorage.setItem(LIST, JSON.stringify(getProfiles().filter((p) => p.id !== id)));
  localStorage.removeItem(SNAPSHOT(id));
}

/** Progress keys for any learner (live keys for the active one). */
export function readProfileData(id: string): Record<string, string> {
  return id === getActiveProfileId() ? captureLive() : read<Record<string, string>>(SNAPSHOT(id), {});
}

/** Records today as an active learning day (used for participation reports). */
export function recordActiveDay() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const days = read<string[]>('tb-active-days', []);
    if (days[days.length - 1] !== today) localStorage.setItem('tb-active-days', JSON.stringify([...days, today].slice(-120)));
  } catch { /* ignore */ }
}
