import type { APIRequestContext } from '@playwright/test';
import type {
  GetProfileResponse,
  UpdateProfilePayload,
  UpdateProfileResponse,
} from '../types/profile.types';
import { getApiBaseUrl } from './client';

const PROFILE_PATH = '/cabinet/v1/token/profile';

/**
 * Get current user profile including timezone info.
 * GET /cabinet/v1/token/profile
 */
export async function getProfile(
  req: APIRequestContext,
  token: string
): Promise<GetProfileResponse> {
  const res = await req.get(`${getApiBaseUrl()}${PROFILE_PATH}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok()) {
    const text = await res.text();
    throw new Error(`getProfile failed: ${res.status()} ${text}`);
  }

  return res.json();
}

/**
 * Update user profile.
 * POST /cabinet/v1/token/profile
 * Timezone is specified as offset in minutes (string).
 * E.g., "120" for UTC+2, "-300" for UTC-5.
 */
export async function updateProfile(
  req: APIRequestContext,
  token: string,
  payload: UpdateProfilePayload
): Promise<UpdateProfileResponse> {
  const res = await req.patch(`${getApiBaseUrl()}${PROFILE_PATH}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    data: payload,
  });

  if (!res.ok()) {
    const text = await res.text();
    throw new Error(`updateProfile failed: ${res.status()} ${text}`);
  }

  return res.json();
}

/**
 * Helper to update only timezone, preserving other profile fields.
 * @param timezone - IANA timezone name, e.g. "Europe/Berlin"
 */
export async function updateTimezone(
  req: APIRequestContext,
  token: string,
  timezone: string
): Promise<UpdateProfileResponse> {
  const profile = await getProfile(req, token);
  const p = profile.profile;

  return updateProfile(req, token, {
    company_name: p.company_name,
    e_mail: p.e_mail,
    e_mail_billing: p.e_mail_billing,
    e_mail_pu: p.e_mail_pu,
    name: p.name,
    phone: p.phone,
    small_balance: p.small_balance,
    timezone,
  });
}

/**
 * Convert timezone offset in minutes to UTC Date.
 * E.g., timezoneOffsetMinutes=120 means UTC+2.
 */
export function getTimeInTimezone(timezoneOffsetMinutes: number): Date {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
  const localMs = utcMs + timezoneOffsetMinutes * 60 * 1000;
  return new Date(localMs);
}

/**
 * Format time as HH:MM
 */
export function formatTimeHHMM(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Format time as HH:MM:SS
 */
export function formatTimeHHMMSS(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Check if two times (HH:MM format) are within tolerance minutes of each other.
 */
export function isTimeWithinTolerance(
  actualTime: string,
  expectedTime: string,
  toleranceMinutes: number = 2
): boolean {
  const [actualH, actualM] = actualTime.split(':').map(Number);
  const [expectedH, expectedM] = expectedTime.split(':').map(Number);

  const actualTotalMinutes = actualH * 60 + actualM;
  const expectedTotalMinutes = expectedH * 60 + expectedM;

  let diff = Math.abs(actualTotalMinutes - expectedTotalMinutes);
  // Handle day boundary (e.g., 23:59 vs 00:01)
  if (diff > 12 * 60) {
    diff = 24 * 60 - diff;
  }

  return diff <= toleranceMinutes;
}
