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
import { WhatsAppFlowsPage } from '../pages/cabinet-new/WhatsApp/WhatsAppFlowsPage';
import { WhatsAppMetaFlowsPage } from '../pages/cabinet-new/WhatsApp/WhatsAppMetaFlowsPage';

type WhatsAppFlowsFixtures = {
  whatsappFlowsPage: WhatsAppFlowsPage;
  whatsappMetaFlowsPage: WhatsAppMetaFlowsPage;
};

type WhatsAppFlowsWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppFlowsFixtures, WhatsAppFlowsWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappFlowsPage: sessionCookiePageFixture(WhatsAppFlowsPage),

  whatsappMetaFlowsPage: async ({ page }, use) => {
    await use(new WhatsAppMetaFlowsPage(page));
  },
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
