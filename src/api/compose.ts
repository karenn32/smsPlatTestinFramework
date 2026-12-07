import type { APIRequestContext } from '@playwright/test';
import type {
  ApiErrorResponse,
  DateDDMMYYYY,
  SendSmsPayload,
  SendSmsSuccessResponse,
  TimeHHMM,
} from '../types/compose.types';
import { addDays, formatDateDDMMYYYY } from '../utils/date';
import { getApiBaseUrl } from './client';

const SEND_SMS_PATH = '/cabinet/v1/token/send/sms';

export function buildScheduledSmsPayload(params: {
  deliveryName: string;
  senderId: number;
  phone: string;
  text: string;

  lifetimeHours?: number;
  lifetimeMinutes?: number;

  withDuplicates?: boolean;
  id_aggregating?: string | null;

  groups?: Record<string, unknown>;
  excludedGroups?: Record<string, unknown>;

  startInDays?: number; // default 30
  timeStart?: TimeHHMM; // default '12:23'
  timeStop?: TimeHHMM; // default = timeStart
}): SendSmsPayload {
  const now = new Date();
  const date = addDays(now, params.startInDays ?? 30);

  const timeStart = (params.timeStart ?? '12:23') as TimeHHMM;
  const timeStop = (params.timeStop ?? timeStart) as TimeHHMM;

  return {
    deliveryName: params.deliveryName,
    lifetimeHours: params.lifetimeHours ?? 24,
    lifetimeMinutes: params.lifetimeMinutes ?? 0,
    senderId: params.senderId,
    dateStart: formatDateDDMMYYYY(date) as DateDDMMYYYY,
    timeStart,
    timeStop,
    phone: params.phone,
    id_aggregating: params.id_aggregating ?? null,
    groups: params.groups ?? {},
    excludedGroups: params.excludedGroups ?? {},
    withDuplicates: params.withDuplicates ?? false,
    text: params.text,
  };
}

export async function sendSms(
  req: APIRequestContext,
  token: string,
  payload: SendSmsPayload
): Promise<SendSmsSuccessResponse> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.post(SEND_SMS_PATH, {
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    data: payload,
    timeout: 15_000,
  });

  const text = await res.text();

  if (!res.ok()) {
    let parsed: ApiErrorResponse | undefined;
    try {
      parsed = JSON.parse(text) as ApiErrorResponse;
    } catch {
      // ignore
    }

    const details = parsed?.message ? ` | ${parsed.message}` : '';
    throw new Error(
      `sendSms failed: ${res.status()} ${res.statusText()}${details} | body: ${text}`
    );
  }

  try {
    return JSON.parse(text) as SendSmsSuccessResponse;
  } catch {
    return {};
  }
}

/**
 * Bulk-отправка: делает count запросов подряд.
 * Возвращает массив фактических payload'ов (удобно для дальнейших проверок/логов).
 */
export async function sendSmsBulk(params: {
  req: APIRequestContext;
  token: string;

  count: number;

  senderId: number;
  phone: string;
  text: string;

  deliveryNamePrefix?: string; // default 'AutoCampaign'
  startInDays?: number; // default 30

  lifetimeHours?: number;
  lifetimeMinutes?: number;
  withDuplicates?: boolean;

  groups?: Record<string, unknown>;
  excludedGroups?: Record<string, unknown>;

  timeStart?: TimeHHMM;
  timeStop?: TimeHHMM;
}): Promise<{ payloads: SendSmsPayload[]; responses: SendSmsSuccessResponse[] }> {
  const { req, token, count, senderId, phone, text, deliveryNamePrefix = 'AutoCampaign' } = params;

  const now = Date.now();
  const payloads: SendSmsPayload[] = [];
  const responses: SendSmsSuccessResponse[] = [];

  for (let i = 1; i <= count; i++) {
    const rnd = Math.random().toString(36).slice(2, 8);
    const deliveryName = `${deliveryNamePrefix}_${now}_${i}_${rnd}`;

    const payload = buildScheduledSmsPayload({
      deliveryName,
      senderId,
      phone,
      text: `${text} ${rnd}`,
      startInDays: params.startInDays ?? 30,
      lifetimeHours: params.lifetimeHours,
      lifetimeMinutes: params.lifetimeMinutes,
      withDuplicates: params.withDuplicates,
      groups: params.groups,
      excludedGroups: params.excludedGroups,
      timeStart: params.timeStart,
      timeStop: params.timeStop,
    });

    const response = await sendSms(req, token, payload);

    payloads.push(payload);
    responses.push(response);
  }

  return { payloads, responses };
}
