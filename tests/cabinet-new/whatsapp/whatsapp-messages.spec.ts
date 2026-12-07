import { test } from '../../../fixtures/whatsapp-messages-fixtures';

test.describe('WhatsApp / Messages @whatsapp-messages', () => {
  test('Messages page displays filters and table data @whatsapp-messages', async ({
    whatsappMessagesPage,
  }) => {
    await whatsappMessagesPage.expectSummaryDisplayed();
  });

  test('Messages page sorts by phone @whatsapp-messages', async ({ whatsappMessagesPage }) => {
    await whatsappMessagesPage.sortByPhone();
    await whatsappMessagesPage.expectSortedByPhone('asc');
    await whatsappMessagesPage.sortByPhone();
    await whatsappMessagesPage.expectSortedByPhone('desc');
  });

  test('Messages page sorts by price @whatsapp-messages', async ({ whatsappMessagesPage }) => {
    await whatsappMessagesPage.sortByPrice();
    await whatsappMessagesPage.expectSortedByPrice('asc');
    await whatsappMessagesPage.sortByPrice();
    await whatsappMessagesPage.expectSortedByPrice('desc');
  });
});
