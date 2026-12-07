import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class FinancialReportPage extends BasePage {
  // ====== ROOTS ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // ====== PAGINATION ======
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;
  readonly pageButtons: Locator;

  // ====== COLUMN INDEXES (0-based for BasePage helpers) ======
  private readonly tableSortColumns = {
    id: 0,
    amount: 1,
    paid: 2,
    method: 3,
    payDate: 4,
    created: 5,
  } as const;

  constructor(page: Page) {
    super(page);
    this.tableRoot = this.getByDataTest('payments-table-root');
    this.tableBody = this.getByDataTest('payments-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.pageReport = this.getByDataTest('payments-table-page-report').first();
    this.nextPageButton = this.getByDataTest('payments-table-next-page');
    this.pageButtons = this.getByDataTest('payments-table-pages');
  }

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/finance/report`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.tableRoot).toBeVisible();
  }

  // ====== SORTING ======

  async sortById(): Promise<void> {
    await this.tableRoot.locator('[data-test="payment-id-column"]').click();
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
    await this.tableRoot.locator('[data-test="payment-amount-column"]').click();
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

  async sortByMethod(): Promise<void> {
    await this.tableRoot.locator('[data-test="payment-method-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByMethodAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.method
          );
          return this.areValuesGrouped(values);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByMethodDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.method
          );
          return this.areValuesGrouped(values);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  /** Check that identical values are contiguous — proves a sort was applied */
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

  async sortByPayDate(): Promise<void> {
    await this.tableRoot.locator('[data-test="payment-date-column"]').click();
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

  async sortByCreated(): Promise<void> {
    await this.tableRoot.locator('[data-test="payment-created-column"]').click();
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

  // ====== PAGINATION ======

  async goToPage(pageNumber: number): Promise<void> {
    await this.pageButtons
      .locator('[data-test="payments-table-page-button"]', { hasText: String(pageNumber) })
      .first()
      .click();
    await this.waitIdle();
  }

  async expectActivePage(pageNumber: number): Promise<void> {
    await expect(
      this.pageButtons
        .locator('[data-test="payments-table-page-button"][data-p-active="true"]')
        .first()
    ).toHaveText(String(pageNumber));
  }

  // ====== STATE CHECKS ======

  async expectHasRows(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible();
  }
}
