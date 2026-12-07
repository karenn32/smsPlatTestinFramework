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
import { WhatsAppBlockedPage } from '../pages/cabinet-new/WhatsApp/WhatsAppBlockedPage';

type WhatsAppBlockedFixtures = {
  whatsappBlockedPage: WhatsAppBlockedPage;
};

type WhatsAppBlockedWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppBlockedFixtures, WhatsAppBlockedWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappBlockedPage: sessionCookiePageFixture(WhatsAppBlockedPage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
