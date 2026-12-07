import { expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';

type MarketplaceFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
};

export const test = cabinetTest.extend<MarketplaceFixtures>({});

export { expect };
