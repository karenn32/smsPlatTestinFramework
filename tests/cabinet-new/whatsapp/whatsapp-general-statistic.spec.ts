import { test } from '../../../fixtures/whatsapp-general-statistic-fixtures';

test.describe('WhatsApp / General Statistic @whatsapp-general-statistic', () => {
  test('General statistic page displays filters table and totals @whatsapp-general-statistic', async ({
    whatsappGeneralStatisticPage,
  }) => {
    await whatsappGeneralStatisticPage.expectSummaryDisplayed();
  });

  test('General statistic page sorts by sent @whatsapp-general-statistic', async ({
    whatsappGeneralStatisticPage,
  }) => {
    await whatsappGeneralStatisticPage.sortBySent();
    await whatsappGeneralStatisticPage.expectSortedBySentAsc();
    await whatsappGeneralStatisticPage.sortBySent();
    await whatsappGeneralStatisticPage.expectSortedBySentDesc();
  });

  test('General statistic page sorts by price @whatsapp-general-statistic', async ({
    whatsappGeneralStatisticPage,
  }) => {
    await whatsappGeneralStatisticPage.sortByPrice();
    await whatsappGeneralStatisticPage.expectSortedByPriceAsc();
    await whatsappGeneralStatisticPage.sortByPrice();
    await whatsappGeneralStatisticPage.expectSortedByPriceDesc();
  });

  test('General statistic page sorts by time from @whatsapp-general-statistic', async ({
    whatsappGeneralStatisticPage,
  }) => {
    await whatsappGeneralStatisticPage.sortByTimeFrom();
    await whatsappGeneralStatisticPage.expectSortedByTimeFromAsc();
    await whatsappGeneralStatisticPage.sortByTimeFrom();
    await whatsappGeneralStatisticPage.expectSortedByTimeFromDesc();
  });

  test('General statistic page exports CSV @whatsapp-general-statistic', async ({
    whatsappGeneralStatisticPage,
  }) => {
    const download = await whatsappGeneralStatisticPage.exportReport();
    const filename = download.suggestedFilename() ?? '';
    await whatsappGeneralStatisticPage.expectExportFilename(filename);
  });
});
