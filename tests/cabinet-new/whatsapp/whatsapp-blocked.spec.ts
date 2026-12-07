import { test } from '../../../fixtures/whatsapp-blocked-fixtures';

test.describe('WhatsApp / Blocked @whatsapp-blocked', () => {
  test('Blocked page displays filters and table data @whatsapp-blocked', async ({
    whatsappBlockedPage,
  }) => {
    await whatsappBlockedPage.expectSummaryDisplayed();
  });

  test('Blocked page sorts by phone @whatsapp-blocked', async ({ whatsappBlockedPage }) => {
    await whatsappBlockedPage.sortByPhone();
    await whatsappBlockedPage.expectSortedByPhoneAsc();
    await whatsappBlockedPage.sortByPhone();
    await whatsappBlockedPage.expectSortedByPhoneDesc();
  });

  test('Blocked page sorts by error @whatsapp-blocked', async ({ whatsappBlockedPage }) => {
    await whatsappBlockedPage.sortByError();
    await whatsappBlockedPage.expectSortedByErrorAsc();
    await whatsappBlockedPage.sortByError();
    await whatsappBlockedPage.expectSortedByErrorDesc();
  });

  test('Blocked page sorts by date received @whatsapp-blocked', async ({ whatsappBlockedPage }) => {
    await whatsappBlockedPage.sortByCreatedAt();
    await whatsappBlockedPage.expectSortedByCreatedAtAsc();
    await whatsappBlockedPage.sortByCreatedAt();
    await whatsappBlockedPage.expectSortedByCreatedAtDesc();
  });

  test('Blocked page searches by phone @whatsapp-blocked', async ({ whatsappBlockedPage }) => {
    await whatsappBlockedPage.expectPhoneSearchWorksFromFirstRow();
  });

  test('Blocked page searches by error @whatsapp-blocked', async ({ whatsappBlockedPage }) => {
    await whatsappBlockedPage.expectErrorSearchWorksFromFirstRow();
  });

  test('Blocked page searches by direction @whatsapp-blocked', async ({ whatsappBlockedPage }) => {
    await whatsappBlockedPage.expectDirectionSearchWorksFromFirstRow();
  });
});
