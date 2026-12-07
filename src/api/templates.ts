import type { APIRequestContext } from '@playwright/test';
import type { TemplateModel, TemplatesSearchResponse } from '../types/templates.types';
import { getApiBaseUrl } from './client';

// Laravel endpoints
const TEMPLATE_BASE = '/cabinet/v1/token/template';

export async function createTemplate(
  req: APIRequestContext,
  token: string,
  name: string,
  pattern: string
): Promise<{ id?: string }> {
  const res = await req.post(`${getApiBaseUrl()}${TEMPLATE_BASE}`, {
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    data: { name, pattern },
    timeout: 15_000,
  });
  const text = await res.text();
  if (!res.ok()) throw new Error(`createTemplate failed: ${res.status()} ${text}`);
  try {
    const json = JSON.parse(text) as { message?: string; data?: { id?: number | string } };
    return { id: json?.data?.id != null ? String(json.data.id) : undefined };
  } catch {
    return { id: undefined };
  }
}

export async function createTemplatesBulk(
  req: APIRequestContext,
  token: string,
  text: string,
  count: number,
  prefix = 'AutoTemplate'
): Promise<{ id?: string; name: string }[]> {
  const now = Date.now();
  const out: { id?: string; name: string }[] = [];
  for (let i = 1; i <= count; i++) {
    const rnd = Math.random().toString(36).slice(2, 8);
    const name = `${prefix}_${now}_${i}_${rnd}`;
    const pattern = `${text} ${rnd}`;
    const { id } = await createTemplate(req, token, name, pattern);
    out.push({ id, name });
  }
  return out;
}

/**
 * Get template by ID.
 * GET /cabinet/v1/token/template/{id}
 */
export async function getTemplateById(
  req: APIRequestContext,
  token: string,
  id: string | number
): Promise<TemplateModel | null> {
  const res = await req.get(`${getApiBaseUrl()}${TEMPLATE_BASE}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  if (res.status() === 404) return null;
  const text = await res.text();
  if (!res.ok()) throw new Error(`getTemplateById failed: ${res.status()} ${text}`);
  try {
    const json = JSON.parse(text) as { data?: TemplateModel };
    return json.data ?? null;
  } catch {
    return null;
  }
}

/**
 * Find templates with filters.
 * GET /cabinet/v1/token/template?pagination[page]=0&pagination[rows]=20&...
 */
export async function findTemplates(
  req: APIRequestContext,
  token: string,
  params: {
    nameStartsWith?: string | null;
    patternStartsWith?: string | null;
    page?: number;
    rows?: number;
  } = {}
): Promise<{ models: TemplateModel[]; totalRecords: number }> {
  const { nameStartsWith = null, patternStartsWith = null, page = 0, rows = 50 } = params;

  // Build query string for GET request
  const queryParams = new URLSearchParams();
  queryParams.set('pagination[page]', String(page));
  queryParams.set('pagination[rows]', String(rows));
  queryParams.set('filters[name][operator]', 'and');
  queryParams.set('filters[name][constraints][0][matchMode]', 'startsWith');
  if (nameStartsWith) {
    queryParams.set('filters[name][constraints][0][value]', nameStartsWith);
  }
  queryParams.set('filters[pattern][operator]', 'and');
  queryParams.set('filters[pattern][constraints][0][matchMode]', 'startsWith');
  if (patternStartsWith) {
    queryParams.set('filters[pattern][constraints][0][value]', patternStartsWith);
  }
  queryParams.set('filters[primitiveFilters][name][matchMode]', 'startsWith');
  queryParams.set('filters[primitiveFilters][pattern][matchMode]', 'startsWith');
  if (nameStartsWith) {
    queryParams.set('filters[primitiveFilters][name][value]', nameStartsWith);
  }
  if (patternStartsWith) {
    queryParams.set('filters[primitiveFilters][pattern][value]', patternStartsWith);
  }

  const res = await req.get(`${getApiBaseUrl()}${TEMPLATE_BASE}?${queryParams.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  const text = await res.text();
  if (!res.ok()) throw new Error(`findTemplates failed: ${res.status()} ${text}`);

  const json = JSON.parse(text) as { models?: TemplateModel[]; totalRecords?: number };
  return { models: json.models ?? [], totalRecords: json.totalRecords ?? 0 };
}

export async function getIdsByExactNames(
  req: APIRequestContext,
  token: string,
  names: string[]
): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  for (const name of names) {
    const { models } = await findTemplates(req, token, { nameStartsWith: name, rows: 100 });
    const exact = models.find((m) => m.name === name);
    if (exact) map[name] = String(exact.id_pattern);
  }
  return map;
}

/**
 * Delete template by ID.
 * DELETE /cabinet/v1/token/template/{id}
 */
export async function deleteTemplatesById(
  req: APIRequestContext,
  token: string,
  ids: string[]
): Promise<void> {
  for (const id of ids) {
    const res = await req.delete(`${getApiBaseUrl()}${TEMPLATE_BASE}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15_000,
    });
    if (!res.ok()) throw new Error(`delete ${id} failed: ${res.status()} ${await res.text()}`);
  }
}

export async function deleteTemplatesByName(
  req: APIRequestContext,
  token: string,
  names: string[]
): Promise<void> {
  const map = await getIdsByExactNames(req, token, names);
  await deleteTemplatesById(req, token, Object.values(map));
}

export async function deleteAllTemplates(req: APIRequestContext, token: string): Promise<void> {
  if (!token) throw new Error('Bearer token required');

  while (true) {
    const { models } = await findTemplates(req, token, { page: 0, rows: 100 });
    if (!models.length) break;
    const ids = models.map((m) => String(m.id_pattern));
    await deleteTemplatesById(req, token, ids);
  }
}
