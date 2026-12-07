import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { BlockedPage } from '../pages/cabinet-new/Traffic/BlockedPage';
import { seedBlocked, type SeededBlocked } from './helpers/blocked-seed';

type BlockedFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  seedBlockedSms: (count?: number) => Promise<SeededBlocked[]>;
  blockedPage: BlockedPage;
};

export const test = cabinetTest.extend<BlockedFixtures>({
  seedBlockedSms: [
    async ({ cabinetRequest, cabinetToken }, use) => {
      const fn = async (count = 5) => seedBlocked(cabinetRequest, cabinetToken, count);
      await use(fn);
    },
    { scope: 'test' },
  ],

  blockedPage: cabinetPageFixture(BlockedPage, {
    afterLoaded: async (blockedPage) => {
      await blockedPage.reloadAndWaitTable();
    },
  }),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
