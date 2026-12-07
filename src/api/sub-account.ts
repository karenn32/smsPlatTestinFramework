import { expect, type APIRequestContext } from '@playwright/test';
import { getApiBaseUrl } from './client';
import type { CreateSubAccountPayload, CreateSubAccountResponse } from '../types/sub-account.types';

const BASE = '/cabinet/v1/token/sub-account';

export async function createSubAccount(
  req: APIRequestContext,
  token: string,
  payload: CreateSubAccountPayload
): Promise<CreateSubAccountResponse> {
  const res = await req.post(`${getApiBaseUrl()}${BASE}`, {
    headers: { Authorization: `Bearer ${token}` },
    data: payload,
    timeout: 15_000,
  });
  expect(res.ok(), `createSubAccount failed: ${res.status()}`).toBeTruthy();
  return res.json();
}

export async function deleteSubAccount(
  req: APIRequestContext,
  token: string,
  id: number
): Promise<void> {
  const res = await req.delete(`${getApiBaseUrl()}${BASE}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  expect(res.ok(), `deleteSubAccount failed: ${res.status()}`).toBeTruthy();
}
