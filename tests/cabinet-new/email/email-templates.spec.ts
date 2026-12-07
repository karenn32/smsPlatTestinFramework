import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-templates-fixtures';
import { UNSUBSCRIBE_URL } from '../../../src/api/email-templates';

function uniqueValue(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

test.describe('Email / Templates @email @email-templates', () => {
  test('GATUM-815 Verify Email Templates page loads with the templates table', async ({
    emailTemplatesPage,
  }) => {
    qase.id(815);

    await emailTemplatesPage.expectLoaded();
    await emailTemplatesPage.expectHasRows();
    await emailTemplatesPage.expectPageReportMatches(/Showing\s+\d+-\d+\s+of\s+\d+/);
  });

  test('GATUM-816 Verify filtering by template Name', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(816);
    const [template] = await seedEmailTemplates(1, 'AUTO-Name-Filter');

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByName(template.name);
    await emailTemplatesPage.expectRow(template.name, template.title);
    await emailTemplatesPage.expectEveryNameContains(template.name);
  });

  test('GATUM-817 Verify filtering by template Title', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(817);
    const [template] = await seedEmailTemplates(1, 'AUTO-Title-Filter');

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByTitle(template.title);
    await emailTemplatesPage.expectRow(template.name, template.title);
    await emailTemplatesPage.expectEveryTitleContains(template.title);
  });

  test('GATUM-818 Verify Reset clears filters and restores all records', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(818);
    const templates = await seedEmailTemplates(2, 'AUTO-Reset-Filter');

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByName(templates[0].name);
    await emailTemplatesPage.expectRow(templates[0].name);
    await emailTemplatesPage.clickReset();
    await emailTemplatesPage.expectFiltersCleared();
    await emailTemplatesPage.expectRow(templates[0].name);
    await emailTemplatesPage.expectRow(templates[1].name);
  });

  test('GATUM-819 Verify sorting by Name ascending and descending', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(819);
    const prefix = uniqueValue('AUTO-Name-Sort');
    await seedEmailTemplates(3, prefix);

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByName(prefix);
    await emailTemplatesPage.sortByName();
    await emailTemplatesPage.expectSortedByNameAsc();
    await emailTemplatesPage.sortByName();
    await emailTemplatesPage.expectSortedByNameDesc();
  });

  test('GATUM-820 Verify sorting by Title ascending and descending', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(820);
    const prefix = uniqueValue('AUTO-Title-Sort');
    await seedEmailTemplates(3, prefix);

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByTitle(prefix);
    await emailTemplatesPage.sortByTitle();
    await emailTemplatesPage.expectSortedByTitleAsc();
    await emailTemplatesPage.sortByTitle();
    await emailTemplatesPage.expectSortedByTitleDesc();
  });

  test('GATUM-821 Create an email template with Name Title and content', async ({
    emailTemplatesPage,
    emailTemplateFormPage,
    trackEmailTemplate,
  }) => {
    qase.id(821);
    const name = uniqueValue('AUTO-Create-Template');
    const title = `Created email template ${Date.now()}`;
    trackEmailTemplate(name);

    await emailTemplatesPage.openCreate();
    await emailTemplateFormPage.expectCreateLoaded();
    await emailTemplateFormPage.setName(name);
    await emailTemplateFormPage.setTitle(title);
    await emailTemplateFormPage.configureDefaultButton(UNSUBSCRIBE_URL);
    await emailTemplateFormPage.submitAndExpectList();
    await emailTemplatesPage.searchByName(name);
    await emailTemplatesPage.expectRow(name, title);
  });

  test('GATUM-822 Verify required field validation during template creation', async ({
    emailTemplatesPage,
    emailTemplateFormPage,
  }) => {
    qase.id(822);

    await emailTemplatesPage.openCreate();
    await emailTemplateFormPage.expectCreateLoaded();
    await emailTemplateFormPage.expectSubmitDisabled();
    await emailTemplateFormPage.setTitle(`Required fields ${Date.now()}`);
    await emailTemplateFormPage.configureDefaultButton(UNSUBSCRIBE_URL);
    await emailTemplateFormPage.clickSubmit();
    await emailTemplateFormPage.expectNameRequiredError();
    await emailTemplateFormPage.expectTitleErrorAbsent();
  });

  test('GATUM-823 Edit an existing email template', async ({
    emailTemplatesPage,
    emailTemplateFormPage,
    seedEmailTemplates,
    trackEmailTemplate,
  }) => {
    qase.id(823);
    const [template] = await seedEmailTemplates(1, 'AUTO-Edit-Template');
    const updatedName = uniqueValue('AUTO-Edited-Template');
    const updatedTitle = `Edited email template ${Date.now()}`;
    trackEmailTemplate(updatedName);

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.openEdit(template.name);
    await emailTemplateFormPage.expectEditLoaded();
    await emailTemplateFormPage.expectValues(template.name, template.title);
    await emailTemplateFormPage.setName(updatedName);
    await emailTemplateFormPage.setTitle(updatedTitle);
    await emailTemplateFormPage.configureDefaultButton(UNSUBSCRIBE_URL);
    await emailTemplateFormPage.submitAndExpectList();
    await emailTemplatesPage.searchByName(updatedName);
    await emailTemplatesPage.expectRow(updatedName, updatedTitle);
  });

  test('GATUM-824 Verify Cancel during Create and Edit does not save changes', async ({
    emailTemplatesPage,
    emailTemplateFormPage,
    seedEmailTemplates,
  }) => {
    qase.id(824);
    const [template] = await seedEmailTemplates(1, 'AUTO-Cancel-Edit');
    const cancelledName = uniqueValue('AUTO-Cancel-Create');

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.openCreate();
    await emailTemplateFormPage.setName(cancelledName);
    await emailTemplateFormPage.setTitle('This template must not be saved');
    await emailTemplateFormPage.cancelAndExpectList();
    await emailTemplatesPage.searchByName(cancelledName);
    await emailTemplatesPage.expectRowNotVisible(cancelledName);

    await emailTemplatesPage.clickReset();
    await emailTemplatesPage.openEdit(template.name);
    await emailTemplateFormPage.setTitle('This edit must not be saved');
    await emailTemplateFormPage.cancelAndExpectList();
    await emailTemplatesPage.searchByName(template.name);
    await emailTemplatesPage.expectRow(template.name, template.title);
  });

  test('GATUM-825 Add configure and use a template variable', async ({
    emailTemplatesPage,
    emailTemplateFormPage,
    trackEmailTemplate,
  }) => {
    qase.id(825);
    const name = uniqueValue('AUTO-Variable-Template');
    const variableTag = '#Customer#';
    trackEmailTemplate(name);

    await emailTemplatesPage.openCreate();
    await emailTemplateFormPage.setName(name);
    await emailTemplateFormPage.setTitle(`Variable template ${Date.now()}`);
    await emailTemplateFormPage.addVariable('Customer', 'Guest');
    await emailTemplateFormPage.expectVariableTag(variableTag);
    await emailTemplateFormPage.configureDefaultButton(UNSUBSCRIBE_URL, variableTag);
    await emailTemplateFormPage.submitAndExpectList();
    await emailTemplatesPage.searchByName(name);
    await emailTemplatesPage.expectRow(name);
  });

  test('GATUM-826 Delete an email template after confirmation', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(826);
    const [template] = await seedEmailTemplates(1, 'AUTO-Delete-Template');

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByName(template.name);
    await emailTemplatesPage.requestDelete(template.name);
    await emailTemplatesPage.confirmDeletion();
    await emailTemplatesPage.expectRowNotVisible(template.name);
  });

  test('GATUM-827 Verify Cancel in deletion confirmation keeps the template', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(827);
    const [template] = await seedEmailTemplates(1, 'AUTO-Cancel-Delete');

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByName(template.name);
    await emailTemplatesPage.requestDelete(template.name);
    await emailTemplatesPage.cancelDeletion();
    await emailTemplatesPage.expectRow(template.name, template.title);
  });

  test('GATUM-828 Verify pagination when templates exceed one page', async ({
    emailTemplatesPage,
    seedEmailTemplates,
  }) => {
    qase.id(828);
    const prefix = uniqueValue('AUTO-Pagination');
    await seedEmailTemplates(21, prefix);

    await emailTemplatesPage.reloadAndExpectLoaded();
    await emailTemplatesPage.searchByName(prefix);
    await emailTemplatesPage.expectPageReportMatches(/Showing\s+1-20\s+of\s+21/);
    await emailTemplatesPage.goToNextPage();
    await emailTemplatesPage.expectPageReportMatches(/Showing\s+21-21\s+of\s+21/);
    await emailTemplatesPage.expectEveryNameContains(prefix);
  });
});
