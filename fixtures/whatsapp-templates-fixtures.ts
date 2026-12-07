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
import { WhatsAppTemplateCreatePage } from '../pages/cabinet-new/WhatsApp/WhatsAppTemplateCreatePage';
import { WhatsAppTemplatesPage } from '../pages/cabinet-new/WhatsApp/WhatsAppTemplatesPage';

type WhatsAppTemplatesFixtures = {
  whatsappTemplatesPage: WhatsAppTemplatesPage;
  whatsappTemplateCreatePage: WhatsAppTemplateCreatePage;
};

type WhatsAppTemplatesWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppTemplatesFixtures, WhatsAppTemplatesWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappTemplatesPage: sessionCookiePageFixture(WhatsAppTemplatesPage),

  whatsappTemplateCreatePage: async ({ page }, use) => {
    const whatsappTemplateCreatePage = new WhatsAppTemplateCreatePage(page);
    await use(whatsappTemplateCreatePage);
  },
});

export { expect };
