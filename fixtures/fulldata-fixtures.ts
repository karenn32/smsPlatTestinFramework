import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { FulldataPage } from '../pages/cabinet-new/Traffic/FulldataPage';

type FulldataFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;

  fulldataPage: FulldataPage;
};

export const test = cabinetTest.extend<FulldataFixtures>({
  fulldataPage: cabinetPageFixture(FulldataPage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
