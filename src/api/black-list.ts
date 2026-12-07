// src/api/black-list.ts
import type { APIRequestContext } from '@playwright/test';
import type { AddBlackListPhonesResult, DeleteAllBlackListResult } from '../types/black-list.types';
import { getApiBaseUrl } from './client';

// Laravel endpoints
const BLACKLIST_BASE = '/cabinet/v1/token/blacklist';

export type BlackListPhoneToAdd = {
  phone: string;
  comment?: string;
};

let addPhonesIdCounter = Math.floor(Math.random() * 1_000_000);

function makeUniquePairId(): string {
  addPhonesIdCounter = (addPhonesIdCounter + 1) % 1_000_000;
  return `${Date.now()}${String(addPhonesIdCounter).padStart(6, '0')}`;
}

function buildAddPhonesMultipartPayload(phones: BlackListPhoneToAdd[]): Record<string, string> {
  const out: Record<string, string> = {};

  for (let i = 0; i < phones.length; i++) {
    const { phone, comment } = phones[i];
    const key = makeUniquePairId();

    out[`phones[${key}][phone]`] = String(phone);
    out[`phones[${key}][comment]`] = comment === undefined ? '' : String(comment);
  }

  return out;
}

/**
 * Add phones to blacklist.
 * POST /cabinet/v1/token/blacklist
 */
export async function addBlackListPhones(
  req: APIRequestContext,
  token: string,
  phones: BlackListPhoneToAdd[]
): Promise<AddBlackListPhonesResult> {
  if (!token) throw new Error('Bearer token required');
  if (!phones.length) return { ok: true, status: 204, bodyText: 'No phones provided' };

  const res = await req.post(`${getApiBaseUrl()}${BLACKLIST_BASE}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    multipart: buildAddPhonesMultipartPayload(phones),
    timeout: 15_000,
  });

  const bodyText = await res.text();
  const status = res.status();

  if (res.ok()) {
    return { ok: true, status, bodyText };
  }

  return { ok: false, status, bodyText };
}

/**
 * Delete single blacklist entry by ID.
 * DELETE /cabinet/v1/token/blacklist/{id}
 */
export async function deleteBlackListById(
  req: APIRequestContext,
  token: string,
  id: string | number
): Promise<void> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.delete(`${getApiBaseUrl()}${BLACKLIST_BASE}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });

  if (res.status() === 404) return;
  if (!res.ok()) {
    throw new Error(`deleteBlackListById failed: ${res.status()} ${await res.text()}`);
  }
}

/**
 * Delete selected blacklist entries by IDs.
 * DELETE /cabinet/v1/token/blacklist/selected?ids[]=...&ids[]=...
 */
export async function deleteBlackListByIds(
  req: APIRequestContext,
  token: string,
  ids: (string | number)[]
): Promise<void> {
  if (!token) throw new Error('Bearer token required');
  if (!ids.length) return;

  const queryParams = new URLSearchParams();
  for (const id of ids) {
    queryParams.append('ids[]', String(id));
  }

  const res = await req.delete(
    `${getApiBaseUrl()}${BLACKLIST_BASE}/selected?${queryParams.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15_000,
    }
  );

  if (!res.ok()) {
    throw new Error(`deleteBlackListByIds failed: ${res.status()} ${await res.text()}`);
  }
}

/**
 * Get blacklist entries.
 * GET /cabinet/v1/token/blacklist?pagination[page]=0&pagination[rows]=50&...
 */
export async function getBlackList(
  req: APIRequestContext,
  token: string,
  params: { page?: number; rows?: number } = {}
): Promise<{ models: any[]; totalRecords: number }> {
  if (!token) throw new Error('Bearer token required');

  const { page = 0, rows = 50 } = params;

  const queryParams = new URLSearchParams();
  queryParams.set('pagination[page]', String(page));
  queryParams.set('pagination[rows]', String(rows));

  const res = await req.get(`${getApiBaseUrl()}${BLACKLIST_BASE}?${queryParams.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });

  const text = await res.text();
  if (!res.ok()) throw new Error(`getBlackList failed: ${res.status()} ${text}`);

  const json = JSON.parse(text) as { models?: any[]; totalRecords?: number };
  return { models: json.models ?? [], totalRecords: json.totalRecords ?? 0 };
}

/**
 * Delete all blacklist entries.
 * DELETE /cabinet/v1/token/blacklist/all
 */
export async function deleteAllBlackList(
  req: APIRequestContext,
  token: string
): Promise<DeleteAllBlackListResult> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.delete(`${getApiBaseUrl()}${BLACKLIST_BASE}/all`, {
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
