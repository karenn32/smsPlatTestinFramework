import { test } from '../../../fixtures/whatsapp-phone-fixtures';

test.describe('WhatsApp / Phones @whatsapp-phones', () => {
  test('List page displays phone table and pagination @whatsapp-phones', async ({
    whatsappPhonesPage,
  }) => {
    await whatsappPhonesPage.expectListSummary();
  });

  test('View action opens phone details page with matching values @whatsapp-phones', async ({
    whatsappPhonesPage,
    whatsappPhoneViewPage,
  }) => {
    const listRow = await whatsappPhonesPage.getFirstRowSummary();

    await whatsappPhonesPage.openFirstPhoneView();
    await whatsappPhoneViewPage.expectLoaded();
    await whatsappPhoneViewPage.expectMatchesListRow(listRow);

    await whatsappPhoneViewPage.clickBack();
    await whatsappPhonesPage.expectLoaded();
  });

  test('Phones On WhatsApp Manager page displays sync status table @whatsapp-phones', async ({
    whatsappPhonesPage,
    whatsappManagerPhonesPage,
  }) => {
    await whatsappPhonesPage.openManagerPhones();
    await whatsappManagerPhonesPage.expectLoaded();
    await whatsappManagerPhonesPage.expectSummaryDisplayed();
  });
});
