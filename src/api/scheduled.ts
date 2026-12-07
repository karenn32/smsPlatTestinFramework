// src/api/scheduled.ts
import type { APIRequestContext } from '@playwright/test';
import type { DeleteAllScheduledResult } from '../types/scheduled.types';
import { getApiBaseUrl } from './client';

// Laravel endpoints
const TURN_BASE = '/cabinet/v1/token/turn';

/**
 * Delete all scheduled entries.
 * DELETE /cabinet/v1/token/turn/all
 */
export async function deleteAllScheduled(
  req: APIRequestContext,
  token: string
): Promise<DeleteAllScheduledResult> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.delete(`${getApiBaseUrl()}${TURN_BASE}/all`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });

  const bodyText = await res.text();
  const status = res.status();

  if (res.ok() || status === 404) {
    return { ok: true, status, bodyText };
  }

  return { ok: false, status, bodyText };
}

/**
 * Delete selected scheduled entries by IDs.
 * DELETE /cabinet/v1/token/turn with { ids: [...] }
 */
export async function deleteScheduledByIds(
  req: APIRequestContext,
  token: string,
  ids: (string | number)[]
): Promise<void> {
  if (!token) throw new Error('Bearer token required');
  if (!ids.length) return;

  const res = await req.delete(`${getApiBaseUrl()}${TURN_BASE}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    data: { ids: ids.map(Number) },
    timeout: 15_000,
  });

  if (!res.ok()) {
    throw new Error(`deleteScheduledByIds failed: ${res.status()} ${await res.text()}`);
  }
}

/**
 * Get scheduled entries.
 * GET /cabinet/v1/token/turn?pagination[page]=0&pagination[rows]=50&...
 */
export async function getScheduled(
  req: APIRequestContext,
  token: string,
  params: { page?: number; rows?: number } = {}
): Promise<{ models: any[]; totalRecords: number }> {
  if (!token) throw new Error('Bearer token required');

  const { page = 0, rows = 50 } = params;

  const queryParams = new URLSearchParams();
  queryParams.set('pagination[page]', String(page));
  queryParams.set('pagination[rows]', String(rows));

  const res = await req.get(`${getApiBaseUrl()}${TURN_BASE}?${queryParams.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });

  const text = await res.text();
  if (!res.ok()) throw new Error(`getScheduled failed: ${res.status()} ${text}`);

  const json = JSON.parse(text) as { models?: any[]; totalRecords?: number };
  return { models: json.models ?? [], totalRecords: json.totalRecords ?? 0 };
}
