import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { FinancialReportPage } from '../pages/cabinet-new/Finance/FinancialReportPage';

type FinancialReportFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  financialReportPage: FinancialReportPage;
};

export const test = cabinetTest.extend<FinancialReportFixtures>({
  financialReportPage: cabinetPageFixture(FinancialReportPage),
});

export { expect };
