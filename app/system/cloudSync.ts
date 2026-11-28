// Cloud sync for ThinkBox progress.
// The learner is identified on the server from the httpOnly `thinkbox_token` cookie,
// so the browser never sends (or can spoof) a user id.

export interface CloudProgress {
  xp?: number;
  streak?: number;
  achievements?: Record<string, number>;
  history?: Array<{ title: string; category: string; readAt: number }>;
  backpack?: Array<{ title: string; category: string; dateAdded: number }>;
  quizzesCompleted?: number;
  perfectQuizzes?: number;
  topicMastery?: Record<string, import('./types').TopicMastery>;
}

export async function fetchCloudProgress(): Promise<CloudProgress> {
  const res = await fetch('/api/user/progress', { method: 'GET', credentials: 'same-origin' });
  if (!res.ok) throw new Error(`Failed to fetch progress (${res.status})`);
  return (await res.json()) as CloudProgress;
}

export async function saveCloudProgress(progress: CloudProgress) {
  const res = await fetch('/api/user/progress', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(progress),
  });
  if (!res.ok) throw new Error(`Failed to save progress (${res.status})`);
  return await res.json();
}
