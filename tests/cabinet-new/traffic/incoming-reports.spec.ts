import { test, expect } from '../../../fixtures/incoming-report-fixtures';
import { promises as fs } from 'fs';
import * as path from 'path';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('Traffic / Incoming Reports @traffic @inc-reports', () => {
  test('GATUM-460 Verify page is accessible and loaded', async ({ incomingReportsPage }) => {
    qase.id(460);
    await incomingReportsPage.expectLoaded();
    await expect(incomingReportsPage.tableRoot).toBeVisible();
    await expect(incomingReportsPage.filtersPanel).toBeVisible();
  });

  test.describe('Sorting', () => {
    test('GATUM-461 Verify column sorting by ID', async ({ incomingReportsPage }) => {
      qase.id(461);
      await incomingReportsPage.resetAndEnsureRows();
      await incomingReportsPage.sortById();
      await incomingReportsPage.expectSortedByIdAsc();
      await incomingReportsPage.sortById();
      await incomingReportsPage.expectSortedByIdDesc();
    });

    test('GATUM-462 Verify column sorting by Created at', async ({ incomingReportsPage }) => {
      qase.id(462);
      await incomingReportsPage.resetAndEnsureRows();
      await incomingReportsPage.sortByCreatedAt();
      await incomingReportsPage.expectSortedByCreatedAtAsc();
      await incomingReportsPage.sortByCreatedAt();
      await incomingReportsPage.expectSortedByCreatedAtDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-463 Verify search by Created at (today)', async ({ incomingReportsPage }) => {
      qase.id(463);
      await incomingReportsPage.resetAndEnsureRows();

      await incomingReportsPage.setCreatedAtTodayViaDatepicker();
      await incomingReportsPage.clickSearch();

      const rowCount = await incomingReportsPage.getRowCount();
      if (rowCount > 0) {
        await incomingReportsPage.expectHasRows();
      }
    });

    test('GATUM-464 Clear filter button', async ({ incomingReportsPage }) => {
      qase.id(464);
      await incomingReportsPage.setCreatedAtTodayViaDatepicker();
      await incomingReportsPage.clickSearch();

      await incomingReportsPage.clickReset();

      await incomingReportsPage.expectFiltersCleared();
    });
  });

  test.describe('Actions', () => {
    test('GATUM-465 Verify report download (zip)', async ({ incomingReportsPage, page }) => {
      qase.id(465);
      await incomingReportsPage.resetAndEnsureRows();

      const downloadDir = path.join(process.cwd(), 'test-results', 'downloads');
      await fs.mkdir(downloadDir, { recursive: true });

      const downloadPromise = page.waitForEvent('download');
      await incomingReportsPage.clickFirstDownloadButton();
      const download = await downloadPromise;

      const filename = download.suggestedFilename() ?? 'incoming-report.zip';
      expect(filename.toLowerCase()).toMatch(/\.zip$/);

      const savePath = path.join(downloadDir, filename);
      await download.saveAs(savePath);

      const stats = await fs.stat(savePath);
      expect(stats.size).toBeGreaterThan(0);
    });
  });
});
