import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-blocked-fixtures';

test.describe('Email / Blocked @email @email-blocked', () => {
  test('GATUM-874 Verify Email Blocked page accessibility', async ({ emailBlockedPage }) => {
    qase.id(874);

    await emailBlockedPage.expectLoaded();
    await emailBlockedPage.expectHasRows();
    await emailBlockedPage.expectPaginationState();
  });

  test('GATUM-875 Verify empty state for an unknown Email', async ({ emailBlockedPage }) => {
    qase.id(875);

    await emailBlockedPage.setEmail(`unknown-${Date.now()}@example.invalid`);
    await emailBlockedPage.clickSearch();
    await emailBlockedPage.expectEmptyState();
  });

  test.describe('Filtering', () => {
    test('GATUM-876 Verify search by Email', async ({ emailBlockedPage }) => {
      qase.id(876);
      const email = await emailBlockedPage.getFirstRowEmail();

      await emailBlockedPage.setEmail(email);
      await emailBlockedPage.clickSearch();
      await emailBlockedPage.expectEveryEmailContains(email);
    });

    test('GATUM-877 Verify search by Error', async ({ emailBlockedPage }) => {
      qase.id(877);
      const error = await emailBlockedPage.getFirstRowError();

      await emailBlockedPage.setError(error);
      await emailBlockedPage.clickSearch();
      await emailBlockedPage.expectEveryErrorContains(error);
    });

    test('GATUM-878 Verify Reset clears filters and restores records', async ({
      emailBlockedPage,
    }) => {
      qase.id(878);
      const email = await emailBlockedPage.getFirstRowEmail();

      await emailBlockedPage.setEmail(email);
      await emailBlockedPage.clickSearch();
      await emailBlockedPage.expectEveryEmailContains(email);
      await emailBlockedPage.clickReset();
      await emailBlockedPage.expectFiltersCleared();
      await emailBlockedPage.expectHasRows();
    });
  });
});
