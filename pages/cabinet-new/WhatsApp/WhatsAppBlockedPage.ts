import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppBlockedPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly card: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly phoneFilter: Locator;
  readonly directionFilter: Locator;
  readonly errorFilter: Locator;
  readonly dateReceivedFilter: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  readonly phoneHeader: Locator;
  readonly errorHeader: Locator;
  readonly createdAtHeader: Locator;
  private readonly tableColumns = {
    phone: 3,
    createdAt: 4,
    error: 5,
  } as const;
  private readonly tableSortColumns = {
    phone: 2,
    createdAt: 3,
    error: 4,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.card = this.getByDataTest('whatsapp-blocked-card');
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.phoneFilter = this.getByDataTest('whatsapp-blocked-filter-phone');
    this.directionFilter = this.getByDataTest('whatsapp-blocked-filter-direction');
    this.errorFilter = this.getByDataTest('whatsapp-blocked-filter-error');
    this.dateReceivedFilter = this.getByDataTest('whatsapp-blocked-filter-date-receive');
    this.tableRoot = this.getByDataTest('whatsapp-blocked-table-root');
    this.tableBody = this.getByDataTest('whatsapp-blocked-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest('whatsapp-blocked-table-page-report').first();
    this.phoneHeader = this.getByDataTest('whatsapp-blocked-table-phone-header-sort-cell');
    this.errorHeader = this.getByDataTest('whatsapp-blocked-table-error-header-sort-cell');
    this.createdAtHeader = this.getByDataTest('whatsapp-blocked-table-created-at-header-sort-cell');
  }

  async open() {
    await test.step('Open WhatsApp Blocked page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/traffic/whatsapp-blocked`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Blocked page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Blocked');
      await expect(this.helpButton).toBeVisible();
      await expect(this.card).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.phoneFilter).toBeVisible();
      await expect(this.directionFilter).toBeVisible();
      await expect(this.errorFilter).toBeVisible();
      await expect(this.dateReceivedFilter).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async clickSearch() {
    await test.step('Search on WhatsApp Blocked page', async () => {
      await this.searchButton.click();
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset WhatsApp Blocked filters', async () => {
      await this.resetButton.click();
      await this.waitIdle();
    });
  }

  async setPhone(value: string) {
    await test.step('Set WhatsApp blocked phone filter', async () => {
      await this.phoneFilter.fill(value);
    });
  }

  async setError(value: string) {
    await test.step('Set WhatsApp blocked error filter', async () => {
      await this.errorFilter.fill(value);
    });
  }

  async selectDirection(direction: string) {
    await test.step('Select WhatsApp blocked direction filter', async () => {
      await this.directionFilter.locator('.p-multiselect').click();
      const overlay = this.page.locator('.p-multiselect-overlay');
      await overlay.waitFor({ state: 'visible' });
      await overlay.locator('.p-multiselect-filter').fill(direction);
      await overlay.locator('[role="option"]').first().waitFor({ state: 'visible' });
      await overlay.locator('[role="option"]').first().click();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp blocked rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp blocked page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowDirection(): Promise<string> {
    return test.step('Get first WhatsApp blocked row direction', async () => {
      return (
        await this.tableRows.first().locator('[data-test="direction-title"]').innerText()
      ).trim();
    });
  }

  async getFirstRowPhone(): Promise<string> {
    return test.step('Get first WhatsApp blocked row phone', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.phone);
    });
  }

  async getFirstRowError(): Promise<string> {
    return test.step('Get first WhatsApp blocked row error', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.error);
    });
  }

  async getFirstRowCreatedAt(): Promise<string> {
    return test.step('Get first WhatsApp blocked row date received', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.createdAt);
    });
  }

  async sortByPhone() {
    await test.step('Sort WhatsApp blocked table by phone', async () => {
      await this.phoneHeader.click();
      await this.waitIdle();
    });
  }

  async sortByError() {
    await test.step('Sort WhatsApp blocked table by error', async () => {
      await this.errorHeader.click();
      await this.waitIdle();
    });
  }

  async sortByCreatedAt() {
    await test.step('Sort WhatsApp blocked table by date received', async () => {
      await this.createdAtHeader.click();
      await this.waitIdle();
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp blocked summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.phoneFilter).toBeVisible();
      await expect(this.directionFilter).toBeVisible();
      await expect(this.errorFilter).toBeVisible();
      await expect(this.dateReceivedFilter).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
      expect(await this.getFirstRowDirection()).not.toBe('');
      expect(await this.getFirstRowPhone()).not.toBe('');
      expect(await this.getFirstRowError()).not.toBe('');
      expect(await this.getFirstRowCreatedAt()).toMatch(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/);
    });
  }

  async expectSortedByPhoneAsc() {
    await test.step('Expect WhatsApp blocked phone sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.phone
          );
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => {
            const a = BigInt(left);
            const b = BigInt(right);
            return a < b ? -1 : a > b ? 1 : 0;
          });
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPhoneDesc() {
    await test.step('Expect WhatsApp blocked phone sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.phone
          );
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => {
            const a = BigInt(left);
            const b = BigInt(right);
            return a < b ? 1 : a > b ? -1 : 0;
          });
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByErrorAsc() {
    await test.step('Expect WhatsApp blocked error sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.error
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByErrorDesc() {
    await test.step('Expect WhatsApp blocked error sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.error
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByCreatedAtAsc() {
    await test.step('Expect WhatsApp blocked date received sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.createdAt
          );
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByCreatedAtDesc() {
    await test.step('Expect WhatsApp blocked date received sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.createdAt
          );
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectPhoneSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp blocked search by phone works', async () => {
      const firstPhone = await this.getFirstRowPhone();
      const searchTerm = firstPhone.slice(0, Math.min(6, firstPhone.length));

      await this.clickReset();
      await this.setPhone(searchTerm);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getFirstRowPhone()).toContain(searchTerm);
    });
  }

  async expectErrorSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp blocked search by error works', async () => {
      const firstError = await this.getFirstRowError();
      const searchTerm = firstError.slice(0, Math.min(12, firstError.length));

      await this.clickReset();
      await this.setError(searchTerm);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowError()).toLowerCase()).toContain(searchTerm.toLowerCase());
    });
  }

  async expectDirectionSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp blocked search by direction works', async () => {
      const firstDirection = await this.getFirstRowDirection();

      await this.clickReset();
      await this.selectDirection(firstDirection);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowDirection()).toLowerCase()).toContain(
        firstDirection.toLowerCase()
      );
    });
  }
}
