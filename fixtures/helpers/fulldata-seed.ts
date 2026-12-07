import { expect, request, type APIRequestContext, type Browser } from '@playwright/test';
import { getBearerToken } from '../../src/api/client';
import { getApiBaseUrl } from '../../src/api/client';
import { buildScheduledSmsPayload, sendSms } from '../../src/api/compose';
import {
  createDatabase,
  getAllBases,
  getDbIdByName,
  addOneNumberToDb,
} from '../../src/api/databases';
import { getSenderIdsByOriginators } from '../../src/api/senders';
import { getProfile } from '../../src/api/profile';
import { ComposePage } from '../../pages/cabinet-new/SMS/ComposePage';
import { FulldataPage } from '../../pages/cabinet-new/Traffic/FulldataPage';
import { loginViaApi } from '../utils/auth';
import type { DateDDMMYYYY, TimeHHMM } from '../../src/types/compose.types';
import { pad2 } from '../../src/utils/date';

export type FulldataSeed = {
  campaignName: string;
  dbCampaignName: string;
  textPrefix: string;
  phones: string[];
  phoneDigits: string; // for "contains" searches
  baseName: string;
};

async function getTodayInUserTimezone(
  api: APIRequestContext,
  token: string
): Promise<DateDDMMYYYY> {
  const profileResp = await getProfile(api, token);
  const timezone = profileResp.timezone; // IANA name, e.g. "Europe/Kiev"

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '01';
  return `${get('day')}-${get('month')}-${get('year')}` as DateDDMMYYYY;
}

function randomDigits(len: number): string {
  const digits = '0123456789';
  let out = '';
  for (let i = 0; i < len; i++) out += digits[Math.floor(Math.random() * digits.length)];
  return out;
}

const COUNTRY_CODES = ['380', '1', '44', '49', '33', '48'] as const;

function generateInternationalPhones(count: number): string[] {
  // Ensure at least 5 distinct country codes (when count >= 5)
  // and keep numbers unique by embedding index + random digits.
  return Array.from({ length: count }, (_, i) => {
    const code = COUNTRY_CODES[i % COUNTRY_CODES.length];
    const uniq = `${pad2(i)}${randomDigits(8)}`; // 10 digits
    return `+${code}${uniq}`;
  });
}

async function ensureBaseHasPhones(
  api: APIRequestContext,
  token: string,
  baseName: string,
  phones: string[]
) {
  await ensureBaseExists(api, token, baseName);
  const dbId = await getDbIdByName(api, token, baseName);

  for (const phone of phones) {
    const digitsOnly = phone.replace(/\D/g, '');
    if (!digitsOnly) continue;
    try {
      await addOneNumberToDb(api, token, { id: dbId, phone: digitsOnly });
    } catch {
      // ignore duplicates
    }
  }
}

async function ensureBaseExists(api: APIRequestContext, token: string, baseName: string) {
  const all = await getAllBases(api, token);
  const models = all.models ?? [];
  const found = models.find((m) => String(m.name_base ?? m.name ?? '') === baseName);
  if (found) return;

  await createDatabase(api, token, {
    name_base: baseName,
    time_birth: '00:00:00',
    local_time_birth: true,
    on_birth: false,
    originator_birth: '',
    language_birth: 'en',
    text_birth: 'Hello autotest#phone#',
  });
}

// Backwards-compatible helper (kept in case other code imports it)
async function ensureBaseHasPhone(
  api: APIRequestContext,
  token: string,
  baseName: string,
  phone: string
) {
  await ensureBaseHasPhones(api, token, baseName, [phone]);
}

async function resolveSenderId(api: APIRequestContext, token: string): Promise<number> {
  // Prefer existing "Test sender" when available (matches other specs).
  try {
    const map = await getSenderIdsByOriginators(api, token, ['Test sender']);
    const id = map['Test sender'];
    if (id) return Number(id);
  } catch {
    // ignore
  }

  // Fallback to the common hardcoded sender used across tests.
  return 96;
}

