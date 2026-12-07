import { test as base } from '@playwright/test';
import {
  cabinetWorkerRequestFixture,
  cabinetWorkerTokenFixture,
  expect,
  sessionCookiePageFixture,
  type APIRequestContext,
  type SessionCookies,
  whatsappSessionCookiesFixture,
} from './cabinet-fixtures';
import { WhatsAppMessagesPage } from '../pages/cabinet-new/WhatsApp/WhatsAppMessagesPage';

type WhatsAppMessagesFixtures = {
  whatsappMessagesPage: WhatsAppMessagesPage;
};

type WhatsAppMessagesWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppMessagesFixtures, WhatsAppMessagesWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappMessagesPage: sessionCookiePageFixture(WhatsAppMessagesPage),
});

export { expect };
