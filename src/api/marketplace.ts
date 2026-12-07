import { expect, type APIRequestContext } from '@playwright/test';
import { getApiBaseUrl } from './client';
import type {
  CreateInstalledPayload,
  CreateInstalledResponse,
  InstalledListResponse,
  ApplicationListResponse,
} from '../types/marketplace.types';

const INSTALLED_BASE = '/cabinet/v1/token/installed';
const APPLICATION_BASE = '/cabinet/v1/token/application';

export async function getInstalledList(
  req: APIRequestContext,
  token: string
): Promise<InstalledListResponse> {
  const res = await req.get(`${getApiBaseUrl()}${INSTALLED_BASE}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  expect(res.ok(), `getInstalledList failed: ${res.status()}`).toBeTruthy();
  return res.json();
}

export async function getApplicationList(
  req: APIRequestContext,
  token: string
): Promise<ApplicationListResponse> {
  const res = await req.get(`${getApiBaseUrl()}${APPLICATION_BASE}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  expect(res.ok(), `getApplicationList failed: ${res.status()}`).toBeTruthy();
  return res.json();
}

export async function createInstalled(
  req: APIRequestContext,
  token: string,
  payload: CreateInstalledPayload
): Promise<CreateInstalledResponse> {
  const res = await req.post(`${getApiBaseUrl()}${APPLICATION_BASE}`, {
    headers: { Authorization: `Bearer ${token}` },
    data: payload,
    timeout: 15_000,
  });
  expect(res.ok(), `createInstalled failed: ${res.status()}`).toBeTruthy();
  return res.json();
}

export async function deleteInstalled(
  req: APIRequestContext,
  token: string,
  id_mp: number
): Promise<void> {
  const res = await req.delete(`${getApiBaseUrl()}${INSTALLED_BASE}/${id_mp}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  expect(res.ok(), `deleteInstalled failed: ${res.status()}`).toBeTruthy();
}
