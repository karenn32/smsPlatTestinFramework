import { test, expect } from '../../../fixtures/invoices-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('Finance / Invoices @finance @invoices', () => {
  test('GATUM-694 Verify page is accessible and loaded', async ({ invoicesPage }) => {
    qase.id(694);
    await invoicesPage.expectLoaded();
    await expect(invoicesPage.tableRoot).toBeVisible();
  });

  test.describe('Sorting', () => {
    test('GATUM-695 Verify sorting by ID', async ({ invoicesPage }) => {
      qase.id(695);
      await invoicesPage.expectHasRows();

      await invoicesPage.sortById();
      await invoicesPage.expectSortedByIdAsc();

      await invoicesPage.sortById();
      await invoicesPage.expectSortedByIdDesc();
    });

    test('GATUM-696 Verify sorting by Amount', async ({ invoicesPage }) => {
      qase.id(696);
      await invoicesPage.expectHasRows();

      await invoicesPage.sortByAmount();
      await invoicesPage.expectSortedByAmountAsc();

      await invoicesPage.sortByAmount();
      await invoicesPage.expectSortedByAmountDesc();
    });

    test('GATUM-697 Verify sorting by Created', async ({ invoicesPage }) => {
      qase.id(697);
      await invoicesPage.expectHasRows();

      await invoicesPage.sortByCreated();
      await invoicesPage.expectSortedByCreatedAsc();

      await invoicesPage.sortByCreated();
      await invoicesPage.expectSortedByCreatedDesc();
    });

    test('GATUM-698 Verify sorting by Pay Date', async ({ invoicesPage }) => {
      qase.id(698);
      await invoicesPage.expectHasRows();

      await invoicesPage.sortByPayDate();
      await invoicesPage.expectSortedByPayDateAsc();

      await invoicesPage.sortByPayDate();
      await invoicesPage.expectSortedByPayDateDesc();
    });

    test('GATUM-699 Verify sorting by Status', async ({ invoicesPage }) => {
      qase.id(699);
      await invoicesPage.expectHasRows();

      await invoicesPage.sortByStatus();
      await invoicesPage.expectSortedByStatusAsc();

      await invoicesPage.sortByStatus();
      await invoicesPage.expectSortedByStatusDesc();
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-700 Verify pagination report text', async ({ invoicesPage }) => {
      qase.id(700);
      const report = await invoicesPage.pageReport.innerText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });
  });

  test.describe('Actions', () => {
    test('GATUM-701 Download Invoice PDF', async ({ invoicesPage }) => {
      qase.id(701);
      await invoicesPage.expectHasRows();
      const rowId = await invoicesPage.getFirstRowId();

      const download = await invoicesPage.downloadInvoice(rowId);
      const filename = download.suggestedFilename();
      expect(filename).toMatch(/\.pdf$/i);
    });

    test.skip('GATUM-702 Download Statistic DOCX', async ({ invoicesPage }) => {
      qase.id(702);
      await invoicesPage.expectHasRows();
      const rowId = await invoicesPage.getFirstRowId();

      const download = await invoicesPage.downloadStatistic(rowId);
      const filename = download.suggestedFilename();
      expect(filename).toMatch(/\.docx?$/i);
    });
  });
});
