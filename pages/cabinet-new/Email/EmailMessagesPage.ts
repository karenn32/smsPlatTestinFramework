import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class EmailMessagesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly emailInput: Locator;
  readonly campaignSelect: Locator;
  readonly statusSelect: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly emptyMessage: Locator;
  readonly priceHeader: Locator;
  readonly statusHeader: Locator;
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;

  private readonly tableColumns = {
    email: 3,
    campaign: 4,
    price: 5,
    status: 6,
  } as const;

  private readonly tableSortColumns = {
    email: 2,
    campaign: 3,
    price: 4,
    status: 5,
  } as const;

  private readonly listApiPath = '/cabinet/v1/email/statistic/message';

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('primitive-filters-fields');
    this.emailInput = this.getByDataTest('email-message-statistic-filters-email-input');
    this.campaignSelect = this.getByDataTest('email-message-statistic-filters-delivery-select');
    this.statusSelect = this.getByDataTest('email-message-statistic-filters-status');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.tableRoot = this.getByDataTest('email-message-statistic-table-root');
    this.tableBody = this.getByDataTest('email-message-statistic-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.emptyMessage = this.tableBody.locator('.p-datatable-empty-message');
    this.priceHeader = this.getByDataTest('email-message-statistic-table-price-header-cell');
    this.statusHeader = this.getByDataTest('email-message-statistic-table-status-header-cell');
    this.pageReport = this.getByDataTest('email-message-statistic-table-page-report').first();
    this.nextPageButton = this.getByDataTest('email-message-statistic-table-next-page').first();
  }

  async open() {
    await test.step('Open Email Messages page', async () => {
      await this.goto(`${webBaseUrl}/email/traffic/message`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Messages page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Email Messages');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.emailInput).toBeVisible();
      await expect(this.campaignSelect).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableBody).toBeVisible();
    });
  }

  async setEmail(value: string) {
    await test.step(`Set Email Messages email filter: ${value}`, async () => {
      await this.emailInput.fill(value);
    });
  }

  async selectCampaign(campaign: string) {
    await test.step(`Select Email Messages campaign: ${campaign}`, async () => {
      await this.campaignSelect.click();
      const overlay = this.page.locator('.p-multiselect-overlay');
      await expect(overlay).toBeVisible();
      await overlay.locator('.p-multiselect-filter').fill(campaign);
      const option = overlay.getByRole('option', { name: campaign, exact: true });
      await expect(option).toBeVisible();
      await option.click();
      await this.page.keyboard.press('Escape');
      await expect(this.campaignSelect.locator('.p-multiselect-label')).toContainText(campaign);
    });
  }

  async selectStatus(status: string) {
    await test.step(`Select Email Messages status: ${status}`, async () => {
      await this.statusSelect.click();
      const overlay = this.page.locator('.p-multiselect-overlay');
      await expect(overlay).toBeVisible();
      const filter = overlay.locator('.p-multiselect-filter');
      if (await filter.count()) {
        await filter.fill(status);
      }
      const option = overlay.getByRole('option', { name: status, exact: true });
      await expect(option).toBeVisible();
      await option.click();
      await this.page.keyboard.press('Escape');
      await expect(this.statusSelect.locator('.p-multiselect-label')).toContainText(status);
    });
  }

  async clickSearch() {
    await test.step('Search Email Messages', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitForTableLoaded();
    });
  }

  async clickReset() {
    await test.step('Reset Email Messages filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitForTableLoaded();
    });
  }

  async waitForTableLoaded() {
    await test.step('Wait for Email Messages table loaded', async () => {
      await expect(this.tableRoot).not.toHaveAttribute('data-p-loading', 'true');
      await expect(this.tableRoot.locator('.p-datatable-loading-overlay')).toBeHidden();
      await expect(this.searchButton).toBeEnabled();
      await expect(this.resetButton).toBeEnabled();
      await this.waitIdle();
    });
  }

  async sortByPrice() {
    await this.sortBy(this.priceHeader, 'Price');
  }

  async sortByStatus() {
    await this.sortBy(this.statusHeader, 'Status');
  }

  async expectSortedByPriceAsc() {
    await this.expectPriceSorted('asc');
  }

  async expectSortedByPriceDesc() {
    await this.expectPriceSorted('desc');
  }

  async expectSortedByStatusAsc() {
    await this.expectStatusSorted('asc');
  }

  async expectSortedByStatusDesc() {
    await this.expectStatusSorted('desc');
  }

  async getFirstRowEmail(): Promise<string> {
    return test.step('Get first Email Messages email', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.email);
    });
  }

  async getFirstRowCampaign(): Promise<string> {
    return test.step('Get first Email Messages campaign', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.campaign);
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first Email Messages status', async () => {
      const status = await this.getCellText(this.tableRows, 0, this.tableColumns.status);
      return `${status.charAt(0).toUpperCase()}${status.slice(1).toLowerCase()}`;
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get Email Messages rows count', async () => {
      return this.tableRows.count();
    });
  }

  async expectHasRows() {
    await test.step('Expect Email Messages rows displayed', async () => {
      await expect(this.tableRows.first()).toBeVisible();
    });
  }

  async expectTableState() {
    await test.step('Expect Email Messages rows or empty state displayed', async () => {
      if ((await this.tableRows.count()) > 0) {
        await expect(this.tableRows.first()).toBeVisible();
        await expect(this.pageReport).toHaveText(/Showing\s+\d+-\d+\s+of\s+\d+/);
        return;
      }
      await expect(this.emptyMessage).toContainText('No records here yet');
    });
  }

  async expectEmptyState() {
    await test.step('Expect Email Messages table empty state', async () => {
      await expect(this.emptyMessage).toBeVisible();
      await expect(this.tableRows).toHaveCount(0);
    });
  }

  async expectEveryEmailContains(email: string) {
    await this.expectEveryValue('email', email, 'contains');
  }

  async expectEveryCampaignEquals(campaign: string) {
    await this.expectEveryValue('campaign', campaign, 'equals');
  }

  async expectEveryStatusEquals(status: string) {
    await this.expectEveryValue('status', status.toLowerCase(), 'equals');
  }

  async expectFiltersCleared() {
    await test.step('Expect Email Messages filters cleared', async () => {
      await expect(this.emailInput).toHaveValue('');
      await expect(this.campaignSelect.locator('.p-multiselect-label')).toHaveText('Campaign');
      await expect(this.statusSelect.locator('.p-multiselect-label')).toHaveText('Status');
    });
  }

  async expectRowsCountAtLeast(expectedCount: number) {
    await test.step(`Expect at least ${expectedCount} Email Messages rows`, async () => {
      await expect.poll(async () => this.tableRows.count()).toBeGreaterThanOrEqual(expectedCount);
    });
  }

  async expectPageReportMatches(pattern: RegExp) {
    await test.step(`Expect Email Messages page report matches ${pattern}`, async () => {
      await expect(this.pageReport).toHaveText(pattern);
    });
  }

  async verifyPagination() {
    await test.step('Verify Email Messages pagination', async () => {
      const firstReport = (await this.pageReport.innerText()).trim();
      const match = firstReport.match(/Showing\s+(\d+)-(\d+)\s+of\s+(\d+)/);
      expect(match).not.toBeNull();

      if (await this.nextPageButton.isEnabled()) {
        await Promise.all([this.waitForListResponse(), this.nextPageButton.click()]);
        await expect(this.pageReport).not.toHaveText(firstReport);
        await expect(this.tableRows.first()).toBeVisible();
        return;
      }

      expect(Number(match?.[2])).toBe(Number(match?.[3]));
      await expect(this.nextPageButton).toBeDisabled();
    });
  }

  async selectAndClearFirstRow() {
    await test.step('Select and clear the first Email Messages row', async () => {
      const checkbox = this.tableRows
        .first()
        .locator('[data-test="email-message-statistic-table-row-checkbox-input"]');
      await expect(checkbox).not.toBeChecked();
      await checkbox.check();
      await expect(checkbox).toBeChecked();
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    });
  }

  private async waitForListResponse() {
    await this.page.waitForResponse(
      (response) =>
        response.url().includes(this.listApiPath) &&
        response.request().method() === 'GET' &&
        response.status() === 200
    );
  }

  private async sortBy(header: Locator, column: string) {
    await test.step(`Sort Email Messages by ${column}`, async () => {
      await Promise.all([this.waitForListResponse(), header.click()]);
      await this.waitForTableLoaded();
    });
  }

  private async expectPriceSorted(direction: 'asc' | 'desc') {
    await test.step(`Expect Email Messages price sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.price
          );
          const prices = values.map((value) => Number(value.replace(/[^\d.-]/g, '')));
          const sorted = [...prices].sort((left, right) => left - right);
          if (direction === 'desc') sorted.reverse();
          return prices.length > 0 && JSON.stringify(prices) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  private async expectStatusSorted(direction: 'asc' | 'desc') {
    await test.step(`Expect Email Messages status sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = (
            await this.getTableColumnValues(this.tableRows, this.tableSortColumns.status)
          ).map((value) => value.toLowerCase());
          const sorted = [...values].sort((left, right) => left.localeCompare(right));
          if (direction === 'desc') sorted.reverse();
          return values.length > 0 && JSON.stringify(values) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  private async expectEveryValue(
    column: 'email' | 'campaign' | 'status',
    expected: string,
    comparison: 'equals' | 'contains'
  ) {
    await test.step(`Expect every Email Messages ${column} ${comparison}: ${expected}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns[column]
          );
          return (
            values.length > 0 &&
            values.every((value) =>
              comparison === 'equals' ? value === expected : value.includes(expected)
            )
          );
        })
        .toBeTruthy();
    });
  }

  async verifyCampaign(email: string, campaign: string, status: string) {
    await test.step(`Verify campaign`, async () => {
      const maxRetries = 10;
      const retryInterval = 1000;

      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          await expect(
            this.getByDataTest('email-message-statistic-table-email-cell-2').first()
          ).toHaveText(email);
          await expect(
            this.getByDataTest('email-message-statistic-table-email-campaign-cell-3').first()
          ).toHaveText(campaign);
          await expect(
            this.getByDataTest('email-message-statistic-table-status-cell-5').first()
          ).toHaveText(status, { timeout: 3000 });
          // Not empty
          await expect(
            this.getByDataTest('email-message-statistic-table-sent-cell-6').first()
          ).not.toBeEmpty(); //Sent is not empty
          await expect(
            this.getByDataTest('email-message-statistic-table-delivered-cell-7').nth(1)
          ).not.toBeEmpty(); //Delivered is not empty for previous message
          // await expect(this.getByDataTest('email-message-statistic-table-read-cell-8').first()).not.toBeEmpty()  //Read - to be used
          // await expect(this.getByDataTest('email-message-statistic-table-clicked-cell-9').first()).not.toBeEmpty()  //Read - to be used
          return;
        } catch {
          if (attempt < maxRetries - 1) {
            await this.page.waitForTimeout(retryInterval);
            await this.getByDataTest('email-message-statistic-table-row-checkbox-input')
              .first()
              .check();
            await this.getByDataTest('reload-info-action').click();
          } else {
            throw new Error(`Failed to verify after ${maxRetries} attempts.`);
          }
        }
      }
    });
  }
}
