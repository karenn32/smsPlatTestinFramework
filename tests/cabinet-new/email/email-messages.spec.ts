import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-messages-fixtures';

test.describe('Email / Messages @email @email-messages', () => {
  test.beforeEach(async ({ emailMessagesPage }, testInfo) => {
    const supportsEmptyState = [
      'GATUM-852 Verify Email Messages page accessibility',
      'GATUM-853 Verify empty state for an unknown Email',
    ].includes(testInfo.title);
    if (supportsEmptyState) return;

    test.skip(
      (await emailMessagesPage.getRowsCount()) === 0,
      'Email Messages data is unavailable for this user'
    );
  });

  test('GATUM-852 Verify Email Messages page accessibility', async ({ emailMessagesPage }) => {
    qase.id(852);

    await emailMessagesPage.expectLoaded();
    await emailMessagesPage.expectTableState();
  });

  test('GATUM-853 Verify empty state for an unknown Email', async ({ emailMessagesPage }) => {
    qase.id(853);

    await emailMessagesPage.setEmail(`unknown-${Date.now()}@example.invalid`);
    await emailMessagesPage.clickSearch();
    await emailMessagesPage.expectEmptyState();
  });

  test.describe('Sorting', () => {
    test('GATUM-854 Verify column sorting by Price', async ({ emailMessagesPage }) => {
      qase.id(854);

      await emailMessagesPage.sortByPrice();
      await emailMessagesPage.expectSortedByPriceAsc();
      await emailMessagesPage.sortByPrice();
      await emailMessagesPage.expectSortedByPriceDesc();
    });

    test('GATUM-855 Verify column sorting by Status', async ({ emailMessagesPage }) => {
      qase.id(855);

      await emailMessagesPage.sortByStatus();
      await emailMessagesPage.expectSortedByStatusAsc();
      await emailMessagesPage.sortByStatus();
      await emailMessagesPage.expectSortedByStatusDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-856 Verify search by Email', async ({ emailMessagesPage }) => {
      qase.id(856);
      const email = await emailMessagesPage.getFirstRowEmail();

      await emailMessagesPage.setEmail(email);
      await emailMessagesPage.clickSearch();
      await emailMessagesPage.expectEveryEmailContains(email);
    });

    test('GATUM-857 Verify search by Campaign', async ({ emailMessagesPage }) => {
      qase.id(857);
      const campaign = await emailMessagesPage.getFirstRowCampaign();

      await emailMessagesPage.selectCampaign(campaign);
      await emailMessagesPage.clickSearch();
      await emailMessagesPage.expectEveryCampaignEquals(campaign);
    });

    test('GATUM-858 Verify search by Status', async ({ emailMessagesPage }) => {
      qase.id(858);
      const status = await emailMessagesPage.getFirstRowStatus();

      await emailMessagesPage.selectStatus(status);
      await emailMessagesPage.clickSearch();
      await emailMessagesPage.expectEveryStatusEquals(status);
    });

    test('GATUM-859 Verify Reset clears filters and restores records', async ({
      emailMessagesPage,
    }) => {
      qase.id(859);
      const initialRowsCount = await emailMessagesPage.getRowsCount();
      const email = await emailMessagesPage.getFirstRowEmail();

      await emailMessagesPage.setEmail(email);
      await emailMessagesPage.clickSearch();
      await emailMessagesPage.expectEveryEmailContains(email);
      await emailMessagesPage.waitForTableLoaded();

      await emailMessagesPage.clickReset();
      await emailMessagesPage.expectFiltersCleared();
      await emailMessagesPage.expectRowsCountAtLeast(initialRowsCount);
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-860 Verify table pagination state', async ({ emailMessagesPage }) => {
      qase.id(860);

      await emailMessagesPage.verifyPagination();
    });
  });

  test.describe('Actions', () => {
    test('GATUM-861 Verify row selection', async ({ emailMessagesPage }) => {
      qase.id(861);

      await emailMessagesPage.selectAndClearFirstRow();
    });
  });
});
