import { APIRequestContext } from '@playwright/test';
import type {
  IncomingListResponse,
  AddToAddressBookPayload,
  AddToAddressBookResponse,
  DeleteSelectedIncomingResponse,
} from '../types/incoming.types';

/**
 * Get all incoming records with filters
 * GET /cabinet/v1/incoming
 */
export async function getIncomingList(
  apiContext: APIRequestContext,
  params?: {
    page?: number;
    rows?: number;
    filters?: Record<string, any>;
  }
): Promise<IncomingListResponse> {
  const searchParams = new URLSearchParams();

  if (params?.page !== undefined) {
    searchParams.append('pagination[page]', String(params.page));
  }
  if (params?.rows !== undefined) {
    searchParams.append('pagination[rows]', String(params.rows));
  }

  // Add filter values if provided
  if (params?.filters) {
    Object.entries(params.filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(`filters[primitiveFilters][${key}][matchMode]`, 'contains');
      }
    });
  }

  const queryString = searchParams.toString();
  const url = queryString
    ? `/cabinet/v1/token/incoming?${queryString}`
    : '/cabinet/v1/token/incoming';

  const response = await apiContext.get(url);

  if (!response.ok()) {
    throw new Error(`Failed to get incoming list: ${response.status()} ${response.statusText()}`);
  }

  return response.json();
}

/**
 * Delete selected incoming records
 * DELETE /cabinet/v1/incoming/selected
 */
export async function deleteSelectedIncoming(
  apiContext: APIRequestContext,
  ids: number[]
): Promise<DeleteSelectedIncomingResponse> {
  const response = await apiContext.delete('/cabinet/v1/token/incoming/selected', {
    data: { ids },
  });

  if (!response.ok()) {
    throw new Error(
      `Failed to delete selected incoming records: ${response.status()} ${response.statusText()}`
    );
  }

  return response.json();
}

/**
 * Add incoming records to address book
 * POST /cabinet/v1/incoming/address-book
 */
export async function addIncomingToAddressBook(
  apiContext: APIRequestContext,
  payload: AddToAddressBookPayload
): Promise<AddToAddressBookResponse> {
  const response = await apiContext.post('/cabinet/v1/token/incoming/address-book', {
    data: payload,
  });

  if (!response.ok()) {
    throw new Error(`Failed to add to address book: ${response.status()} ${response.statusText()}`);
  }

  return response.json();
}

/**
 * Delete all incoming records (for cleanup)
 */
export async function deleteAllIncoming(apiContext: APIRequestContext): Promise<void> {
  // First get all incoming records to get their IDs
  const list = await getIncomingList(apiContext, { page: 0, rows: 1000 });

  if (list.models.length === 0) {
    return;
  }

  const allIds = list.models.map((record) => record.id);

  // Delete all in one batch
  await deleteSelectedIncoming(apiContext, allIds);
}

/**
 * Export incoming records
 * GET /cabinet/v1/incoming/export
 */
export async function exportIncoming(apiContext: APIRequestContext, ids?: number[]): Promise<Blob> {
  const searchParams = new URLSearchParams();

  if (ids && ids.length > 0) {
    ids.forEach((id) => searchParams.append('ids[]', String(id)));
  }

  const queryString = searchParams.toString();
  const url = queryString
    ? `/cabinet/v1/token/incoming/export?${queryString}`
    : '/cabinet/v1/token/incoming/export';

  const response = await apiContext.get(url);

  if (!response.ok()) {
    throw new Error(
      `Failed to export incoming records: ${response.status()} ${response.statusText()}`
    );
  }

  return response.body() as unknown as Blob;
}
