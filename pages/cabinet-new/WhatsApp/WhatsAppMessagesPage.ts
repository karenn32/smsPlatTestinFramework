import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppMessagesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly pageReport: Locator;
  readonly businessPhoneHeader: Locator;
  readonly phoneHeader: Locator;
  readonly priceHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.tableRoot = this.getByDataTest('whatsapp-message-statistic-table-root');
    this.tableBody = this.getByDataTest('whatsapp-message-statistic-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.pageReport = this.getByDataTest('whatsapp-message-statistic-table-page-report').first();
    this.businessPhoneHeader = this.getByDataTest(
      'whatsapp-message-statistic-table-id_whatsapp_phone-header-sort-cell'
    );
    this.phoneHeader = this.getByDataTest(
      'whatsapp-message-statistic-table-phone-header-sort-cell'
    );
    this.priceHeader = this.getByDataTest(
      'whatsapp-message-statistic-table-price-header-sort-cell'
    );
  }

  async open() {
    await test.step('Open WhatsApp Messages page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/traffic/message`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Messages page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Messages');
      await expect(this.helpButton).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.pageReport).toBeVisible();
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp messages summary displayed', async () => {
      expect(await this.tableRows.count()).toBeGreaterThan(0);
      await expect(this.pageReport).toHaveText(/Showing\s+\d+-\d+\s+of\s+\d+/);
      await expect(this.tableRows.first().locator('td').nth(0)).toHaveText(/^\d+$/);
      await expect(this.tableRows.first().locator('td').nth(4)).toHaveText(/^\d+$/);
      await expect(this.tableRows.first().locator('td').nth(6)).not.toHaveText('');
      await expect(this.tableRows.first().locator('td').nth(10)).toHaveText(/€\s*\d+/);
    });
  }

  async sortByPhone() {
    await test.step('Sort WhatsApp messages by phone', async () => {
      await this.phoneHeader.click();
      await this.waitIdle();
    });
  }

  async sortByPrice() {
    await test.step('Sort WhatsApp messages by price', async () => {
      await this.priceHeader.click();
      await this.waitIdle();
    });
  }

  async expectSortedByPhone(direction: 'asc' | 'desc') {
    await test.step(`Expect WhatsApp messages phone sorting ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = (await this.getTableColumnValues(this.tableRows, 4)).map((value) =>
            BigInt(value.replace(/\D/g, ''))
          );
          const sorted = [...values].sort((left, right) => {
            if (left === right) return 0;
            return direction === 'asc' ? (left < right ? -1 : 1) : left > right ? -1 : 1;
          });
          return values.every((value, index) => value === sorted[index]);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPrice(direction: 'asc' | 'desc') {
    await test.step(`Expect WhatsApp messages price sorting ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = (await this.getTableColumnValues(this.tableRows, 10)).map((value) =>
            Number(value.replace(/[^\d.]/g, ''))
          );
          const sorted = [...values].sort((left, right) =>
            direction === 'asc' ? left - right : right - left
          );
          return JSON.stringify(values) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }
}
