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
import { WhatsAppConversationsPage } from '../pages/cabinet-new/WhatsApp/WhatsAppConversationsPage';

type WhatsAppConversationsFixtures = {
  whatsappConversationsPage: WhatsAppConversationsPage;
};

type WhatsAppConversationsWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppConversationsFixtures, WhatsAppConversationsWorkerFixtures>(
  {
    cabinetToken: cabinetWorkerTokenFixture,
    cabinetRequest: cabinetWorkerRequestFixture,
    whatsappSessionCookies: whatsappSessionCookiesFixture,
    whatsappConversationsPage: sessionCookiePageFixture(WhatsAppConversationsPage),
  }
);

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
