import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-campaigns-fixtures';

test.describe('Email / Campaigns @email @email-campaigns', () => {
  test('GATUM-868 Verify Email Campaigns page accessibility', async ({ emailCampaignsPage }) => {
    qase.id(868);

    await emailCampaignsPage.expectLoaded();
    await emailCampaignsPage.expectHasRows();
    await emailCampaignsPage.expectPaginationState();
  });

  test.describe('Sorting', () => {
    test('GATUM-869 Verify column sorting by Sent', async ({ emailCampaignsPage }) => {
      qase.id(869);

      await emailCampaignsPage.sortBySent();
      await emailCampaignsPage.expectSortedBySentAsc();
      await emailCampaignsPage.sortBySent();
      await emailCampaignsPage.expectSortedBySentDesc();
    });

    test('GATUM-870 Verify column sorting by Total', async ({ emailCampaignsPage }) => {
      qase.id(870);

      await emailCampaignsPage.sortByTotal();
      await emailCampaignsPage.expectSortedByTotalAsc();
      await emailCampaignsPage.sortByTotal();
      await emailCampaignsPage.expectSortedByTotalDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-871 Verify search by Subject', async ({ emailCampaignsPage }) => {
      qase.id(871);
      const subject = await emailCampaignsPage.getFirstRowSubject();

      await emailCampaignsPage.setSubject(subject);
      await emailCampaignsPage.clickSearch();
      await emailCampaignsPage.expectEverySubjectContains(subject);
    });

    test('GATUM-872 Verify search by Status', async ({ emailCampaignsPage }) => {
      qase.id(872);
      const status = await emailCampaignsPage.getFirstSelectableStatus();

      await emailCampaignsPage.selectStatus(status);
      await emailCampaignsPage.clickSearch();
      await emailCampaignsPage.expectEveryStatusEquals(status);
    });

    test('GATUM-873 Verify Reset clears filters and restores records', async ({
      emailCampaignsPage,
    }) => {
      qase.id(873);
      const subject = await emailCampaignsPage.getFirstRowSubject();

      await emailCampaignsPage.setSubject(subject);
      await emailCampaignsPage.clickSearch();
      await emailCampaignsPage.expectEverySubjectContains(subject);
      await emailCampaignsPage.clickReset();
      await emailCampaignsPage.expectFiltersCleared();
      await emailCampaignsPage.expectHasRows();
    });
  });
});
