import { test, expect } from '../../../fixtures/financial-report-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('Finance / Financial Report @finance @report', () => {
  test('GATUM-556 Verify page is accessible and loaded', async ({ financialReportPage }) => {
    qase.id(556);
    await financialReportPage.expectLoaded();
    await expect(financialReportPage.tableRoot).toBeVisible();
  });

  test.describe('Sorting', () => {
    test('GATUM-557 Verify sorting by ID', async ({ financialReportPage }) => {
      qase.id(557);
      await financialReportPage.expectHasRows();

      await financialReportPage.sortById();
      await financialReportPage.expectSortedByIdAsc();

      await financialReportPage.sortById();
      await financialReportPage.expectSortedByIdDesc();
    });

    test('GATUM-558 Verify sorting by Amount', async ({ financialReportPage }) => {
      qase.id(558);
      await financialReportPage.expectHasRows();

      await financialReportPage.sortByAmount();
      await financialReportPage.expectSortedByAmountAsc();

      await financialReportPage.sortByAmount();
      await financialReportPage.expectSortedByAmountDesc();
    });

    test('GATUM-559 Verify sorting by Method', async ({ financialReportPage }) => {
      qase.id(559);
      await financialReportPage.expectHasRows();

      await financialReportPage.sortByMethod();
      await financialReportPage.expectSortedByMethodAsc();

      await financialReportPage.sortByMethod();
      await financialReportPage.expectSortedByMethodDesc();
    });

    test('GATUM-560 Verify sorting by Pay Date', async ({ financialReportPage }) => {
      qase.id(560);
      await financialReportPage.expectHasRows();

      await financialReportPage.sortByPayDate();
      await financialReportPage.expectSortedByPayDateAsc();

      await financialReportPage.sortByPayDate();
      await financialReportPage.expectSortedByPayDateDesc();
    });

    test('GATUM-561 Verify sorting by Created', async ({ financialReportPage }) => {
      qase.id(561);
      await financialReportPage.expectHasRows();

      await financialReportPage.sortByCreated();
      await financialReportPage.expectSortedByCreatedAsc();

      await financialReportPage.sortByCreated();
      await financialReportPage.expectSortedByCreatedDesc();
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-562 Verify pagination report text', async ({ financialReportPage }) => {
      qase.id(562);
      const report = await financialReportPage.pageReport.innerText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });

    test('GATUM-563 Verify navigation to page 2', async ({ financialReportPage }) => {
      qase.id(563);
      await financialReportPage.expectHasRows();
      await financialReportPage.expectActivePage(1);

      await financialReportPage.goToPage(2);
      await financialReportPage.expectActivePage(2);
      await financialReportPage.expectHasRows();

      const report = await financialReportPage.pageReport.innerText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });
  });
});
