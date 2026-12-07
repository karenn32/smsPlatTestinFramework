import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { ApiRestapiPage } from '../pages/cabinet-new/Api/ApiRestapiPage';

type ApiRestapiFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  apiRestapiPage: ApiRestapiPage;
};

export const test = cabinetTest.extend<ApiRestapiFixtures>({
  apiRestapiPage: cabinetPageFixture(ApiRestapiPage),
});

export { expect };
