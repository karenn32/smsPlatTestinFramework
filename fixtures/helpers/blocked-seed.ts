import type { APIRequestContext } from '@playwright/test';
import { buildScheduledSmsPayload, sendSms } from '../../src/api/compose';
import { getBlockedList } from '../../src/api/blocked';

export interface SeededBlocked {
  phone: string;
  sender: string;
  text: string;
  deliveryName: string;
}

function randomPolishPhone(): string {
  const digits = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join('');
  return `+48${digits}`;
}

/**
 * Seed blocked SMS by sending to Polish numbers (no price route → blocked).
 * Sends `count` SMS, then polls the blocked table until they appear.
 */
export async function seedBlocked(
  req: APIRequestContext,
  token: string,
  count = 5,
  pollTimeoutMs = 60_000
): Promise<SeededBlocked[]> {
  const seeded: SeededBlocked[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const rnd = Math.random().toString(36).slice(2, 8);
    const phone = randomPolishPhone();
    const deliveryName = `AUTO_BLOCKED_${now}_${i}_${rnd}`;
    const text = `BLOCKED_TEST ${rnd}`;

    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 96,
      phone,
      text,
      startInDays: 0,
      timeStart: '00:01',
      timeStop: '23:59',
    });

    try {
      await sendSms(req, token, payload);
    } catch {
      // SMS may be rejected immediately — that's fine, it still may appear in blocked
    }

    seeded.push({ phone, sender: 'Test sender', text, deliveryName });
  }

  // Poll blocked table until at least one seeded phone appears
  const startTime = Date.now();
  const firstPhone = seeded[0].phone.replace('+', '');

  while (Date.now() - startTime < pollTimeoutMs) {
    const result = await getBlockedList(req, {
      page: 1,
      rows: 10,
      filters: { phone: firstPhone },
    });

    if (result.models.length > 0) {
      return seeded;
    }

    await new Promise((r) => setTimeout(r, 3_000));
  }

  throw new Error(`Blocked records did not appear within ${pollTimeoutMs}ms`);
}
