import { test, expect } from '../../../fixtures/incoming-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

test.beforeAll(async ({ mysqlExecSqlFile }) => {
  test.setTimeout(60_000);
  await mysqlExecSqlFile('sql/incoming_dump.sql');
});

test.describe('Traffic / Incoming @traffic @incoming', () => {
  test('GATUM-507 Verify page is accessible and loaded', async ({ incomingPage }) => {
    qase.id(507);
    await incomingPage.expectLoaded();
    await expect(incomingPage.tableRoot).toBeVisible();
    await expect(incomingPage.filtersPanel).toBeVisible();
  });

  test.describe('Sorting', () => {
    test('GATUM-508 Verify column sorting by ID', async ({ incomingPage }) => {
      qase.id(508);
      await incomingPage.resetAndEnsureRows();
      await incomingPage.sortById();
      await incomingPage.expectSortedByIdAsc();
      await incomingPage.sortById();
      await incomingPage.expectSortedByIdDesc();
    });

    test('GATUM-509 Verify column sorting by Sender', async ({ incomingPage }) => {
      qase.id(509);
      await incomingPage.resetAndEnsureRows();
      await incomingPage.sortBySender();
      await incomingPage.expectSortedBySenderAsc();
      await incomingPage.sortBySender();
      await incomingPage.expectSortedBySenderDesc();
    });

    test('GATUM-510 Verify column sorting by Text SMS', async ({ incomingPage }) => {
      qase.id(510);
      await incomingPage.resetAndEnsureRows();
      await incomingPage.sortByTextSms();
      await incomingPage.expectSortedByTextSmsAsc();
      await incomingPage.sortByTextSms();
      await incomingPage.expectSortedByTextSmsDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-511 Verify search by ID', async ({ incomingPage }) => {
      qase.id(511);
      await incomingPage.resetAndEnsureRows();
      const firstId = await incomingPage.getFirstRowId();

      await incomingPage.setIdSms(firstId);
      await incomingPage.clickSearch();

      await incomingPage.expectHasRows();

      const resultId = await incomingPage.getFirstRowId();
      expect(resultId).toContain(firstId);
    });

    test('GATUM-512 Verify search by Sender', async ({ incomingPage }) => {
      qase.id(512);
      await incomingPage.resetAndEnsureRows();
      const firstSender = await incomingPage.getFirstRowSender();

      const searchTerm = firstSender.substring(0, Math.min(5, firstSender.length));
      await incomingPage.setSender(searchTerm);
      await incomingPage.clickSearch();

      await incomingPage.expectHasRows();

      const resultSender = await incomingPage.getFirstRowSender();
      expect(resultSender.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-513 Verify search by Phone', async ({ incomingPage }) => {
      qase.id(513);
      await incomingPage.resetAndEnsureRows();
      const firstPhone = await incomingPage.getFirstRowPhone();

      const searchTerm = firstPhone.substring(0, Math.min(6, firstPhone.length));
      await incomingPage.setPhone(searchTerm);
      await incomingPage.clickSearch();

      await incomingPage.expectHasRows();

      const resultPhone = await incomingPage.getFirstRowPhone();
      expect(resultPhone).toContain(searchTerm);
    });

    test('GATUM-514 Verify search by Text SMS', async ({ incomingPage }) => {
      qase.id(514);
      await incomingPage.resetAndEnsureRows();
      const firstTextSms = await incomingPage.getFirstRowTextSms();

      const words = firstTextSms.split(' ').filter((w: string) => w.length > 3);
      const searchTerm = words[0] || firstTextSms.substring(0, 5);

      await incomingPage.setTextSms(searchTerm);
      await incomingPage.clickSearch();

      await incomingPage.expectHasRows();

      const resultText = await incomingPage.getFirstRowTextSms();
      expect(resultText.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-515 Clear filter button', async ({ incomingPage }) => {
      qase.id(515);
      await incomingPage.setIdSms('12345');
      await incomingPage.setSender('TestSender');
      await incomingPage.clickSearch();

      await incomingPage.clickReset();

      await incomingPage.expectFiltersCleared();
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-516 Verify table pagination', async ({ incomingPage }) => {
      qase.id(516);
      await incomingPage.resetAndEnsureRows();
      await incomingPage.goNextPageIfPossible();
    });
  });

  test.describe('Actions', () => {
    test('GATUM-517 Verify row selection', async ({ incomingPage }) => {
      qase.id(517);
      await incomingPage.resetAndEnsureRows();

      await incomingPage.selectRow(0);

      const checkbox = incomingPage.getRowCheckboxInput(0);
      await expect(checkbox).toBeChecked();
    });

    test('GATUM-518 Verify select all rows', async ({ incomingPage }) => {
      qase.id(518);
      await incomingPage.resetAndEnsureRows();

      await incomingPage.selectAllRows();

      await expect(incomingPage.tableHeaderCheckboxInput).toBeChecked();
    });

    test('GATUM-519 Verify Add to Address Book', async ({ incomingPage }) => {
      qase.id(519);
      await incomingPage.resetAndEnsureRows();

      await incomingPage.selectRow(0);

      await incomingPage.clickAddToAddressBook();

      await expect(incomingPage.addToAddressBookDialog).toBeVisible();
      await expect(incomingPage.databaseNameInput).toBeVisible();
      await expect(incomingPage.confirmAddToAddressBookButton).toBeVisible();
      await expect(incomingPage.cancelAddToAddressBookButton).toBeVisible();

      await incomingPage.addToExistingDatabase('baseTestForAuto');
      await incomingPage.expectSuccessFlashAlert();
    });

    test('GATUM-520 Verify Export functionality', async ({ incomingPage }) => {
      qase.id(520);
      await incomingPage.resetAndEnsureRows();

      await incomingPage.clickExport();

      await incomingPage.expectSuccessFlashAlert();
      await expect(incomingPage.flashAlertMessage).toContainText(
        'Successfully, to download the report, go to the menu item "Incoming SMS reports"'
      );
    });

    test('GATUM-521 Verify Delete Selected button visibility when row selected', async ({
      incomingPage,
    }) => {
      qase.id(521);
      await incomingPage.resetAndEnsureRows();

      await incomingPage.selectRow(0);

      await incomingPage.expectDeleteSelectedButtonVisible();
    });

    test('GATUM-522 Delete selected', async ({ incomingPage }) => {
      qase.id(522);

      await incomingPage.resetAndEnsureRows();

      await incomingPage.selectRow(0);

      await incomingPage.clickDeleteSelected();

      await incomingPage.confirmDeleteSelected();

      await incomingPage.expectSuccessFlashAlert();
    });
  });
});
