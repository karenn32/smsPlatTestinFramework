import { request, type APIRequestContext } from '@playwright/test';
import { EmailTemplateFormPage } from '../pages/cabinet-new/Email/EmailTemplateFormPage';
import { EmailTemplatesPage } from '../pages/cabinet-new/Email/EmailTemplatesPage';
import { deleteEmailTemplatesByName, seedEmailTemplates } from '../src/api/email-templates';
import { getApiBaseUrl, getWebBaseUrl } from '../src/api/client';
import type { SeededEmailTemplate } from '../src/types/email-template.types';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';
import { getSessionCookies } from './utils/auth';

type EmailTemplatesFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  emailTemplateRequest: APIRequestContext;
  emailTemplatesPage: EmailTemplatesPage;
  emailTemplateFormPage: EmailTemplateFormPage;
  seedEmailTemplates: (count: number, prefix?: string) => Promise<SeededEmailTemplate[]>;
  trackEmailTemplate: (name: string) => void;
};

export const test = cabinetTest.extend<EmailTemplatesFixtures>({
  emailTemplatesPage: cabinetPageFixture(EmailTemplatesPage),

  emailTemplateFormPage: async ({ page }, use) => {
    await use(new EmailTemplateFormPage(page));
  },

  emailTemplateRequest: async ({}, use) => {
    const cookies = await getSessionCookies();
    const xsrfCookie = cookies.find((cookie) => cookie.name === 'XSRF-TOKEN');
    if (!xsrfCookie) {
      throw new Error('XSRF-TOKEN cookie is required for email template mutations');
    }
    const webBaseUrl = getWebBaseUrl();
    const context = await request.newContext({
      baseURL: getApiBaseUrl(),
      storageState: { cookies, origins: [] },
      extraHTTPHeaders: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Origin: webBaseUrl,
        Referer: `${webBaseUrl}/`,
        'X-XSRF-TOKEN': decodeURIComponent(xsrfCookie.value),
      },
    });
    await use(context);
    await context.dispose();
  },

  trackEmailTemplate: async ({ emailTemplateRequest, cabinetToken }, use) => {
    const names: string[] = [];
    await use((name: string) => names.push(name));
    await deleteEmailTemplatesByName(emailTemplateRequest, cabinetToken, names);
  },

  seedEmailTemplates: async ({ emailTemplateRequest, cabinetToken, trackEmailTemplate }, use) => {
    await use(async (count: number, prefix?: string) => {
      const seeded = await seedEmailTemplates(emailTemplateRequest, cabinetToken, count, prefix);
      seeded.forEach((template) => trackEmailTemplate(template.name));
      return seeded;
    });
  },
});

export { expect };
