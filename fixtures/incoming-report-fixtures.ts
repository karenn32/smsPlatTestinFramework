import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { IncomingReportsPage } from '../pages/cabinet-new/Traffic/IncomingReportsPage';

type IncomingReportFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  incomingReportsPage: IncomingReportsPage;
};

export const test = cabinetTest.extend<IncomingReportFixtures>({
  incomingReportsPage: cabinetPageFixture(IncomingReportsPage, {
    afterLoaded: async (incomingReportsPage) => {
      await incomingReportsPage.reloadAndWaitTable();
    },
  }),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
