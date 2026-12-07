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
import { WhatsAppFilesPage } from '../pages/cabinet-new/WhatsApp/WhatsAppFilesPage';

type WhatsAppFilesFixtures = {
  whatsappFilesPage: WhatsAppFilesPage;
};

type WhatsAppFilesWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppFilesFixtures, WhatsAppFilesWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappFilesPage: sessionCookiePageFixture(WhatsAppFilesPage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
