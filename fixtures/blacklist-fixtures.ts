import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { BlacklistPage } from '../pages/cabinet-new/SMS/BlacklistPage';
import { deleteAllBlackList, type BlackListPhoneToAdd } from '../src/api/black-list';
import { seedBlackListPhones, buildBlackListPhones } from './helpers/black-list-seed';

type BlacklistFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;

  cleanBlacklist: () => Promise<void>;
  seedBlacklist: (phones: BlackListPhoneToAdd[]) => Promise<void>;

  blacklistPage: BlacklistPage;
};

export const test = cabinetTest.extend<BlacklistFixtures>({
  cleanBlacklist: async ({ cabinetRequest, cabinetToken }, use) => {
    await use(async () => {
      await deleteAllBlackList(cabinetRequest, cabinetToken);
    });
  },

  seedBlacklist: async ({ cabinetRequest, cabinetToken }, use) => {
    await use(async (phones: BlackListPhoneToAdd[]) => {
      await seedBlackListPhones({ api: cabinetRequest, token: cabinetToken, phones });
    });
  },

  blacklistPage: cabinetPageFixture(BlacklistPage),
});

export { buildBlackListPhones } from './helpers/black-list-seed';

export { expect };

export type { BlackListPhoneToAdd } from '../src/api/black-list';
