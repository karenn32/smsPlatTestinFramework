import type { APIRequestContext } from '@playwright/test';
import { buildScheduledSmsPayload, sendSms } from '../../src/api/compose';
import { deleteAllWaitingSms } from '../../src/api/waiting-sms';

export type SeededWaitingSms = {
  deliveryName: string;
  sender: string;
  phone: string;
  text: string;
  dateStartDDMMYYYY: string;
  timeStart: string;
};

/**
 * Seeding Waiting SMS via compose with WaitingTest sender (senderId: 652)
 * Creates SMS records that will be in "waiting" state
 */
export async function seedWaitingSmsRecords(
  api: APIRequestContext,
  token: string
): Promise<Record<string, SeededWaitingSms>> {
  await deleteAllWaitingSms(api, token);

  const seeded: Record<string, SeededWaitingSms> = {};
  const now = Date.now();

  // Seed for Campaign filter
  {
    const deliveryName = `AUTO_WAITING_CAMPAIGN_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 652, // WaitingTest sender
      phone: '380501111111',
      text: `Auto text campaign ${now}`,
      startInDays: 1,
      timeStart: '09:00' as any,
    });
    await sendSms(api, token, payload);
    seeded.campaign = {
      deliveryName,
      sender: 'Test',
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  // Seed for Sender filter
  {
    const deliveryName = `AUTO_WAITING_SENDER_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 652, // WaitingTest sender
      phone: '380502222222',
      text: `Auto text sender ${now}`,
      startInDays: 1,
      timeStart: '10:00' as any,
    });
    await sendSms(api, token, payload);
    seeded.sender = {
      deliveryName,
      sender: 'WaitingTest',
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  // Seed for Phone filter
  {
    const deliveryName = `AUTO_WAITING_PHONE_${now}`;
    const uniquePhone = `38050333${Math.floor(Math.random() * 10000)}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 652, // WaitingTest sender
      phone: uniquePhone,
      text: `Auto text phone ${now}`,
      startInDays: 1,
      timeStart: '11:00' as any,
    });
    await sendSms(api, token, payload);
    seeded.phone = {
      deliveryName,
      sender: 'WaitingTest',
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  // Seed for Text SMS filter
  {
    const deliveryName = `AUTO_WAITING_TEXT_${now}`;
    const uniqueChunk = `UNIQUE_TEXT_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 652, // WaitingTest sender
      phone: '380504444444',
      text: `Hello ${uniqueChunk} world`,
      startInDays: 1,
      timeStart: '12:00' as any,
    });
    await sendSms(api, token, payload);
    seeded.smsText = {
      deliveryName,
      sender: 'WaitingTest',
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  // Additional records for pagination test
  for (let i = 0; i < 15; i++) {
    const deliveryName = `AUTO_WAITING_PAGINATION_${now}_${i}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 652, // WaitingTest sender
      phone: `38050555${String(i).padStart(4, '0')}`,
      text: `Pagination test ${i}`,
      startInDays: 1,
      timeStart: '13:00' as any,
    });
    await sendSms(api, token, payload);
  }

  return seeded;
}
