import { test } from '../../../fixtures/whatsapp-templates-fixtures';

test.describe('WhatsApp / Templates @whatsapp-templates', () => {
  test('Templates page displays filters and table data @whatsapp-templates', async ({
    whatsappTemplatesPage,
  }) => {
    await whatsappTemplatesPage.expectSummaryDisplayed();
  });

  test('Templates page sorts by ID @whatsapp-templates', async ({ whatsappTemplatesPage }) => {
    await whatsappTemplatesPage.sortById();
    await whatsappTemplatesPage.expectSortedByIdAsc();
    await whatsappTemplatesPage.sortById();
    await whatsappTemplatesPage.expectSortedByIdDesc();
  });

  test('Templates page sorts by name @whatsapp-templates', async ({ whatsappTemplatesPage }) => {
    await whatsappTemplatesPage.sortByName();
    await whatsappTemplatesPage.expectSortedByNameAsc();
    await whatsappTemplatesPage.sortByName();
    await whatsappTemplatesPage.expectSortedByNameDesc();
  });

  test('Templates page sorts by category @whatsapp-templates', async ({
    whatsappTemplatesPage,
  }) => {
    await whatsappTemplatesPage.sortByCategory();
    await whatsappTemplatesPage.expectSortedByCategoryAsc();
    await whatsappTemplatesPage.sortByCategory();
    await whatsappTemplatesPage.expectSortedByCategoryDesc();
  });

  test('Templates page sorts by format @whatsapp-templates', async ({ whatsappTemplatesPage }) => {
    await whatsappTemplatesPage.sortByFormat();
    await whatsappTemplatesPage.expectSortedByFormatAsc();
    await whatsappTemplatesPage.sortByFormat();
    await whatsappTemplatesPage.expectSortedByFormatDesc();
  });

  test('Templates page searches by name @whatsapp-templates', async ({ whatsappTemplatesPage }) => {
    await whatsappTemplatesPage.expectNameSearchWorksFromFirstRow();
  });

  test('Templates page searches by category @whatsapp-templates', async ({
    whatsappTemplatesPage,
  }) => {
    await whatsappTemplatesPage.expectCategorySearchWorksFromFirstRow();
  });

  test('Templates page searches by format @whatsapp-templates', async ({
    whatsappTemplatesPage,
  }) => {
    await whatsappTemplatesPage.expectFormatSearchWorksFromFirstRow();
  });

  test('Create page preview reflects entered template text @whatsapp-templates', async ({
    whatsappTemplatesPage,
    whatsappTemplateCreatePage,
  }) => {
    const headerText = 'Promo Header';
    const bodyText = 'Preview body text for WhatsApp template';

    await whatsappTemplatesPage.clickCreate();
    await whatsappTemplateCreatePage.expectOpenedFromList();
    await whatsappTemplateCreatePage.expectLoaded();
    await whatsappTemplateCreatePage.setName('promo_template_preview');
    await whatsappTemplateCreatePage.setHeaderText(headerText);
    await whatsappTemplateCreatePage.setMainText(bodyText);
    await whatsappTemplateCreatePage.setFooterText('Footer preview');
    await whatsappTemplateCreatePage.expectPreviewMatchesEnteredText(headerText, bodyText);
  });
});
