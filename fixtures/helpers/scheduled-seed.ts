import type { APIRequestContext } from '@playwright/test';
import { buildScheduledSmsPayload, sendSms } from '../../src/api/compose';
import { deleteAllScheduled } from '../../src/api/scheduled';
import type { SeededSms } from './scheduled';

export async function seedScheduledRecords(
  api: APIRequestContext,
  token: string
): Promise<Record<string, SeededSms>> {
  await deleteAllScheduled(api, token);

  const seeded: Record<string, SeededSms> = {};
  const now = Date.now();

  {
    const deliveryName = `AUTO_SCHEDULED_SENDER_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 96,
      phone: '380963931256',
      text: `AUTO_TEXT_SENDER_${now}`,
      startInDays: 30,
      timeStart: '12:23' as any,
    });
    await sendSms(api, token, payload);
    seeded.sender = {
      deliveryName,
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  {
    const deliveryName = `AUTO_SCHEDULED_CAMPAIGN_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 96,
      phone: '380963931257',
      text: `AUTO_TEXT_CAMPAIGN_${now}`,
      startInDays: 30,
      timeStart: '09:11' as any,
    });
    await sendSms(api, token, payload);
    seeded.campaign = {
      deliveryName,
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  {
    const deliveryName = `AUTO_SCHEDULED_PHONE_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 96,
      phone: '380963931258',
      text: `AUTO_TEXT_PHONE_${now}`,
      startInDays: 30,
      timeStart: '10:10' as any,
    });
    await sendSms(api, token, payload);
    seeded.phone = {
      deliveryName,
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  {
    const deliveryName = `AUTO_SCHEDULED_SMSTEXT_${now}`;
    const uniqueChunk = `UNIQUE_CHUNK_${now}`;
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 96,
      phone: '380963931259',
      text: `Hello ${uniqueChunk} world`,
      startInDays: 30,
      timeStart: '11:11' as any,
    });
    await sendSms(api, token, payload);
    seeded.smsText = {
      deliveryName,
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  {
    const deliveryName = `AUTO_SCHEDULED_COUNT_${now}`;
    const longText = `LONG_${now}_` + 'x'.repeat(500);
    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId: 96,
      phone: '380963931260',
      text: longText,
      startInDays: 30,
      timeStart: '12:12' as any,
    });
    await sendSms(api, token, payload);
    seeded.count = {
      deliveryName,
      phone: payload.phone,
      text: payload.text,
      dateStartDDMMYYYY: payload.dateStart,
      timeStart: payload.timeStart,
    };
  }

  return seeded;
}
