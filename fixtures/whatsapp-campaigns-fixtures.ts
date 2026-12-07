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
import { WhatsAppCampaignsPage } from '../pages/cabinet-new/WhatsApp/WhatsAppCampaignsPage';

type WhatsAppCampaignsFixtures = {
  whatsappCampaignsPage: WhatsAppCampaignsPage;
};

type WhatsAppCampaignsWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<WhatsAppCampaignsFixtures, WhatsAppCampaignsWorkerFixtures>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappCampaignsPage: sessionCookiePageFixture(WhatsAppCampaignsPage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
