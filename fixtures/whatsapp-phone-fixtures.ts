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
import { WhatsAppManagerPhonesPage } from '../pages/cabinet-new/WhatsApp/WhatsAppManagerPhonesPage';
import { WhatsAppPhonesPage } from '../pages/cabinet-new/WhatsApp/WhatsAppPhonesPage';
import { WhatsAppPhoneViewPage } from '../pages/cabinet-new/WhatsApp/WhatsAppPhoneViewPage';

type WhatsAppPhoneFixtures = {
  whatsappPhonesPage: WhatsAppPhonesPage;
  whatsappPhoneViewPage: WhatsAppPhoneViewPage;
  whatsappManagerPhonesPage: WhatsAppManagerPhonesPage;
};

type WhatsAppPhoneWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppPhoneFixtures, WhatsAppPhoneWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappPhonesPage: sessionCookiePageFixture(WhatsAppPhonesPage),

  whatsappPhoneViewPage: async ({ page }, use) => {
    await use(new WhatsAppPhoneViewPage(page));
  },

  whatsappManagerPhonesPage: async ({ page }, use) => {
    await use(new WhatsAppManagerPhonesPage(page));
  },
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
