import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { ApiGetPage } from '../pages/cabinet-new/Api/ApiGetPage';

type ApiGetFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  apiGetPage: ApiGetPage;
};

export const test = cabinetTest.extend<ApiGetFixtures>({
  apiGetPage: cabinetPageFixture(ApiGetPage),
});

export { expect };
