import { APIRequestContext } from '@playwright/test';
import type { BlockedListResponse, BlockedFilters } from '../types/blocked.types';

/**
 * Get all blocked records with filters
 * GET /cabinet/v1/blocked
 */
export async function getBlockedList(
  apiContext: APIRequestContext,
  params?: {
    page?: number;
    rows?: number;
    filters?: BlockedFilters;
  }
): Promise<BlockedListResponse> {
  const searchParams = new URLSearchParams();

  if (params?.page !== undefined) {
    searchParams.append('pagination[page]', String(params.page));
  }
  if (params?.rows !== undefined) {
    searchParams.append('pagination[rows]', String(params.rows));
  }

  // Add default filter structures
  searchParams.append('filters[id][operator]', 'and');
  searchParams.append('filters[id][constraints][0][matchMode]', 'contains');
  searchParams.append('filters[mcc][matchMode]', 'in');
  searchParams.append('filters[originator][operator]', 'or');
  searchParams.append('filters[originator][constraints][0][matchMode]', 'contains');
  searchParams.append('filters[phone][operator]', 'or');
  searchParams.append('filters[phone][constraints][0][matchMode]', 'contains');
  searchParams.append('filters[time_receiving][operator]', 'and');
  searchParams.append('filters[time_receiving][constraints][0][matchMode]', 'dateTimeAfter');
  searchParams.append('filters[text_sms][operator]', 'or');
  searchParams.append('filters[text_sms][constraints][0][matchMode]', 'contains');
  searchParams.append('filters[error][operator]', 'or');
  searchParams.append('filters[error][constraints][0][matchMode]', 'contains');
  searchParams.append('filters[error_description][operator]', 'or');
  searchParams.append('filters[error_description][constraints][0][matchMode]', 'contains');

  // Primitive filters
  searchParams.append('filters[primitiveFilters][id][matchMode]', 'in');
  searchParams.append('filters[primitiveFilters][mcc][matchMode]', 'mccMncMultiselect');
  searchParams.append('filters[primitiveFilters][originator][matchMode]', 'contains');
  searchParams.append('filters[primitiveFilters][phone][matchMode]', 'contains');
  searchParams.append('filters[primitiveFilters][time_receiving][matchMode]', 'dateTimeAfter');
  searchParams.append('filters[primitiveFilters][text_sms][matchMode]', 'contains');
  searchParams.append('filters[primitiveFilters][error][matchMode]', 'contains');
  searchParams.append('filters[primitiveFilters][error_description][matchMode]', 'contains');

  // Add filter values if provided
  if (params?.filters) {
    const { id, mcc, phone, originator, text_sms, time_receiving, error, error_description } =
      params.filters;
    if (id) {
      searchParams.append('filters[primitiveFilters][id][value]', id);
    }
    if (mcc && mcc.length > 0) {
      mcc.forEach((val) => searchParams.append('filters[primitiveFilters][mcc][value][]', val));
    }
    if (phone) {
      searchParams.append('filters[primitiveFilters][phone][value]', phone);
    }
    if (originator) {
      searchParams.append('filters[primitiveFilters][originator][value]', originator);
    }
    if (text_sms) {
      searchParams.append('filters[primitiveFilters][text_sms][value]', text_sms);
    }
    if (time_receiving) {
      searchParams.append('filters[primitiveFilters][time_receiving][value]', time_receiving);
    }
    if (error) {
      searchParams.append('filters[primitiveFilters][error][value]', error);
    }
    if (error_description) {
      searchParams.append('filters[primitiveFilters][error_description][value]', error_description);
    }
  }

  const queryString = searchParams.toString();
  const url = queryString
    ? `/cabinet/v1/token/blocked?${queryString}`
    : '/cabinet/v1/token/blocked';

  const response = await apiContext.get(url);

  if (!response.ok()) {
    throw new Error(`Failed to get blocked list: ${response.status()} ${response.statusText()}`);
  }

  return response.json();
}

/**
 * Export blocked records
 * GET /cabinet/v1/blocked/export
 */
export async function exportBlocked(apiContext: APIRequestContext): Promise<Blob> {
  const response = await apiContext.get('/cabinet/v1/token/blocked/export');

  if (!response.ok()) {
    throw new Error(
      `Failed to export blocked records: ${response.status()} ${response.statusText()}`
    );
  }

  return response.body() as unknown as Blob;
}
