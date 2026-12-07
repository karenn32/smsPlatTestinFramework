import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-scheduled-fixtures';

test.describe('Email / Scheduled @email @email-scheduled', () => {
  test('GATUM-829 Verify Email Scheduled page accessibility', async ({ emailScheduledPage }) => {
    qase.id(829);

    await emailScheduledPage.expectLoaded();
    await emailScheduledPage.expectHasRows();
    await emailScheduledPage.expectPageReportMatches(/Showing\s+\d+-\d+\s+of\s+\d+/);
  });

  test('GATUM-830 Verify empty state for an unknown ID', async ({ emailScheduledPage }) => {
    qase.id(830);

    await emailScheduledPage.setId('999999999999999');
    await emailScheduledPage.clickSearch();
    await emailScheduledPage.expectEmptyState();
  });

  test.describe('Sorting', () => {
    test('GATUM-831 Verify column sorting by ID', async ({ emailScheduledPage }) => {
      qase.id(831);

      await emailScheduledPage.sortById();
      await emailScheduledPage.expectSortedByIdAsc();
      await emailScheduledPage.sortById();
      await emailScheduledPage.expectSortedByIdDesc();
    });

    test('GATUM-832 Verify column sorting by Scheduled Time', async ({ emailScheduledPage }) => {
      qase.id(832);

      await emailScheduledPage.sortByScheduledTime();
      await emailScheduledPage.expectSortedByScheduledTimeAsc();
      await emailScheduledPage.sortByScheduledTime();
      await emailScheduledPage.expectSortedByScheduledTimeDesc();
    });

    test('GATUM-833 Verify column sorting by Created', async ({ emailScheduledPage }) => {
      qase.id(833);

      await emailScheduledPage.sortByCreated();
      await emailScheduledPage.expectSortedByCreatedAsc();
      await emailScheduledPage.sortByCreated();
      await emailScheduledPage.expectSortedByCreatedDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-834 Verify search by ID', async ({ emailScheduledPage }) => {
      qase.id(834);
      const id = await emailScheduledPage.getFirstRowId();

      await emailScheduledPage.setId(id);
      await emailScheduledPage.clickSearch();
      await emailScheduledPage.expectOnlyId(id);
    });

    test('GATUM-835 Verify search by Campaign', async ({ emailScheduledPage }) => {
      qase.id(835);
      const campaign = await emailScheduledPage.getFirstRowCampaign();

      await emailScheduledPage.selectCampaign(campaign);
      await emailScheduledPage.clickSearch();
      await emailScheduledPage.expectEveryCampaignEquals(campaign);
    });

    test('GATUM-836 Verify search by Email', async ({ emailScheduledPage }) => {
      qase.id(836);
      const email = await emailScheduledPage.getFirstRowEmail();

      await emailScheduledPage.setEmail(email);
      await emailScheduledPage.clickSearch();
      await emailScheduledPage.expectEveryEmailContains(email);
    });

    test('GATUM-837 Verify search by Scheduled date range', async ({ emailScheduledPage }) => {
      qase.id(837);
      const scheduled = await emailScheduledPage.getFirstRowScheduledData();

      await emailScheduledPage.selectScheduledDateRangeThrough(scheduled.date);
      await emailScheduledPage.clickSearch();
      await emailScheduledPage.expectRowIdVisible(scheduled.id);
    });

    test('GATUM-838 Verify Reset clears filters and restores records', async ({
      emailScheduledPage,
    }) => {
      qase.id(838);
      const email = await emailScheduledPage.getFirstRowEmail();

      await emailScheduledPage.setEmail(email);
      await emailScheduledPage.clickSearch();
      await emailScheduledPage.expectEveryEmailContains(email);
      await emailScheduledPage.clickReset();
      await emailScheduledPage.expectFiltersCleared();
      await emailScheduledPage.expectHasRows();
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-839 Verify navigation to the next page', async ({ emailScheduledPage }) => {
      qase.id(839);
      const firstPageReport = await emailScheduledPage.getPageReport();

      await emailScheduledPage.goToNextPage();
      await emailScheduledPage.expectPageReportChanged(firstPageReport);
      await emailScheduledPage.expectHasRows();
    });
  });
});
