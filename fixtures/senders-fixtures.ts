import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { SendersPage } from '../pages/cabinet-new/SMS/SendersPage';

type SendersFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;

  sendersPage: SendersPage;
};

export const test = cabinetTest.extend<SendersFixtures>({
  sendersPage: cabinetPageFixture(SendersPage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
