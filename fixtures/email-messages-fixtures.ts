import { EmailMessagesPage } from '../pages/cabinet-new/Email/EmailMessagesPage';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';

type EmailMessagesFixtures = {
  emailMessagesPage: EmailMessagesPage;
};

export const test = cabinetTest.extend<EmailMessagesFixtures>({
  emailMessagesPage: cabinetPageFixture(EmailMessagesPage),
});

export { expect };
