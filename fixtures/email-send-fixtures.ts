import {
  cabinetPageFixture,
  expect,
  test as cabinetTest,
  type APIRequestContext,
} from './cabinet-fixtures';
import { EmailSendPage } from '../pages/cabinet-new/Email/EmailSendPage';

type EmailSendFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  emailSendPage: EmailSendPage;
};

export const test = cabinetTest.extend<EmailSendFixtures>({
  emailSendPage: cabinetPageFixture(EmailSendPage),
});

export { expect };
export type { APIRequestContext, Page } from '@playwright/test';
