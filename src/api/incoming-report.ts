import { APIRequestContext } from '@playwright/test';
import type { IncomingReportListResponse } from '../types/incoming-report.types';

export async function getIncomingReportList(
  apiContext: APIRequestContext,
  params?: {
    page?: number;
    rows?: number;
    createdAt?: string;
  }
): Promise<IncomingReportListResponse> {
  const searchParams = new URLSearchParams();

  if (params?.page !== undefined) {
    searchParams.append('pagination[page]', String(params.page));
  }
  if (params?.rows !== undefined) {
    searchParams.append('pagination[rows]', String(params.rows));
  }

  if (params?.createdAt) {
    searchParams.append('filters[created_at][operator]', 'and');
    searchParams.append('filters[created_at][constraints][0][matchMode]', 'dateIs');
    searchParams.append('filters[created_at][constraints][0][value]', params.createdAt);
    searchParams.append('filters[primitiveFilters][created_at][matchMode]', 'dateIs');
    searchParams.append('filters[primitiveFilters][created_at][value]', params.createdAt);
  }

  const queryString = searchParams.toString();
  const url = queryString
    ? `/cabinet/v1/token/incoming-report?${queryString}`
    : '/cabinet/v1/token/incoming-report';

  const response = await apiContext.get(url);

  if (!response.ok()) {
    throw new Error(
      `Failed to get incoming reports: ${response.status()} ${response.statusText()}`
    );
  }

  return response.json();
}
