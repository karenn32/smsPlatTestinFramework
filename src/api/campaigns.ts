import type { APIRequestContext } from '@playwright/test';
import type { CampaignsListResponse } from '../types/campaigns.types';
import { getApiBaseUrl } from './client';

const CAMPAIGNS_BASE = '/cabinet/v1/token/campaign';

type CampaignsFilters = {
  deliveryNamesIn?: string[];
  textContains?: string;
  originatorContains?: string;
  stepEquals?: string;
};

function appendOptionalValue(searchParams: URLSearchParams, key: string, value?: string): void {
  if (value === undefined || value === null || value === '') return;
  searchParams.set(key, value);
}

function appendArrayValues(searchParams: URLSearchParams, key: string, values?: string[]): void {
  if (!values?.length) return;
  values.forEach((value) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(`${key}[]`, value);
    }
  });
}

/**
 * Get all campaigns with filters.
 * GET /cabinet/v1/token/campaign?pagination[page]=0&pagination[rows]=20&filters[primitiveFilters][delivery_name][matchMode]=in&...
 */
export async function getCampaignsList(
  req: APIRequestContext,
  params: {
    page?: number;
    rows?: number;
    filters?: CampaignsFilters;
    token?: string;
  } = {}
): Promise<CampaignsListResponse> {
  const { page = 0, rows = 20, filters, token } = params;

  const searchParams = new URLSearchParams();
  searchParams.set('pagination[page]', String(page));
  searchParams.set('pagination[rows]', String(rows));

  searchParams.set('filters[primitiveFilters][delivery_name][matchMode]', 'in');
  searchParams.set('filters[primitiveFilters][text][matchMode]', 'contains');
  searchParams.set('filters[primitiveFilters][originator][matchMode]', 'contains');
  searchParams.set('filters[primitiveFilters][step][matchMode]', 'equals');

  appendArrayValues(
    searchParams,
    'filters[primitiveFilters][delivery_name][value]',
    filters?.deliveryNamesIn
  );
  appendOptionalValue(
    searchParams,
    'filters[primitiveFilters][text][value]',
    filters?.textContains
  );
  appendOptionalValue(
    searchParams,
    'filters[primitiveFilters][originator][value]',
    filters?.originatorContains
  );
  appendOptionalValue(searchParams, 'filters[primitiveFilters][step][value]', filters?.stepEquals);

  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await req.get(`${getApiBaseUrl()}${CAMPAIGNS_BASE}?${searchParams.toString()}`, {
    headers,
    timeout: 15_000,
  });

  const text = await res.text();
  if (!res.ok()) {
    throw new Error(`getCampaignsList failed: ${res.status()} ${text}`);
  }

  const json = JSON.parse(text) as Partial<CampaignsListResponse>;
  return {
    models: json.models ?? [],
    totalRecords: json.totalRecords ?? 0,
  };
}
