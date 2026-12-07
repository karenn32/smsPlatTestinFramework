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
import { WhatsAppSendPage } from '../pages/cabinet-new/WhatsApp/WhatsAppSendPage';

type WhatsAppSendFixtures = {
  whatsappSendPage: WhatsAppSendPage;
};

type WhatsAppSendWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppSendFixtures, WhatsAppSendWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappSendPage: sessionCookiePageFixture(WhatsAppSendPage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
