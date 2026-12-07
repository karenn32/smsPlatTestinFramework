import { qase } from 'playwright-qase-reporter';
import { test, expect, buildBlackListPhones } from '../../../fixtures/blacklist-fixtures';
import { promises as fs } from 'fs';
import * as path from 'path';

test.describe('SMS / Blacklist @sms @blacklist', () => {
  test.beforeAll(async ({ seedBlacklist }) => {
    await seedBlacklist(buildBlackListPhones({ count: 55, commentPrefix: 'blacklist' }));
  });

  test.describe('Sorting', () => {
    test('GATUM-170 Verify column sorting by ID @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(170);

      await blacklistPage.expectHasRows();

      await blacklistPage.clickIdSort();
      await blacklistPage.expectSortedByIdAsc();

      await blacklistPage.clickIdSort();
      await blacklistPage.expectSortedByIdDesc();
    });

    test('GATUM-171 Verify column sorting by Phone @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(171);

      await blacklistPage.expectHasRows();

      await blacklistPage.clickPhoneSort();
      await blacklistPage.expectSortedByPhoneAsc();

      await blacklistPage.clickPhoneSort();
      await blacklistPage.expectSortedByPhoneDesc();
    });

    test('GATUM-172 Verify column sorting by How to @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(172);

      await blacklistPage.expectHasRows();

      await blacklistPage.clickCommentSort();
      await blacklistPage.expectSortedByCommentAsc();

      await blacklistPage.clickCommentSort();
      await blacklistPage.expectSortedByCommentDesc();
    });

    test('GATUM-176 Verify column sorting by Post time @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(176);

      await blacklistPage.expectHasRows();

      await blacklistPage.clickCreatedAtSort();
      await blacklistPage.expectSortedByCreatedAtAsc();

      await blacklistPage.clickCreatedAtSort();
      await blacklistPage.expectSortedByCreatedAtDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-173 Verify search by ID @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(173);

      await blacklistPage.expectHasRows();

      const targetId = await blacklistPage.getRowIdByIndex(0);

      await blacklistPage.setId(targetId);
      await blacklistPage.clickSearch();

      await expect(blacklistPage.tableRows).toHaveCount(1);
      await expect
        .poll(async () => blacklistPage.getRowIdByIndex(0), { timeout: 10_000 })
        .toBe(targetId);
    });

    test('GATUM-177 Verify search by Phone @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(177);

      await blacklistPage.expectHasRows();

      const targetPhone = await blacklistPage.getRowPhoneByIndex(0);

      await blacklistPage.setPhone(targetPhone);
      await blacklistPage.clickSearch();

      await expect(blacklistPage.tableRows).toHaveCount(1);
      const phoneCell = await blacklistPage.getRowPhoneByIndex(0);
      expect(phoneCell).toContain(targetPhone);
    });

    test('GATUM-178 Verify search by How to @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(178);

      await blacklistPage.expectHasRows();

      const targetComment = await blacklistPage.getRowCommentByIndex(0);

      await blacklistPage.setComment(targetComment);
      await blacklistPage.clickSearch();

      await expect(blacklistPage.tableRows).toHaveCount(1);
      const commentCell = await blacklistPage.getRowCommentByIndex(0);
      expect(commentCell.toLowerCase()).toContain(targetComment.toLowerCase());
    });

    test('GATUM-175 Clear filter button @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(175);

      await blacklistPage.expectHasRows();

      const targetPhone = await blacklistPage.getRowPhoneByIndex(0);

      await blacklistPage.setPhone(targetPhone);
      await blacklistPage.clickSearch();

      await expect(blacklistPage.tableRows).toHaveCount(1);

      await blacklistPage.clickReset();
      await blacklistPage.expectFiltersCleared();

      await expect
        .poll(async () => blacklistPage.tableRows.count(), { timeout: 10_000 })
        .toBeGreaterThan(1);
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-174 Verify table pagination @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(174);

      await blacklistPage.expectHasRows();

      await blacklistPage.setRowsPerPage('20');

      await expect
        .poll(async () => blacklistPage.paginatorPageButtons.count(), { timeout: 10_000 })
        .toBeGreaterThanOrEqual(2);

      const firstRowIdBefore = await blacklistPage.getRowIdByIndex(0);
      await blacklistPage.expectActivePage(1);

      await blacklistPage.goToNextPage();
      await blacklistPage.expectActivePage(2);

      const firstRowIdAfter = await blacklistPage.getRowIdByIndex(0);
      expect(firstRowIdAfter).not.toEqual(firstRowIdBefore);
    });
  });

  test.describe('Actions', () => {
    test('GATUM-181 Export XLSX @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(181);

      await blacklistPage.expectHasRows();

      const downloadDir = path.join(process.cwd(), 'test-results', 'downloads');
      await fs.mkdir(downloadDir, { recursive: true });

      const downloadPromise = blacklistPage.page.waitForEvent('download');
      await blacklistPage.clickExport();
      const download = await downloadPromise;

      const filename = download.suggestedFilename() ?? 'blacklist.xlsx';
      expect(filename.toLowerCase()).toMatch(/\.xlsx$/);

      const savePath = path.join(downloadDir, filename);
      await download.saveAs(savePath);

      const buf = await fs.readFile(savePath);
      expect(buf.length).toBeGreaterThan(0);
      expect(buf[0]).toBe(0x50); // 'P'
      expect(buf[1]).toBe(0x4b); // 'K'
      expect(buf[2]).toBe(0x03);
      expect(buf[3]).toBe(0x04);
    });

    test('GATUM-179 Delete selected @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(179);

      await blacklistPage.expectHasRows();

      const firstRowPhone = await blacklistPage.getRowPhoneByIndex(0);

      await blacklistPage.toggleSelectRowByIndex(0);
      await blacklistPage.clickDeleteSelected();
      await blacklistPage.confirmDeleteIfNeeded();
      await blacklistPage.waitIdle();

      await expect
        .poll(async () => (await blacklistPage.tableBody.innerText()).includes(firstRowPhone), {
          timeout: 10_000,
        })
        .toBeFalsy();

      await blacklistPage.expectHasRows();
    });

    test('GATUM-180 Delete all @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(180);

      await blacklistPage.expectHasRows();

      await blacklistPage.clickDeleteAll();
      await blacklistPage.confirmDeleteIfNeeded();
      await blacklistPage.waitIdle();

      await blacklistPage.expectEmptyState();
    });

    test('GATUM-169 Verify empty state message @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(169);

      await blacklistPage.expectEmptyState();
    });

    test('GATUM-182 Bulk upload phones from file @sms @blacklist', async ({ blacklistPage }) => {
      qase.id(182);

      const filePath = path.join(process.cwd(), 'fixtures', 'files', 'blacklist_phones.csv');
      const phones = (await fs.readFile(filePath, 'utf8'))
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);

      await blacklistPage.openAddPhoneModal();
      await blacklistPage.expectBulkUploadNoFileLoaded();

      await blacklistPage.uploadBulkPhonesFile(filePath);
      await blacklistPage.submitAddPhones();

      await blacklistPage.expectHasRows();

      await expect
        .poll(async () => await blacklistPage.tableBody.innerText(), { timeout: 10_000 })
        .toEqual(expect.stringContaining(phones[0]));

      const tableText = await blacklistPage.tableBody.innerText();
      for (const phone of phones) {
        expect(tableText).toContain(phone);
      }
    });
  });
});
