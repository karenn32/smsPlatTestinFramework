import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { TemplateCreatePage } from '../pages/cabinet-new/SMS/TemplateCreatePage';
import { TemplatesPage } from '../pages/cabinet-new/SMS/TemplatesListPage';

type TemplatesFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;

  templatesPage: TemplatesPage;
  templateCreatePage: TemplateCreatePage;
};

export const test = cabinetTest.extend<TemplatesFixtures>({
  templatesPage: cabinetPageFixture(TemplatesPage),
  templateCreatePage: cabinetPageFixture(TemplateCreatePage),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
