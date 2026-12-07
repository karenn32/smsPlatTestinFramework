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
import { WhatsAppGeneralStatisticPage } from '../pages/cabinet-new/WhatsApp/WhatsAppGeneralStatisticPage';

type WhatsAppGeneralStatisticFixtures = {
  whatsappGeneralStatisticPage: WhatsAppGeneralStatisticPage;
};

type WhatsAppGeneralStatisticWorkerFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  whatsappSessionCookies: SessionCookies;
};

export const test = base.extend<
  WhatsAppGeneralStatisticFixtures,
  WhatsAppGeneralStatisticWorkerFixtures
>({
  cabinetToken: cabinetWorkerTokenFixture,
  cabinetRequest: cabinetWorkerRequestFixture,
  whatsappSessionCookies: whatsappSessionCookiesFixture,
  whatsappGeneralStatisticPage: sessionCookiePageFixture(WhatsAppGeneralStatisticPage),
});

export { expect };
