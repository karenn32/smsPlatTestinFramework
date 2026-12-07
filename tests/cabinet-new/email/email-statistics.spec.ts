import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-statistics-fixtures';

test.describe('Email / General Statistics @email @email-statistics', () => {
  test('GATUM-862 Verify Email General Statistics page accessibility', async ({
    emailStatisticsPage,
  }) => {
    qase.id(862);

    await emailStatisticsPage.expectLoaded();
    await emailStatisticsPage.expectHasRows();
  });

  test('GATUM-863 Verify totals equal visible statistics rows', async ({ emailStatisticsPage }) => {
    qase.id(863);

    await emailStatisticsPage.expectVisibleTotalsCorrect();
  });

  test('GATUM-864 Verify default Day grouping', async ({ emailStatisticsPage }) => {
    qase.id(864);

    await emailStatisticsPage.expectTimeGrouping('Day');
    await emailStatisticsPage.expectPeriodsMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('GATUM-865 Verify filtering by Hour grouping', async ({ emailStatisticsPage }) => {
    qase.id(865);

    await emailStatisticsPage.selectTimeGrouping('Hour');
    await emailStatisticsPage.clickSearch();
    await emailStatisticsPage.expectTimeGrouping('Hour');
    await emailStatisticsPage.expectHasRows();
  });

  test('GATUM-866 Verify Reset restores default grouping', async ({ emailStatisticsPage }) => {
    qase.id(866);

    await emailStatisticsPage.selectTimeGrouping('Month');
    await emailStatisticsPage.clickSearch();
    await emailStatisticsPage.clickReset();
    await emailStatisticsPage.expectTimeGrouping('Day');
    await emailStatisticsPage.expectHasRows();
  });

  test('GATUM-867 Verify table pagination state', async ({ emailStatisticsPage }) => {
    qase.id(867);

    await emailStatisticsPage.expectPaginationState();
  });
});
