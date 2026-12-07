import { EmailScheduledPage } from '../pages/cabinet-new/Email/EmailScheduledPage';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';

type EmailScheduledFixtures = {
  emailScheduledPage: EmailScheduledPage;
};

export const test = cabinetTest.extend<EmailScheduledFixtures>({
  emailScheduledPage: cabinetPageFixture(EmailScheduledPage, {
    afterLoaded: async (emailScheduledPage) => {
      await emailScheduledPage.expectHasRows();
    },
  }),
});

export { expect };
