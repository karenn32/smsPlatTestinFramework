import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { ApiSmppPage } from '../pages/cabinet-new/Api/ApiSmppPage';

type ApiSmppFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  apiSmppPage: ApiSmppPage;
};

export const test = cabinetTest.extend<ApiSmppFixtures>({
  apiSmppPage: cabinetPageFixture(ApiSmppPage),
});

export { expect };
