import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { loginViaApiAndSetCookies } from './utils/auth';
import { SubAccountsPage } from '../pages/cabinet-new/Setting/SubAccountsPage';
import { CreateSubAccountPage } from '../pages/cabinet-new/Setting/CreateSubAccountPage';
import { seedSubAccountData } from './helpers/sub-account-seed';
import type { SubAccountData } from '../src/types/sub-account.types';

type SubAccountFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  subAccountPage: SubAccountsPage;
  createSubAccountPage: CreateSubAccountPage;
  seedSubAccount: (count?: number) => Promise<SubAccountData[]>;
};

export const test = cabinetTest.extend<SubAccountFixtures>({
  subAccountPage: cabinetPageFixture(SubAccountPage),

  createSubAccountPage: async ({ page }, use) => {
    const subAccountPage = new SubAccountsPage(page);
    const createSubAccountPage = new CreateSubAccountPage(page);
    await loginViaApiAndSetCookies(page.context());
    await subAccountPage.open();
    await subAccountPage.expectLoaded();
    await subAccountPage.clickCreate();
    await createSubAccountPage.expectLoaded();
    await use(createSubAccountPage);
  },

  seedSubAccount: async ({ cabinetRequest, cabinetToken }, use) => {
    await use(async (count = 1) => {
      return seedSubAccountData(cabinetRequest, cabinetToken, count);
    });
  },
});

export { expect };
export type { SubAccountData };
