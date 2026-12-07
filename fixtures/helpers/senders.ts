import { request } from '@playwright/test';
import { getBearerToken } from '../../src/api/client';
import { getApiBaseUrl } from '../../src/api/client';
import { deleteSenderById, getSenderIdsByOriginators } from '../../src/api/senders';
import { env } from '../utils/env';

/**
 * Operator-friendly numeric sender: up to 15 digits (we generate exactly 15).
 */
export function makeNumericSender15(prefix13?: string, suffix2?: string): string {
  const base = (prefix13 ?? String(Date.now())).replace(/\D/g, '').slice(-13).padStart(13, '0');
  const tail = (suffix2 ?? String(Math.floor(Math.random() * 100)))
    .replace(/\D/g, '')
    .slice(-2)
    .padStart(2, '0');
  return `${base}${tail}`;
}

export async function cleanupSendersByOriginators(originators: string[]): Promise<void> {
  const uniqueOriginators = Array.from(
    new Set(originators.map((x) => String(x).trim()).filter(Boolean))
  );
  if (!uniqueOriginators.length) return;

  const token = await getBearerToken(env('CABINET_APP_LOGIN'), env('CABINET_APP_PASSWORD'));
  const ctx = await request.newContext({
    baseURL: getApiBaseUrl(),
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  try {
    const map = await getSenderIdsByOriginators(ctx, token, uniqueOriginators);
    const ids = Object.values(map);

    for (const id of ids) {
      await deleteSenderById(ctx, token, id).catch((err) => {
        // eslint-disable-next-line no-console
        console.warn('senders cleanup failed for id', id, (err as Error).message);
      });
    }
  } finally {
    await ctx.dispose();
  }
}
