import { EmailStatisticsPage } from '../pages/cabinet-new/Email/EmailStatisticsPage';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';

type EmailStatisticsFixtures = {
  emailStatisticsPage: EmailStatisticsPage;
};

export const test = cabinetTest.extend<EmailStatisticsFixtures>({
  emailStatisticsPage: cabinetPageFixture(EmailStatisticsPage, {
    afterLoaded: async (emailStatisticsPage) => {
      await emailStatisticsPage.expectHasRows();
    },
  }),
});

export { expect };
