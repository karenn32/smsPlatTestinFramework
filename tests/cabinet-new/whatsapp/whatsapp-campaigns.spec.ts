import { test } from '../../../fixtures/whatsapp-campaigns-fixtures';

test.describe('WhatsApp / Campaigns @whatsapp-campaigns', () => {
  test('Campaigns page displays table data @whatsapp-campaigns', async ({
    whatsappCampaignsPage,
  }) => {
    await whatsappCampaignsPage.expectSummaryDisplayed();
  });

  test('Campaigns page sorts by delivery name @whatsapp-campaigns', async ({
    whatsappCampaignsPage,
  }) => {
    await whatsappCampaignsPage.sortByDeliveryName();
    await whatsappCampaignsPage.expectSortedByDeliveryNameAsc();
    await whatsappCampaignsPage.sortByDeliveryName();
    await whatsappCampaignsPage.expectSortedByDeliveryNameDesc();
  });

  test('Campaigns page sorts by category @whatsapp-campaigns', async ({
    whatsappCampaignsPage,
  }) => {
    await whatsappCampaignsPage.sortByCategory();
    await whatsappCampaignsPage.expectSortedByCategoryAsc();
    await whatsappCampaignsPage.sortByCategory();
    await whatsappCampaignsPage.expectSortedByCategoryDesc();
  });

  test('Campaigns page deletes one record and shows success toast @whatsapp-campaigns', async ({
    whatsappCampaignsPage,
  }) => {
    await whatsappCampaignsPage.deleteFirstRow();
    await whatsappCampaignsPage.expectDeleteToastVisible();
  });
});
