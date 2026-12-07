import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { PricesPage } from '../pages/cabinet-new/Finance/PricesPage';

type PricesFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  pricesPage: PricesPage;
};

export const test = cabinetTest.extend<PricesFixtures>({
  pricesPage: cabinetPageFixture(PricesPage),
});

export { expect };
