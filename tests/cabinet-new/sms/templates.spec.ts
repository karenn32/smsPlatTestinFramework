import { test, expect } from '../../../fixtures/templates-fixtures';
import { TemplateCreatePage } from '../../../pages/cabinet-new/SMS/TemplateCreatePage';

import {
  createTemplatesBulk,
  deleteAllTemplates,
  deleteTemplatesById,
  deleteTemplatesByName,
} from '../../../src/api/templates';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('SMS / Templates / List @sms @templates', () => {
  let created: { id?: string; name: string }[] = [];

  test.afterEach(async ({ cabinetRequest, cabinetToken }) => {
    if (!created.length) return;

    const ids = created.map((x) => x.id).filter((v): v is string => Boolean(v));
    if (ids.length) {
      await deleteTemplatesById(cabinetRequest, cabinetToken, ids);
    }

    const names = created.filter((x) => !x.id).map((x) => x.name);
    if (names.length) {
      await deleteTemplatesByName(cabinetRequest, cabinetToken, names);
    }

    created = [];
  });

  test('GATUM-99 Verify search by Template name @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
  }) => {
    qase.id(99);

    const COUNT = 3;
    const BASE_TEXT = 'api-e2e template';
    created = await createTemplatesBulk(cabinetRequest, cabinetToken, BASE_TEXT, COUNT);

    for (const t of created) {
      await test.step(`Verify search works for "${t.name}"`, async () => {
        await templatesPage.searchByName(t.name);
        await templatesPage.expectRowVisible(t.name);
        await templatesPage.clearNameFilter();
      });
    }
  });

  test('GATUM-96 Verify column sorting by ID @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
    page,
  }) => {
    qase.id(96);
    await deleteAllTemplates(cabinetRequest, cabinetToken);
    await createTemplatesBulk(cabinetRequest, cabinetToken, 'sort test', 5);
    await page.reload();
    await templatesPage.expectLoaded();
    await templatesPage.waitIdle();

    // ASC
    await templatesPage.clickIdSort();
    await templatesPage.expectSortedByIdAsc();

    // DESC
    await templatesPage.clickIdSort();
    await templatesPage.expectSortedByIdDesc();
  });

  test('GATUM-97 Verify column sorting by Name @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
    page,
  }) => {
    qase.id(97);
    await deleteAllTemplates(cabinetRequest, cabinetToken);
    await createTemplatesBulk(cabinetRequest, cabinetToken, 'sort test', 5);
    await page.reload();
    await templatesPage.expectLoaded();
    await templatesPage.waitIdle();

    // ASC
    await templatesPage.clickNameSort();
    await templatesPage.expectSortedByNameAsc();

    // DESC
    await templatesPage.clickNameSort();
    await templatesPage.expectSortedByNameDesc();
  });

  test('GATUM-98 Verify column sorting by Template content @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
    page,
  }) => {
    qase.id(98);
    await deleteAllTemplates(cabinetRequest, cabinetToken);
    await createTemplatesBulk(cabinetRequest, cabinetToken, 'sort test', 5);
    await page.reload();
    await templatesPage.expectLoaded();
    await templatesPage.waitIdle();

    // ASC
    await templatesPage.clickContentSort();
    await templatesPage.expectSortedByContentAsc();

    // DESC
    await templatesPage.clickContentSort();
    await templatesPage.expectSortedByContentDesc();
  });

  test('GATUM-95 Verify empty state message @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
  }) => {
    qase.id(95);
    await deleteAllTemplates(cabinetRequest, cabinetToken);

    await templatesPage.open();

    await templatesPage.expectNoResults();
  });

  test('GATUM-100 Verify pagination for 20 and 50 rows per page @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
  }) => {
    qase.id(100);

    await deleteAllTemplates(cabinetRequest, cabinetToken);
    created = await createTemplatesBulk(cabinetRequest, cabinetToken, 'pagination test', 50);

    await templatesPage.open();
    await templatesPage.expectLoaded();

    await templatesPage.expectRowsPerPageEquals('20');
    await templatesPage.expectPageButtonsCount(3);

    await templatesPage.goToLastPage();
    await templatesPage.expectRowsCount(10);

    await templatesPage.setRowsPerPage('50');
    await templatesPage.expectPageButtonsCount(1);
    await templatesPage.expectRowsCount(50);
  });

  test('GATUM-101 Verify Clear filter button @sms @template', async ({
    templatesPage,
    cabinetRequest,
    cabinetToken,
  }) => {
    qase.id(101);

    await deleteAllTemplates(cabinetRequest, cabinetToken);

    const COUNT = 3;
    const BASE_TEXT = 'filter-test';
    created = await createTemplatesBulk(cabinetRequest, cabinetToken, BASE_TEXT, COUNT);

    await templatesPage.open();

    const target = created[0];

    await templatesPage.searchByName(target.name);
    await templatesPage.expectRowVisible(target.name);

    await expect.poll(async () => templatesPage.tableRows.count(), { timeout: 10_000 }).toBe(1);

    await templatesPage.clickResetFilters();
    await expect.poll(async () => templatesPage.tableRows.count(), { timeout: 10_000 }).toBe(COUNT);
  });

  test('GATUM-309 Open create template page @sms @template', async ({ templatesPage, page }) => {
    qase.id(309);
    await templatesPage.clickCreateTemplate();
    await expect(page).toHaveURL(/\/sms\/template\/create$/);
  });
});

