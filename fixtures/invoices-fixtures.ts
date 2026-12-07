import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { InvoicesPage } from '../pages/cabinet-new/Finance/InvoicesPage';

type InvoicesFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  invoicesPage: InvoicesPage;
};

export const test = cabinetTest.extend<InvoicesFixtures>({
  invoicesPage: cabinetPageFixture(InvoicesPage),
});

export { expect };
