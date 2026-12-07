import { test } from '../../../fixtures/whatsapp-conversations-fixtures';

test.describe('WhatsApp / Conversations @whatsapp-conversations', () => {
  test('Conversations page displays filters and table data @whatsapp-conversations', async ({
    whatsappConversationsPage,
  }) => {
    await whatsappConversationsPage.expectSummaryDisplayed();
  });

  test('Conversations page sorts by phone @whatsapp-conversations', async ({
    whatsappConversationsPage,
  }) => {
    await whatsappConversationsPage.sortByPhone();
    await whatsappConversationsPage.expectSortedByPhoneAsc();
    await whatsappConversationsPage.sortByPhone();
    await whatsappConversationsPage.expectSortedByPhoneDesc();
  });

  test('Conversations page sorts by total price @whatsapp-conversations', async ({
    whatsappConversationsPage,
  }) => {
    await whatsappConversationsPage.sortByTotalPrice();
    await whatsappConversationsPage.expectSortedByTotalPriceAsc();
    await whatsappConversationsPage.sortByTotalPrice();
    await whatsappConversationsPage.expectSortedByTotalPriceDesc();
  });

  test('Conversations page searches by phone @whatsapp-conversations', async ({
    whatsappConversationsPage,
  }) => {
    await whatsappConversationsPage.expectPhoneSearchWorksFromFirstRow();
  });

  test('Conversations page searches by sender @whatsapp-conversations', async ({
    whatsappConversationsPage,
  }) => {
    await whatsappConversationsPage.expectSenderSearchWorksFromFirstRow();
  });

  test('Conversations page searches by direction @whatsapp-conversations', async ({
    whatsappConversationsPage,
  }) => {
    await whatsappConversationsPage.expectDirectionSearchWorksFromFirstRow();
  });
});