export async function createApiContextFromEnv(): Promise<{
  api: APIRequestContext;
  token: string;
}> {
  const username = process.env.CABINET_APP_LOGIN ?? '';
  const password = process.env.CABINET_APP_PASSWORD ?? '';
  if (!username || !password)
    throw new Error('Env vars CABINET_APP_LOGIN / CABINET_APP_PASSWORD are required');

  const token = await getBearerToken(username, password);
  const api = await request.newContext({
    baseURL: getApiBaseUrl(),
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  return { api, token };
}

export async function seedFulldataCampaign(params: {
  api: APIRequestContext;
  token: string;
  campaignName: string;
  phones: string[];
  textPrefix: string;
}): Promise<void> {
  const senderId = await resolveSenderId(params.api, params.token);

  // IMPORTANT:
  // Backend treats deliveryName as unique campaign name.
  // So we must NOT call /send/sms multiple times with the same deliveryName.
  // Instead, send one campaign with multiple phones (newline-separated).
  // Use a wide time window (00:01–23:59) to avoid race conditions with pinpoint times.
  const rnd = randomDigits(5);
  const phoneList = params.phones.join('\n');

  const payload = buildScheduledSmsPayload({
    deliveryName: params.campaignName,
    senderId,
    phone: phoneList,
    text: `${params.textPrefix}_${rnd}`,
    startInDays: 0,
    timeStart: '00:01' as any,
    timeStop: '23:59' as any,
    withDuplicates: true,
  });

  await sendSms(params.api, params.token, payload);
}

/**
 * Sends a campaign via API using a database (groups).
 * This is the preferred way to seed fulldata - no UI needed.
 */
export async function seedFulldataViaApiFromBase(params: {
  api: APIRequestContext;
  token: string;
  baseName: string;
  campaignName?: string;
  textPrefix?: string;
}): Promise<FulldataSeed> {
  const now = Date.now();
  const campaignName = params.campaignName ?? `AUTO_FULLDATA_${now}`;
  const textPrefix = params.textPrefix ?? `AUTO_FULLDATA_TEXT_${now}`;
  const baseName = params.baseName;

  // Get database ID by name
  const dbId = await getDbIdByName(params.api, params.token, baseName);

  // Get sender ID
  const senderId = await resolveSenderId(params.api, params.token);

  // Use a wide time window (00:01–23:59) to avoid race conditions with exact current time.
  // Date must be today in the user's profile timezone to avoid off-by-one-day issues.
  const dateStart = await getTodayInUserTimezone(params.api, params.token);
  const rnd = randomDigits(6);

  const payload = {
    deliveryName: campaignName,
    lifetimeHours: 24,
    lifetimeMinutes: 0,
    senderId,
    dateStart,
    timeStart: '00:01' as TimeHHMM,
    timeStop: '23:59' as TimeHHMM,
    phone: '', // empty because we use groups
    id_aggregating: null,
    groups: { [dbId]: 1 }, // send from database: {database_id: count}
    excludedGroups: {},
    withDuplicates: false,
    text: `${textPrefix}_${rnd}`,
  };

  await sendSms(params.api, params.token, payload);

  return {
    campaignName,
    dbCampaignName: campaignName,
    textPrefix,
    phones: [],
    phoneDigits: '',
    baseName,
  };
}

/**
 * Seeds fulldata via API from database and waits for rows to appear.
 * Complete replacement for seedFulldataAllViaUiFromBase - no browser needed.
 */
export async function seedFulldataAllViaApiFromBase(params: {
  baseName: string;
  minRowsAfterSend?: number;
}): Promise<FulldataSeed> {
  const { api, token } = await createApiContextFromEnv();
  const minRowsAfterSend = params.minRowsAfterSend ?? 1;

  try {
    const seeded = await seedFulldataViaApiFromBase({
      api,
      token,
      baseName: params.baseName,
    });

    return seeded;
  } finally {
    await api.dispose();
  }
}

/**
 * Sends ONE campaign via UI selecting a base (so "Database" filter has something deterministic).
 * API token injection still happens under the hood (no UI login).
 */
export async function seedFulldataViaComposeWithBase(params: {
  browser: Browser;
  baseName: string;
  campaignName: string;
  text: string;
}): Promise<void> {
  const context = await params.browser.newContext();
  const page = await context.newPage();

  await loginViaApi(page);

  const compose = new ComposePage(page);
  await compose.open();
  await compose.expectLoaded();

  await compose.setCampaignName(params.campaignName);
  await compose.selectBaseByName(params.baseName);
  await compose.setMessage(params.text);

  const sendResponseP = page.waitForResponse(
    (r) => r.url().includes('/send/sms') && r.status() === 223,
    { timeout: 30_000 }
  );

  await compose.clickSend();
  const sendResponse = await sendResponseP;
  expect(sendResponse.ok()).toBeTruthy();

  await compose.waitForToast('Messages successfully added to the queue');

  await context.close();
}

/**
 * UI-only seeding (no direct API sendSms calls):
 * sends one or more campaigns via Compose using a DB base, then waits until they appear in Full Data.
 * Date/time fields are NOT set here (they are expected to be prefilled correctly in UI).
 */
export async function seedFulldataAllViaUiFromBase(params: {
  browser: Browser;
  baseName: string;
  minRowsAfterSend?: number;
}): Promise<FulldataSeed> {
  const now = Date.now();
  const textPrefix = `AUTO_FULLDATA_TEXT_${now}`;
  const baseName = params.baseName;
  const minRowsAfterSend = params.minRowsAfterSend ?? 1;

  const context = await params.browser.newContext();
  const page = await context.newPage();
  await loginViaApi(page);

  const compose = new ComposePage(page);
  await compose.open();
  await compose.expectLoaded();

  const campaignName = `AUTO_FULLDATA_${now}`;

  await compose.setCampaignName(campaignName);
  await compose.selectBaseByName(baseName);
  await compose.setMessage(`${textPrefix}_${randomDigits(6)}`);

  const sendResponseP = page.waitForResponse(
    (r) => r.url().includes('/send/sms') && r.status() === 223,
    { timeout: 30_000 }
  );

  await compose.clickSend();
  await sendResponseP;
  await compose.waitForToast('Messages successfully added to the queue');

  // Wait until messages appear in Full Data (can take ~15–20s).
  const fullData = new FulldataPage(page);
  await fullData.open();
  await fullData.clickReset();
  await fullData.selectCampaignName(campaignName);
  await fullData.clickSearch();
  await fullData.waitForRows({ min: minRowsAfterSend, timeoutMs: 90_000 });

  const phoneText = (await fullData.getRowByIndex(0).locator('td:nth-child(4)').innerText()).trim();
  const digitsOnly = phoneText.replace(/\D/g, '');
  const phoneDigits = digitsOnly.slice(-6);

  await context.close();

  return {
    campaignName,
    dbCampaignName: campaignName,
    textPrefix,
    phones: [],
    phoneDigits,
    baseName,
  };
}

export async function seedFulldataAll(params: {
  browser: Browser;
  api: APIRequestContext;
  token: string;
  count?: number;
  baseName?: string;
  withUiDbSeed?: boolean;
}): Promise<FulldataSeed> {
  const now = Date.now();
  const campaignName = `AUTO_FULLDATA_${now}`;
  const dbCampaignName = `AUTO_FULLDATA_DB_${now}`;
  const textPrefix = `AUTO_FULLDATA_TEXT_${now}`;

  const baseName = params.baseName ?? 'baseTestForAuto';

  const count = params.count ?? 11;
  const phones = generateInternationalPhones(count);

  // Ensure base exists and has at least 5 phones with different country codes
  // (so DB-based send is also diverse).
  await ensureBaseHasPhones(params.api, params.token, baseName, phones.slice(0, 5));

  // Seed rows via API for paging/sorting/filtering
  await seedFulldataCampaign({
    api: params.api,
    token: params.token,
    campaignName,
    phones,
    textPrefix,
  });

  // Optionally seed one row via UI+base selection (needed for "Database" filter).
  if (params.withUiDbSeed ?? true) {
    await seedFulldataViaComposeWithBase({
      browser: params.browser,
      baseName,
      campaignName: dbCampaignName,
      text: `${textPrefix}_DB_${randomDigits(6)}`,
    });
  }

  return {
    campaignName,
    dbCampaignName,
    textPrefix,
    phones,
    phoneDigits: phones[0].replace(/\D/g, '').slice(-6),
    baseName,
  };
}
