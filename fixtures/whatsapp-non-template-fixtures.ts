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
import { WhatsAppNonTemplatePage } from '../pages/cabinet-new/WhatsApp/WhatsAppNonTemplatePage';

type WhatsAppNonTemplateFixtures = {
  whatsappNonTemplatePage: WhatsAppNonTemplatePage;
};

type WhatsAppNonTemplateWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppNonTemplateFixtures, WhatsAppNonTemplateWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappNonTemplatePage: sessionCookiePageFixture(WhatsAppNonTemplatePage),
});

export { expect };
