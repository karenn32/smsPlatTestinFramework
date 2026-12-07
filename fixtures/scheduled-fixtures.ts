import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { ScheduledPage } from '../pages/cabinet-new/SMS/ScheduledPage';
import type { SeededSms } from './helpers/scheduled';
import { seedScheduledRecords } from './helpers/scheduled-seed';
import { deleteAllScheduled } from '../src/api/scheduled';

type ScheduledFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;

  seedScheduled: () => Promise<Record<string, SeededSms>>;
  cleanScheduled: () => Promise<void>;

  scheduledPage: ScheduledPage;
};

export const test = cabinetTest.extend<ScheduledFixtures>({
  seedScheduled: async ({ cabinetRequest, cabinetToken }, use) => {
    await use(async () => {
      return await seedScheduledRecords(cabinetRequest, cabinetToken);
    });
  },

  cleanScheduled: async ({ cabinetRequest, cabinetToken }, use) => {
    await use(async () => {
      await deleteAllScheduled(cabinetRequest, cabinetToken);
    });
  },

  scheduledPage: cabinetPageFixture(ScheduledPage, {
    afterLoaded: async (scheduledPage) => {
      await scheduledPage.reloadAndWaitTable();
      await scheduledPage.waitForRows({ min: 1, timeoutMs: 60_000 });
    },
  }),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
