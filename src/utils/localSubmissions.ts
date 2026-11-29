import { SubmissionRecord } from '../types';

const LOCAL_SUBMISSIONS_KEY = 'maupintar_local_submissions_v1';
const MAX_LOCAL_RECORDS = 100;

export function getLocalSubmissions(): SubmissionRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function upsertLocalSubmission(record: SubmissionRecord): void {
  try {
    const list = getLocalSubmissions();
    const idx = list.findIndex(item => item.sessionId === record.sessionId);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...record };
    } else {
      list.unshift(record);
    }
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(list.slice(0, MAX_LOCAL_RECORDS)));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export function markLocalSubmissionsSynced(sessionIds: string[], statusLabel: string): void {
  try {
    const idSet = new Set(sessionIds);
    const list = getLocalSubmissions().map(item =>
      idSet.has(item.sessionId)
        ? { ...item, googleSheetsSynced: true, googleSheetsStatus: statusLabel }
        : item
    );
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}
