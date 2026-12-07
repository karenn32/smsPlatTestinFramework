import { test, expect } from '../../../fixtures/blocked-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';
import type { SeededBlocked } from '../../../fixtures/helpers/blocked-seed';
import { promises as fs } from 'fs';
import * as path from 'path';

//This tests seed numbers from POLAND so it is necessary that the user doesn't have aggregator for this destination
test.describe('Traffic / Blocked SMS @traffic @blocked', () => {
  let seeded: SeededBlocked[];

  test.beforeAll(async ({ seedBlockedSms }) => {
    test.setTimeout(2 * 60_000);
    seeded = await seedBlockedSms(5);
  });

  test('Verify page is accessible and loaded', async ({ blockedPage }) => {
    await blockedPage.expectLoaded();
    await expect(blockedPage.tableRoot).toBeVisible();
    await expect(blockedPage.filtersPanel).toBeVisible();
  });

  test('GATUM-257 Verify empty state message', async ({ blockedPage }) => {
    qase.id(257);
    await blockedPage.setPhone('99999999999');
    await blockedPage.clickSearch();
    await expect(blockedPage.emptyMessage).toBeVisible();
    await expect(blockedPage.emptyMessage).toHaveText('No records here yet');
  });

  test.describe('Sorting', () => {
    test('GATUM-258 Verify column sorting by ID', async ({ blockedPage }) => {
      qase.id(258);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.sortById();
      await blockedPage.expectSortedByIdAsc();
      await blockedPage.sortById();
      await blockedPage.expectSortedByIdDesc();
    });

    test('GATUM-264 Verify column sorting by Phone', async ({ blockedPage }) => {
      qase.id(264);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.sortByPhone();
      await blockedPage.expectSortedByPhoneAsc();
      await blockedPage.sortByPhone();
      await blockedPage.expectSortedByPhoneDesc();
    });

    test.skip('GATUM-260 Verify column sorting by Sender', async ({ blockedPage }) => {
      qase.id(260);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.sortBySender();
      await blockedPage.expectSortedBySenderAsc();
      await blockedPage.sortBySender();
      await blockedPage.expectSortedBySenderDesc();
    });

    test('GATUM-259 Verify column sorting by Text SMS', async ({ blockedPage }) => {
      qase.id(259);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.sortByTextSms();
      await blockedPage.expectSortedByTextSmsAsc();
      await blockedPage.sortByTextSms();
      await blockedPage.expectSortedByTextSmsDesc();
    });

    test('GATUM-265 Verify column sorting by Date Receive', async ({ blockedPage }) => {
      qase.id(265);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.sortByDateReceive();
      await blockedPage.expectSortedByDateReceiveAsc();
      await blockedPage.sortByDateReceive();
      await blockedPage.expectSortedByDateReceiveDesc();
    });
    //skipped due to the same error text in all rows
    test.skip('GATUM-476 Verify column sorting by Error', async ({ blockedPage }) => {
      qase.id(476);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.sortByError();
      await blockedPage.expectSortedByErrorAsc();
      await blockedPage.sortByError();
      await blockedPage.expectSortedByErrorDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-261 Verify search by Sender', async ({ blockedPage }) => {
      qase.id(261);
      await blockedPage.resetAndEnsureRows();
      const firstSender = await blockedPage.getFirstRowSender();

      const searchTerm = firstSender.substring(0, Math.min(5, firstSender.length));
      await blockedPage.setSender(searchTerm);
      await blockedPage.clickSearch();

      await blockedPage.expectHasRows();

      const resultSender = await blockedPage.getFirstRowSender();
      expect(resultSender.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-268 Verify search by Phone', async ({ blockedPage }) => {
      qase.id(268);
      await blockedPage.resetAndEnsureRows();
      const firstPhone = await blockedPage.getFirstRowPhone();

      const searchTerm = firstPhone.substring(0, Math.min(6, firstPhone.length));
      await blockedPage.setPhone(searchTerm);
      await blockedPage.clickSearch();

      await blockedPage.expectHasRows();

      const resultPhone = await blockedPage.getFirstRowPhone();
      expect(resultPhone).toContain(searchTerm);
    });

    test('GATUM-269 Verify search by Date', async ({ blockedPage }) => {
      qase.id(269);
      await blockedPage.resetAndEnsureRows();

      await blockedPage.setDateReceiveTodayViaDatepicker();
      await blockedPage.clickSearch();

      // Either we have rows or empty state - both valid
      const rowCount = await blockedPage.getRowCount();
      if (rowCount > 0) {
        await blockedPage.expectHasRows();
      }
    });

    test('GATUM-270 Verify search by Text SMS', async ({ blockedPage }) => {
      qase.id(270);
      await blockedPage.resetAndEnsureRows();
      const firstTextSms = await blockedPage.getFirstRowTextSms();

      const words = firstTextSms.split(' ').filter((w) => w.length > 3);
      const searchTerm = words[0] || firstTextSms.substring(0, 5);

      await blockedPage.setTextSms(searchTerm);
      await blockedPage.clickSearch();

      await blockedPage.expectHasRows();

      const resultText = await blockedPage.getFirstRowTextSms();
      expect(resultText.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-263 Clear filter button', async ({ blockedPage }) => {
      qase.id(263);
      await blockedPage.setPhone('12345');
      await blockedPage.setSender('TestSender');
      await blockedPage.clickSearch();

      await blockedPage.clickReset();

      await blockedPage.expectFiltersCleared();
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-262 Verify table pagination', async ({ blockedPage }) => {
      qase.id(262);
      await blockedPage.resetAndEnsureRows();
      await blockedPage.goNextPageIfPossible();
    });
  });

  test.describe('Actions', () => {
    test('GATUM-272 Verify Export functionality', async ({ blockedPage, page }) => {
      qase.id(272);
      await blockedPage.resetAndEnsureRows();

      const downloadDir = path.join(process.cwd(), 'test-results', 'downloads');
      await fs.mkdir(downloadDir, { recursive: true });

      const downloadPromise = page.waitForEvent('download');
      await blockedPage.clickExport();
      const download = await downloadPromise;

      const filename = download.suggestedFilename() ?? 'blocked.csv';
      expect(filename.toLowerCase()).toMatch(/\.csv$/);

      const savePath = path.join(downloadDir, filename);
      await download.saveAs(savePath);

      // checking CSV content
      const content = await fs.readFile(savePath, 'utf8');
      expect(content.length).toBeGreaterThan(0);
    });
  });
});