test.describe('SMS / Templates / Create @sms @templates', () => {
  let templateCreatePage: TemplateCreatePage;
  let createdTemplateNames: string[] = [];

  test.beforeEach(async ({ templateCreatePage: pageObject }) => {
    templateCreatePage = pageObject;
    createdTemplateNames = [];
  });

  test.afterEach(async ({ cabinetRequest, cabinetToken }) => {
    if (!createdTemplateNames.length) return;

    await deleteTemplatesByName(cabinetRequest, cabinetToken, createdTemplateNames);
  });

  test('GATUM-102 Create valid template @sms @template', async ({ page }) => {
    qase.id(102);

    const name = `e2e valid template ${Date.now()}`;
    const message = 'This is a valid SMS template body';

    await templateCreatePage.createTemplate(name, message);

    createdTemplateNames.push(name);

    await expect(page).not.toHaveURL(/\/sms\/template\/create$/);
  });

  test('GATUM-103 Create template with variables @sms @template', async ({ page }) => {
    qase.id(103);

    const name = `e2e template with vars ${Date.now()}`;

    await templateCreatePage.fillName(name);
    await templateCreatePage.fillMessage('Hello ');

    await templateCreatePage.selectVariablesByNames(['First Name', 'Phone']);

    const messageValue = await templateCreatePage.getMessageValue();
    await expect(messageValue.length).toBeGreaterThan('Hello '.length);

    await expect(templateCreatePage.charsUsedBadge).not.toHaveText('0');
    await expect(templateCreatePage.smsPartsBadge).toHaveText('1');

    await templateCreatePage.clickSave();

    createdTemplateNames.push(name);

    await expect(page).not.toHaveURL(/\/sms\/template\/create$/);
  });

  test('GATUM-104 Create template with empty name @sms @template', async ({ page }) => {
    qase.id(104);

    await templateCreatePage.fillMessage('Some content for SMS');

    await templateCreatePage.clickSave();

    await expect(page).toHaveURL(/\/sms\/template\/create$/);

    await templateCreatePage.expectNameError('The name field is required.');
    await templateCreatePage.expectNoMessageError();
  });

  test('GATUM-105 Create template with empty message @sms @template', async ({ page }) => {
    qase.id(105);

    const name = `e2e template empty message ${Date.now()}`;
    await templateCreatePage.fillName(name);

    await templateCreatePage.clickSave();

    await expect(page).toHaveURL(/\/sms\/template\/create$/);

    await templateCreatePage.expectMessageError('The pattern field is required.');
    await templateCreatePage.expectNoNameError();
  });
});
