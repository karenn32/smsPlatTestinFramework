import { test, expect } from '../../../fixtures/fulldata-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

import type { FulldataPage } from '../../../pages/cabinet-new/Traffic/FulldataPage';
import {
  seedFulldataAllViaApiFromBase,
  type FulldataSeed,
} from '../../../fixtures/helpers/fulldata-seed';

test.describe('Traffic / Full data @traffic @fulldata', () => {
  // This suite depends on a single seeded campaign; keep it deterministic.
  let fullDataPage: FulldataPage;

  // seeded dataset
  let seeded: FulldataSeed;

  test.beforeAll(async () => {
    // API-only: send from DB base via API, no browser needed.
    seeded = await seedFulldataAllViaApiFromBase({
      baseName: 'baseTestForAuto',
      minRowsAfterSend: 1,
    });
  });

  test.beforeEach(async ({ fulldataPage }) => {
    fullDataPage = fulldataPage;
  });

  async function getCellText(rowIndex: number, colIndex1Based: number): Promise<string> {
    return fullDataPage.getCellText(fullDataPage.tableRows, rowIndex, colIndex1Based);
  }

  test('GATUM-188 Verify sorting by ID', async () => {
    qase.id(188);
    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });
    await fullDataPage.sortById();
    await fullDataPage.expectSortedByIdAsc();
    await fullDataPage.sortById();
    await fullDataPage.expectSortedByIdDesc();
  });

  test.skip('GATUM-190 Verify sorting by Sender', async () => {
    qase.id(190);
    await fullDataPage.sortBySender();
    await fullDataPage.expectSortedBySenderAsc();
    await fullDataPage.sortBySender();
    await fullDataPage.expectSortedBySenderDesc();
  });

  test('GATUM-194 Verify sorting by Phone', async () => {
    qase.id(194);
    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });
    await fullDataPage.sortByPhone();
    await fullDataPage.expectSortedByPhoneAsc();
    await fullDataPage.sortByPhone();
    await fullDataPage.expectSortedByPhoneDesc();
  });

  test.skip('GATUM-196 Verify sorting by Text SMS', async () => {
    qase.id(196);
    await fullDataPage.sortByTextSms();
    await fullDataPage.expectSortedByTextSmsAsc();
    await fullDataPage.sortByTextSms();
    await fullDataPage.expectSortedByTextSmsDesc();
  });

  test('GATUM-191 Verify search by Sender', async () => {
    qase.id(191);
    await fullDataPage.applyCampaignFilterAndSearch(seeded.campaignName);
    const sender = await getCellText(0, 3);

    await fullDataPage.clickReset();
    await fullDataPage.setSender(sender);
    await fullDataPage.clickSearch();

    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });
    await expect(fullDataPage.tableBody).toContainText(sender);
  });

  test('GATUM-318 Verify search by ID', async () => {
    qase.id(318);

    await fullDataPage.applyCampaignFilterAndSearch(seeded.campaignName);
    const smsId = await getCellText(0, 1);
    expect(smsId).not.toBe('');

    await fullDataPage.clickReset();
    await fullDataPage.setIdState(smsId);
    await fullDataPage.clickSearch();

    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });

    const rowCount = await fullDataPage.tableRows.count();
    expect(rowCount).toBeGreaterThan(0);

    for (let i = 0; i < rowCount; i++) {
      const currentRowId = await getCellText(i, 1);
      expect(currentRowId, `Row ${i + 1} has unexpected ID after filtering`).toBe(smsId);
    }
  });

  test('GATUM-319 Verify search by Direction', async () => {
    qase.id(319);

    await fullDataPage.clickReset();
    await fullDataPage.selectDirection('Ukraine/Kyivstar[MCC=255, MNC=3]');
    await fullDataPage.clickSearch();

    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });

    const rowCount = await fullDataPage.tableRows.count();
    for (let i = 0; i < Math.min(rowCount, 20); i++) {
      const cell = fullDataPage.getRowByIndex(i).locator('td:nth-child(2)');
      await expect(cell).toContainText('Kyivstar');
    }
  });

  test('GATUM-199 Verify search by Campaign name', async () => {
    qase.id(199);
    await fullDataPage.applyCampaignFilterAndSearch(seeded.campaignName);
  });

  test('GATUM-200 Verify search by Phone', async () => {
    qase.id(200);
    await fullDataPage.clickReset();
    await fullDataPage.setPhone(seeded.phoneDigits);
    await fullDataPage.clickSearch();

    await expect
      .poll(async () => await fullDataPage.tableBody.innerText(), {
        timeout: 90_000,
        intervals: [1000, 2000, 3000, 5000],
      })
      .toContain(seeded.phoneDigits);

    await fullDataPage.expectHasRows(1);
  });

  test('GATUM-201 Verify search by Date', async () => {
    qase.id(201);
    await fullDataPage.applyCampaignFilterAndSearch(seeded.campaignName);

    // Get the sent date from the first row (format: "YYYY-MM-DD HH:mm" or similar)
    const sentTime = await getCellText(0, 5);
    const yyyyMmDd = sentTime.slice(0, 10);
    expect(yyyyMmDd).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    await fullDataPage.clickReset();
    await fullDataPage.setScheduledDateRange(`${yyyyMmDd} 00:00 - ${yyyyMmDd} 23:59`);
    await fullDataPage.clickSearch();

    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });
    await expect(fullDataPage.tableBody).toContainText(yyyyMmDd);
  });

  test('GATUM-202 Verify search by Database', async () => {
    qase.id(202);

    await fullDataPage.clickReset();
    await fullDataPage.selectDatabase(seeded.baseName);
    await fullDataPage.clickSearch();

    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });
  });

  test('GATUM-203 Verify search by State', async () => {
    qase.id(203);

    const state = await getCellText(0, 6);
    expect(state).not.toBe('');

    await fullDataPage.clickReset();
    await fullDataPage.selectStatus(state);
    await fullDataPage.clickSearch();

    await fullDataPage.waitForRows({ min: 1, timeoutMs: 90_000 });
    await expect(fullDataPage.tableBody).toContainText(state);
  });

  test('GATUM-192 Verify pagination', async () => {
    qase.id(192);
    await fullDataPage.expectHasRows(1);
    await expect(fullDataPage.paginatorRoot).toBeVisible();

    // Navigate to next page
    const firstId = await getCellText(0, 1);
    await fullDataPage.paginatorNextPage.click();
    await fullDataPage.waitForFullDataTableReload();

    const nextPageFirstId = await getCellText(0, 1);
    expect(nextPageFirstId).not.toBe(firstId);

    // Navigate to last page
    await fullDataPage.paginatorLastPage.click();
    await fullDataPage.waitForFullDataTableReload();

    await fullDataPage.expectHasRows(1);
    const lastPageFirstId = await getCellText(0, 1);
    expect(lastPageFirstId).not.toBe('');
  });

  test('GATUM-193 Verify clear filter button', async () => {
    qase.id(193);

    await fullDataPage.clickReset();
    await fullDataPage.setPhone(seeded.phoneDigits);
    await fullDataPage.setSender('Test');
    await fullDataPage.clickSearch();

    await fullDataPage.clickReset();
    await expect(fullDataPage.phoneInput).toHaveValue('');
    await expect(fullDataPage.senderInput).toHaveValue('');
  });

  test('GATUM-205 Verify export functionality', async ({ page }) => {
    qase.id(205);

    await fullDataPage.applyCampaignFilterAndSearch(seeded.campaignName);

    // Reload page to ensure data is loaded
    await fullDataPage.reloadAndWaitTable();
    await fullDataPage.expectHasRows(1);

    await fullDataPage.clickExport();
    await fullDataPage.expectExportSuccessToast();
  });
});
