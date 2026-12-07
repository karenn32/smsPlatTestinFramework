import { qase } from 'playwright-qase-reporter/playwright';
import { test } from '../../../fixtures/email-databases-fixtures';

test.describe('Email / Databases @email @email-databases', () => {
  test('GATUM-840 Verify Email Databases page accessibility', async ({ emailDatabasesPage }) => {
    qase.id(840);

    await emailDatabasesPage.expectLoaded();
    await emailDatabasesPage.expectHasRows();
    await emailDatabasesPage.expectPageReportMatches(/Showing\s+\d+-\d+\s+of\s+\d+/);
  });

  test('GATUM-841 Verify empty state for an unknown Name', async ({ emailDatabasesPage }) => {
    qase.id(841);

    await emailDatabasesPage.setName(`__UNKNOWN_EMAIL_DATABASE_${Date.now()}__`);
    await emailDatabasesPage.clickSearch();
    await emailDatabasesPage.expectEmptyState();
  });

  test.describe('Sorting', () => {
    test('GATUM-842 Verify column sorting by ID', async ({ emailDatabasesPage }) => {
      qase.id(842);

      await emailDatabasesPage.sortById();
      await emailDatabasesPage.expectSortedByIdAsc();
      await emailDatabasesPage.sortById();
      await emailDatabasesPage.expectSortedByIdDesc();
    });

    test('GATUM-843 Verify column sorting by Name', async ({ emailDatabasesPage }) => {
      qase.id(843);

      await emailDatabasesPage.sortByName();
      await emailDatabasesPage.expectSortedByNameAsc();
      await emailDatabasesPage.sortByName();
      await emailDatabasesPage.expectSortedByNameDesc();
    });

    test('GATUM-844 Verify column sorting by Congratulate on birthday', async ({
      emailDatabasesPage,
    }) => {
      qase.id(844);

      await emailDatabasesPage.sortByBirthday();
      await emailDatabasesPage.expectSortedByBirthdayAsc();
      await emailDatabasesPage.sortByBirthday();
      await emailDatabasesPage.expectSortedByBirthdayDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-845 Verify search by Name', async ({ emailDatabasesPage }) => {
      qase.id(845);
      const name = await emailDatabasesPage.getFirstRowName();

      await emailDatabasesPage.setName(name);
      await emailDatabasesPage.clickSearch();
      await emailDatabasesPage.expectEveryNameContains(name);
    });

    test('GATUM-846 Verify search by Phone', async ({
      emailDatabasesPage,
      existingEmailDatabaseRecord,
    }) => {
      qase.id(846);

      await emailDatabasesPage.setPhone(existingEmailDatabaseRecord.phone);
      await emailDatabasesPage.clickSearch();
      await emailDatabasesPage.expectOnlyRowName(existingEmailDatabaseRecord.databaseName);
    });

    test('GATUM-847 Verify search by Email', async ({
      emailDatabasesPage,
      existingEmailDatabaseRecord,
    }) => {
      qase.id(847);

      await emailDatabasesPage.setEmail(existingEmailDatabaseRecord.email);
      await emailDatabasesPage.clickSearch();
      await emailDatabasesPage.expectOnlyRowName(existingEmailDatabaseRecord.databaseName);
    });

    test('GATUM-848 Verify search by Congratulate on birthday', async ({ emailDatabasesPage }) => {
      qase.id(848);

      await emailDatabasesPage.selectBirthday('Yes');
      await emailDatabasesPage.clickSearch();
      await emailDatabasesPage.expectEveryBirthdayEquals('Yes');
    });

    test('GATUM-849 Verify Reset clears filters and restores records', async ({
      emailDatabasesPage,
      existingEmailDatabaseRecord,
    }) => {
      qase.id(849);
      const initialRowsCount = await emailDatabasesPage.getRowsCount();

      await emailDatabasesPage.setPhone(existingEmailDatabaseRecord.phone);
      await emailDatabasesPage.clickSearch();
      await emailDatabasesPage.expectOnlyRowName(existingEmailDatabaseRecord.databaseName);
      await emailDatabasesPage.waitForTableLoaded();

      await emailDatabasesPage.clickReset();
      await emailDatabasesPage.expectPhoneFilterCleared();
      await emailDatabasesPage.expectRowsCountAtLeast(initialRowsCount);
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-850 Verify table pagination state', async ({ emailDatabasesPage }) => {
      qase.id(850);

      await emailDatabasesPage.verifyPagination();
    });
  });

  test.describe('Actions', () => {
    test('GATUM-851 Verify row action menu options', async ({ emailDatabasesPage }) => {
      qase.id(851);

      await emailDatabasesPage.openFirstRowActionMenu();
      await emailDatabasesPage.expectFirstRowActionMenuOptionsVisible();
    });
  });
});
