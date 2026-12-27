import type { HistoryRecord } from '@/types';
import { USE_MOCK } from './api';
import { mockHistory } from './mockService';

/**
 * Demo mode returns clearly-labelled sample records.
 * Real API mode expects a `GET /api/v1/history` endpoint; until the backend
 * ships it, real mode surfaces an explicit error instead of fake data.
 */
export async function getHistory(): Promise<HistoryRecord[]> {
  if (USE_MOCK) {
    return mockHistory();
  }
  const base = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000').replace(/\/+$/, '');
  try {
    const res = await fetch(`${base}/api/v1/history`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as HistoryRecord[];
    if (!Array.isArray(data)) throw new Error('invalid response');
    return data;
  } catch {
    throw new Error(
      'Scan history is not available: the backend history endpoint (/api/v1/history) is not reachable yet.'
    );
  }
}
