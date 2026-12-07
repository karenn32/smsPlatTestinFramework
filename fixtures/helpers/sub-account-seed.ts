import type { APIRequestContext } from '@playwright/test';
import { createSubAccount } from '../../src/api/sub-account';
import type { CreateSubAccountPayload, SubAccountData } from '../../src/types/sub-account.types';

function randomAlphaNum(length: number): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function uniqueLogin(): string {
  return `at${Date.now()}${randomAlphaNum(4)}`;
}

export function buildSubAccountPayload(
  overrides?: Partial<CreateSubAccountPayload>
): CreateSubAccountPayload {
  return {
    login: uniqueLogin(),
    pass: 'Autotest1!',
    name: `Autotest User ${randomAlphaNum(4)}`,
    phone: `380${Math.floor(100_000_000 + Math.random() * 899_999_999)}`,
    e_mail: `at_${randomAlphaNum(6)}@example.com`,
    company_name: '',
    ...overrides,
  };
}

export async function seedSubAccountData(
  req: APIRequestContext,
  token: string,
  count: number
): Promise<SubAccountData[]> {
  const results = await Promise.all(
    Array.from({ length: count }, () => createSubAccount(req, token, buildSubAccountPayload()))
  );
  return results.map((r) => r.data);
}
