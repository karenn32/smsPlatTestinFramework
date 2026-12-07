import { APIRequestContext } from '@playwright/test';

export interface WaitingSms {
  id: number;
  name_delivery: string;
  sender: string;
  phone: number;
  time_put_turn: string;
  text_sms: string;
}

export interface WaitingSmsListResponse {
  models: WaitingSms[];
  totalRecords: number;
}

/**
 * Get all waiting SMS messages with filters
 * GET /cabinet/v1/waiting-sms
 */
export async function getWaitingSmsList(
  apiContext: APIRequestContext,
  params?: {
    page?: number;
    rows?: number;
    filters?: Record<string, any>;
  }
): Promise<WaitingSmsListResponse> {
  const searchParams = new URLSearchParams();

  if (params?.page !== undefined) {
    searchParams.append('pagination[page]', String(params.page));
  }
  if (params?.rows !== undefined) {
    searchParams.append('pagination[rows]', String(params.rows));
  }

  // Add default match modes for filters
  if (params?.filters) {
    Object.entries(params.filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(`filters[primitiveFilters][${key}][matchMode]`, 'contains');
      }
    });
  }

  const queryString = searchParams.toString();
  const url = queryString
    ? `/cabinet/v1/token/waiting-sms?${queryString}`
    : '/cabinet/v1/token/waiting-sms';

  const response = await apiContext.get(url);

  if (!response.ok()) {
    throw new Error(
      `Failed to get waiting SMS list: ${response.status()} ${response.statusText()}`
    );
  }

  return response.json();
}

/**
 * Resend all waiting SMS
 * GET /cabinet/v1/waiting-sms/resend-all
 */
export async function resendAllWaitingSms(apiContext: APIRequestContext): Promise<any> {
  const response = await apiContext.get('/cabinet/v1/token/waiting-sms/resend-all');

  if (!response.ok()) {
    throw new Error(
      `Failed to resend all waiting SMS: ${response.status()} ${response.statusText()}`
    );
  }

  return response.json();
}

/**
 * Delete selected waiting SMS
 * DELETE /cabinet/v1/waiting-sms/selected
 */
export async function deleteSelectedWaitingSms(
  apiContext: APIRequestContext,
  ids: number[]
): Promise<any> {
  const response = await apiContext.delete('/cabinet/v1/token/waiting-sms/selected', {
    data: { ids },
  });

  if (!response.ok()) {
    throw new Error(
      `Failed to delete selected waiting SMS: ${response.status()} ${response.statusText()}`
    );
  }

  return response.json();
}

/**
 * Delete all waiting SMS
 * DELETE /cabinet/v1/waiting-sms (or similar endpoint for cleanup)
 */
export async function deleteAllWaitingSms(
  apiContext: APIRequestContext,
  token: string
): Promise<void> {
  // First get all waiting SMS to get their IDs
  const list = await getWaitingSmsList(apiContext, { page: 0, rows: 1000 });

  if (list.models.length === 0) {
    return;
  }

  const allIds = list.models.map((sms) => sms.id);

  // Delete all in one batch
  await deleteSelectedWaitingSms(apiContext, allIds);
}
