import { EmailBlockedPage } from '../pages/cabinet-new/Email/EmailBlockedPage';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';

type EmailBlockedFixtures = {
  emailBlockedPage: EmailBlockedPage;
};

export const test = cabinetTest.extend<EmailBlockedFixtures>({
  emailBlockedPage: cabinetPageFixture(EmailBlockedPage, {
    afterLoaded: async (emailBlockedPage) => {
      await emailBlockedPage.expectHasRows();
    },
  }),
});

export { expect };
