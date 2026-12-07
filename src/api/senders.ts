import type { APIRequestContext } from '@playwright/test';
import { getApiBaseUrl } from './client';

// Laravel endpoints
const SENDER_BASE = '/cabinet/v1/token/sender';

type SenderModel = {
  id_originator: number | string;
  originator: string;
  state?: string;
};

type SendersResponse = {
  models?: SenderModel[];
  totalRecords?: number;
};

function tryExtractId(json: any): string | undefined {
  const candidates = [
    json?.data?.id,
    json?.data?.sender_id,
    json?.data?.id_sender,
    json?.data?.senderId,
    json?.data?.idSender,
    json?.data?.model?.id,
    json?.data?.model?.sender_id,
    json?.id,
    json?.sender_id,
  ];

  for (const value of candidates) {
    if (value === undefined || value === null) continue;
    const s = String(value).trim();
    if (s) return s;
  }

  return undefined;
}

/**
 * Create sender.
 * POST /cabinet/v1/token/sender
 * Payload: { originator: string }
 */
export async function createSenderFast(
  req: APIRequestContext,
  token: string,
  originator: string
): Promise<{ id?: string }> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.post(`${getApiBaseUrl()}${SENDER_BASE}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    data: { originator },
    timeout: 15_000,
  });

  const text = await res.text();
  if (!res.ok()) {
    throw new Error(`createSenderFast failed: ${res.status()} ${text}`);
  }

  try {
    const json = JSON.parse(text) as any;
    return { id: tryExtractId(json) };
  } catch {
    return { id: undefined };
  }
}

/**
 * Delete sender by ID.
 * DELETE /cabinet/v1/token/sender/{id}
 */
export async function deleteSenderById(
  req: APIRequestContext,
  token: string,
  id: string | number
): Promise<void> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.delete(`${getApiBaseUrl()}${SENDER_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    timeout: 15_000,
  });

  // if already deleted we don't want cleanup to be noisy
  if (res.status() === 404) return;
  if (!res.ok()) {
    throw new Error(`deleteSenderById failed: ${res.status()} ${await res.text()}`);
  }
}

/**
 * Get senders page.
 * GET /cabinet/v1/token/sender?pagination[page]=0&pagination[rows]=50
 */
export async function getSendersPage(
  req: APIRequestContext,
  token: string,
  params: { page?: number; rows?: number } = {}
): Promise<{ models: SenderModel[]; totalRecords: number }> {
  if (!token) throw new Error('Bearer token required');

  const { page = 0, rows = 50 } = params;

  const queryParams = new URLSearchParams();
  queryParams.set('pagination[page]', String(page));
  queryParams.set('pagination[rows]', String(rows));

  const res = await req.get(`${getApiBaseUrl()}${SENDER_BASE}?${queryParams.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });

  const text = await res.text();
  if (!res.ok()) throw new Error(`getSendersPage failed: ${res.status()} ${text}`);

  const json = JSON.parse(text) as SendersResponse;
  return { models: json.models ?? [], totalRecords: json.totalRecords ?? 0 };
}

export async function getSenderIdsByOriginators(
  req: APIRequestContext,
  token: string,
  originators: string[]
): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const wanted = new Set(originators.map((o) => String(o).trim()).filter(Boolean));
  if (!wanted.size) return out;

  const PAGE_SIZE = 100;
  let page = 0;
  let safetySamePage = 0;
  let lastSignature = '';

  while (page < 50 && wanted.size) {
    const { models, totalRecords } = await getSendersPage(req, token, { page, rows: PAGE_SIZE });
    if (!models.length) break;

    const signature = models.map((m) => String(m.id_originator)).join(',');
    if (signature === lastSignature) {
      safetySamePage++;
      if (safetySamePage >= 2) break;
    } else {
      safetySamePage = 0;
      lastSignature = signature;
    }

    for (const m of models) {
      const name = String(m.originator ?? '').trim();
      if (!wanted.has(name)) continue;
      out[name] = String(m.id_originator);
      wanted.delete(name);
      if (!wanted.size) break;
    }

    if (models.length < PAGE_SIZE) break;
    if (Object.keys(out).length >= totalRecords && totalRecords > 0) break;
    page++;
  }

  return out;
}
