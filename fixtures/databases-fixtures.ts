import { promises as fs } from 'fs';
import * as path from 'path';
import { type APIRequestContext, type Download } from '@playwright/test';
import {
  cabinetPageFixture,
  databaseRequestFixture,
  databaseTokenFixture,
  expect,
  skipCabinetOnboardingGuide,
  test as cabinetTest,
} from './cabinet-fixtures';
import { DatabasesPage } from '../pages/cabinet-new/SMS/DatabasesPage';
import {
  addOneNumberToDb,
  createDatabase,
  getAllBases,
  getDbIdByName,
  getNumbers,
} from '../src/api/databases';
import type { CreateDatabasePayload } from '../src/types/databases.types';

type DatabasesFixtures = {
  databaseToken: string;
  databaseRequest: APIRequestContext;
  databasesPage: DatabasesPage;
  dbContext: {
    request: APIRequestContext;
    token: string;
  };
};

export const DEFAULT_DB_PAYLOAD: Omit<CreateDatabasePayload, 'name_base'> = {
  time_birth: '00:00:00',
  local_time_birth: true,
  on_birth: false,
  originator_birth: '',
  language_birth: 'en',
  text_birth: 'Hello autotest#phone#',
};

export const test = cabinetTest.extend<DatabasesFixtures>({
  databaseToken: databaseTokenFixture,
  databaseRequest: databaseRequestFixture,

  databasesPage: cabinetPageFixture(DatabasesPage, { databaseUser: true }),

  dbContext: async ({ databaseRequest, databaseToken }, use) => {
    await use({
      request: databaseRequest,
      token: databaseToken,
    });
  },
});

export { expect };

export function generateDbName(): string {
  return `AutoBase_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function generatePhone(): string {
  return `3809612${Math.floor(100000 + Math.random() * 899999)}`;
}

export async function openDatabases(page: import('@playwright/test').Page): Promise<DatabasesPage> {
  const databasesPage = new DatabasesPage(page);
  await databasesPage.open();
  await skipCabinetOnboardingGuide(page);
  await databasesPage.expectLoaded();
  return databasesPage;
}

export async function createDatabaseAndAddPhone(params: {
  req: APIRequestContext;
  token: string;
  nameBase: string;
  phone: string;
}): Promise<{ id: number; nameBase: string; phone: string }> {
  const { req, token, nameBase, phone } = params;

  await createDatabase(req, token, { ...DEFAULT_DB_PAYLOAD, name_base: nameBase });
  const id = await getDbIdByName(req, token, nameBase);
  await addOneNumberToDb(req, token, { id, phone });

  const numbers = await getNumbers(req, token, id);
  const exists = (numbers.models ?? []).some((m) => String(m.phone) === phone);
  if (!exists) {
    throw new Error(`Phone ${phone} was not found in database ${id} after creation`);
  }

  return { id, nameBase, phone };
}

export async function ensureAtLeastOneDb(req: APIRequestContext, token: string): Promise<void> {
  const json = await getAllBases(req, token);
  const total = json.totalRecords ?? 0;

  if (total === 0) {
    await createDatabase(req, token, {
      ...DEFAULT_DB_PAYLOAD,
      name_base: `AutoBase_${Date.now()}`,
    });
  }
}

export async function saveDownloadFile(download: Download, fallbackName: string): Promise<string> {
  const downloadDir = path.join(process.cwd(), 'test-results', 'downloads');
  await fs.mkdir(downloadDir, { recursive: true });

  const savePath = path.join(downloadDir, download.suggestedFilename() ?? fallbackName);
  await download.saveAs(savePath);
  return savePath;
}

export type { APIRequestContext, Page } from '@playwright/test';
