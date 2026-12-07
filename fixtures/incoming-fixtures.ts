import type { APIRequestContext } from '@playwright/test';
import { test as base } from './mysql-fixtures';
import { cabinetPageFixture, cabinetRequestFixture, cabinetTokenFixture } from './cabinet-fixtures';
import { IncomingPage } from '../pages/cabinet-new/Traffic/IncomingPage';
import { deleteAllIncoming } from '../src/api/incoming';

type IncomingFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;

  cleanIncoming: () => Promise<void>;

  incomingPage: IncomingPage;
};

export const test = base.extend<IncomingFixtures>({
  cabinetToken: cabinetTokenFixture,
  cabinetRequest: cabinetRequestFixture,

  cleanIncoming: async ({ cabinetRequest }, use) => {
    await use(async () => {
      await deleteAllIncoming(cabinetRequest);
    });
  },

  incomingPage: cabinetPageFixture(IncomingPage, {
    afterLoaded: async (incomingPage) => {
      await incomingPage.reloadAndWaitTable();
    },
  }),
});

export const expect = base.expect;

export type { APIRequestContext, Page } from '@playwright/test';
