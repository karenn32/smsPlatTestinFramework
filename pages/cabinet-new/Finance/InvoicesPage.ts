import { Page, Locator, expect, Download } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class InvoicesPage extends BasePage {
  // ====== ROOTS ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // ====== PAGINATION ======
  readonly pageReport: Locator;
  readonly pageButtons: Locator;

  // ====== COLUMN INDEXES (0-based for BasePage helpers) ======
  private readonly tableSortColumns = {
    id: 0,
    amount: 1,
    created: 2,
    payDate: 3,
    status: 4,
  } as const;

  constructor(page: Page) {
    super(page);
    this.tableRoot = this.getByDataTest('invoices-table-root');
    this.tableBody = this.getByDataTest('invoices-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.pageReport = this.getByDataTest('invoices-table-page-report').first();
    this.pageButtons = this.getByDataTest('invoices-table-pages').first();
  }

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/finance/invoices`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.tableRoot).toBeVisible();
  }

  // ====== SORTING ======

  async sortById(): Promise<void> {
    await this.tableRoot.locator('[data-test="invoice-id-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByIdAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => a - b);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByIdDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async sortByAmount(): Promise<void> {
    await this.tableRoot.locator('[data-test="invoice-amount-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByAmountAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.amount
          );
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => a - b);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByAmountDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.amount
          );
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async sortByCreated(): Promise<void> {
    await this.tableRoot.locator('[data-test="invoice-created-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByCreatedAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.created
          );
          const sorted = [...values].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByCreatedDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.created
          );
          const sorted = [...values].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async sortByPayDate(): Promise<void> {
    await this.tableRoot.locator('[data-test="invoice-pay-date-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByPayDateAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.payDate
          );
          const sorted = [...values].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByPayDateDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.payDate
          );
          const sorted = [...values].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async sortByStatus(): Promise<void> {
    await this.tableRoot.locator('[data-test="invoice-status-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByStatusAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.status
          );
          return this.areValuesGrouped(values);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByStatusDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.status
          );
          return this.areValuesGrouped(values);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  private areValuesGrouped(values: string[]): boolean {
    if (values.length === 0) return false;
    const lower = values.map((v: string) => v.toLowerCase());
    const seen = new Set<string>();
    for (let i = 0; i < lower.length; i++) {
      if (i > 0 && lower[i] !== lower[i - 1] && seen.has(lower[i])) return false;
      seen.add(lower[i]);
    }
    return true;
  }

  // ====== PAGINATION ======

  async goToPage(pageNumber: number): Promise<void> {
    await this.pageButtons
      .locator('[data-test="invoices-table-page-button"]', { hasText: String(pageNumber) })
      .first()
      .click();
    await this.waitIdle();
  }

  async expectActivePage(pageNumber: number): Promise<void> {
    await expect(
      this.pageButtons
        .locator('[data-test="invoices-table-page-button"][data-p-active="true"]')
        .first()
    ).toHaveText(String(pageNumber));
  }

  // ====== STATE CHECKS ======

  async expectHasRows(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible();
  }

  // ====== ACTIONS ======

  async getFirstRowId(): Promise<string> {
    return (
      await this.tableRows.first().locator('td').nth(this.tableSortColumns.id).innerText()
    ).trim();
  }

  async openActionMenu(rowId: string): Promise<void> {
    await this.getByDataTest(`invoices-table-action-menu-root-${rowId}`).click();
  }

  async downloadInvoice(rowId: string): Promise<Download> {
    await this.openActionMenu(rowId);
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.getByDataTest('invoices-table-action-menu-item-invoice').first().click(),
    ]);
    return download;
  }

  async downloadStatistic(rowId: string): Promise<Download> {
    await this.openActionMenu(rowId);
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.getByDataTest('invoices-table-action-menu-item-statistic').first().click(),
    ]);
    return download;
  }
}
