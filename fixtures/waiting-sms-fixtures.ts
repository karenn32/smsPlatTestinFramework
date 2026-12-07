import {
  cabinetPageFixture,
  databaseRequestFixture,
  databaseTokenFixture,
  expect,
  test as cabinetTest,
  type APIRequestContext,
} from './cabinet-fixtures';
import { WaitingPage } from '../pages/cabinet-new/Traffic/WaitingPage';
import type { SeededWaitingSms } from './helpers/waiting-seed';
import { seedWaitingSmsRecords } from './helpers/waiting-seed';
import { deleteAllWaitingSms } from '../src/api/waiting-sms';

type WaitingSmsFixtures = {
  databaseToken: string;
  databaseRequest: APIRequestContext;

  seedWaitingSms: () => Promise<Record<string, SeededWaitingSms>>;
  cleanWaitingSms: () => Promise<void>;

  waitingPage: WaitingPage;
};

export const test = cabinetTest.extend<WaitingSmsFixtures>({
  databaseToken: databaseTokenFixture,
  databaseRequest: databaseRequestFixture,

  cleanWaitingSms: async ({ databaseRequest, databaseToken }, use) => {
    await use(async () => {
      await deleteAllWaitingSms(databaseRequest, databaseToken);
    });
  },

  seedWaitingSms: async ({ databaseRequest, databaseToken }, use) => {
    await use(async () => {
      return await seedWaitingSmsRecords(databaseRequest, databaseToken);
    });
  },

  waitingPage: cabinetPageFixture(WaitingPage, {
    databaseUser: true,
    afterLoaded: async (waitingPage) => {
      await waitingPage.reloadAndWaitTable();
    },
  }),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
