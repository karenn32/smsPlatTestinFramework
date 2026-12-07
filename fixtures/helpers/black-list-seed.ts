import { request, type APIRequestContext } from '@playwright/test';
import {
  addBlackListPhones,
  deleteAllBlackList,
  type BlackListPhoneToAdd,
} from '../../src/api/black-list';
import { getApiBaseUrl } from '../../src/api/client';

export function makeUaPhone(runId: string, index: number): string {
  // Generates numbers like 38096xxxxxxxx, keeping it numeric.
  const suffix = `${runId}${index}`.replace(/\D/g, '').slice(-7).padStart(7, '0');
  return `38096${suffix}`;
}

export function buildBlackListPhones(params: {
  count: number;
  runId?: string;
  commentPrefix?: string;
}): BlackListPhoneToAdd[] {
  const { count, runId = String(Date.now()), commentPrefix = 'how to test' } = params;

  return Array.from({ length: count }, (_, i) => ({
    phone: makeUaPhone(runId, i + 1),
    comment: `${commentPrefix} ${String(i + 1).padStart(2, '0')}`,
  }));
}

export async function seedBlackListPhones(params: {
  api: APIRequestContext;
  token: string;
  phones: BlackListPhoneToAdd[];
  cleanupBefore?: boolean;
}): Promise<void> {
  const { api, token, phones, cleanupBefore = true } = params;
  if (cleanupBefore) {
    await deleteAllBlackList(api, token);
  }

  // Important: the shared `cabinetRequest` fixture sets Content-Type: application/json.
  // Multipart uploads must NOT inherit that header, otherwise backend tries to parse JSON.
  const multipartCtx = await request.newContext({
    baseURL: getApiBaseUrl(),
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  try {
    const res = await addBlackListPhones(multipartCtx, token, phones);
    if (!res.ok) {
      throw new Error(`seedBlackListPhones failed: ${res.status} ${res.bodyText}`);
    }
  } finally {
    await multipartCtx.dispose();
  }
}
