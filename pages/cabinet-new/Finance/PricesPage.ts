import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class PricesPage extends BasePage {
  // ====== ROOTS ======
  readonly contentRoot: Locator;
  readonly filtersPanel: Locator;

  // ====== FILTER FIELDS ======
  readonly directionSelect: Locator;
  readonly smsTypeSelect: Locator;

  // ====== FILTER BUTTONS ======
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // ====== PAGINATION ======
  readonly pageReport: Locator;

  // ====== COLUMN INDEXES (0-based in BasePage helpers, 1-based in page display) ======
  private readonly tableColumns = {
    destination: 1,
    billing: 2,
    smsType: 3,
    price: 4,
    features: 5,
  } as const;
  private readonly tableSortColumns = {
    destination: 0,
    billing: 1,
    smsType: 2,
    price: 3,
    features: 4,
  } as const;

  constructor(page: Page) {
    super(page);
    this.contentRoot = this.getByDataTest('prices-page');
    this.filtersPanel = this.getByDataTest('prices-filters');

    this.directionSelect = this.getByDataTest('prices-direction-select');
    this.smsTypeSelect = this.getByDataTest('prices-sms-type-select');

    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');

    this.tableRoot = this.getByDataTest('prices-table-root');
    this.tableBody = this.getByDataTest('prices-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.pageReport = this.getByDataTest('prices-table-page-report');
  }

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/finance/prices`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.contentRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
    await expect(this.filtersPanel).toBeVisible();
  }

  // ====== SORTING ======

  async sortByDestination(): Promise<void> {
    await this.tableRoot.locator('[data-test="prices-destination-column"]').click();
    await this.waitIdle();
  }

  private async getDestinationMccValues(): Promise<number[]> {
    const raw = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.destination);
    return raw.map((text: string) => {
      const match = text.match(/\[MCC=(\d+)\]/);
      return match ? parseInt(match[1], 10) : 0;
    });
  }

  async expectSortedByDestinationAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getDestinationMccValues();
          const sorted = [...values].sort((a, b) => a - b);
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByDestinationDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getDestinationMccValues();
          const sorted = [...values].sort((a, b) => b - a);
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async sortByBilling(): Promise<void> {
    await this.tableRoot.locator('[data-test="prices-billing-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByBillingAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.billing, 'asc');
  }

  async expectSortedByBillingDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.billing, 'desc');
  }

  async sortByPrice(): Promise<void> {
    await this.tableRoot.locator('[data-test="prices-price-column"]').click();
    await this.waitIdle();
  }

  async expectSortedByPriceAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.price, 'asc');
  }

  async expectSortedByPriceDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.price, 'desc');
  }

  // ====== FILTERING ======

  async selectDirection(direction: string): Promise<void> {
    await this.directionSelect.click();
    const overlay = this.page.locator('.p-multiselect-overlay');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('.p-multiselect-filter').fill(direction);
    await overlay.locator('[role="option"]').first().waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]').first().click();
  }

  async selectSmsType(type: string): Promise<void> {
    await this.smsTypeSelect.click();
    await this.page.waitForSelector('.p-multiselect-overlay');
    await this.page
      .locator('.p-multiselect-overlay [role="option"]', { hasText: type })
      .first()
      .click();
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
    await this.waitIdle();
  }

  async clickReset(): Promise<void> {
    await this.resetButton.click();
    await this.waitIdle();
  }

  // ====== DATA ACCESS ======

  async getFirstRowDestination(): Promise<string> {
    const firstRow = this.tableRows.first();
    const text = await firstRow
      .locator('td')
      .nth(this.tableColumns.destination - 1)
      .innerText();
    // Extract country name from "Country\n[MCC=###]" format
    return text.split('\n')[0].trim();
  }

  async getFirstRowPrice(): Promise<string> {
    const firstRow = this.tableRows.first();
    const priceCell = firstRow.locator('[data-test="prices-price-value"]');
    return priceCell.innerText();
  }

  async getFirstRowSmsType(): Promise<string> {
    const firstRow = this.tableRows.first();
    return firstRow
      .locator('td')
      .nth(this.tableColumns.smsType - 1)
      .innerText();
  }

  async getCellText(rowsLoc: Locator, row: number, col: number): Promise<string> {
    const rows = await rowsLoc.all();
    if (row >= rows.length) throw new Error(`Row ${row} out of bounds`);
    return rows[row]
      .locator('td')
      .nth(col - 1)
      .innerText();
  }

  // ====== STATE CHECKS ======

  async expectHasRows(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible();
  }

  async expectFilteredRows(): Promise<void> {
    await expect
      .poll(
        async () => {
          const rows = await this.tableRows.count();
          return rows > 0;
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async resetAndEnsureRows(): Promise<void> {
    await this.clickReset();
    await this.expectHasRows();
  }

  async getPriceByDirection(direction: string) {
    const row = this.page.locator('tr', { hasText: direction });
    const priceCell = row.locator('[data-test="prices-price-value"]');
    return priceCell.innerText();
  }
}
