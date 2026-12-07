import { expect, test, type Locator, type Page } from '@playwright/test';
import { webBaseUrl } from '../../../config';
import { BasePage } from '../../common/BasePage';

export class EmailBlockedPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly emailInput: Locator;
  readonly errorInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly emptyMessage: Locator;
  readonly pageReport: Locator;

  private readonly listApiPath = '/cabinet/v1/email/blocked';
  private readonly tableColumns = { email: 1, error: 2 } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('primitive-filters-fields');
    this.emailInput = this.getByDataTest('email-input');
    this.errorInput = this.getByDataTest('error-input');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.tableRoot = this.getByDataTest('email-blocked-table-root');
    this.tableBody = this.getByDataTest('email-blocked-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.emptyMessage = this.tableBody.locator('.p-datatable-empty-message');
    this.pageReport = this.getByDataTest('email-blocked-table-page-report').first();
  }

  async open() {
    await test.step('Open Email Blocked page', async () => {
      await this.goto(`${webBaseUrl}/email/traffic/blocked`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Blocked page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Email Blocked');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.emailInput).toBeVisible();
      await expect(this.errorInput).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableBody).toBeVisible();
      await expect(this.pageReport).toBeVisible();
    });
  }

  async expectHasRows() {
    await test.step('Expect blocked email rows displayed', async () => {
      await expect.poll(async () => this.tableRows.count()).toBeGreaterThan(0);
    });
  }

  async setEmail(value: string) {
    await test.step(`Set blocked Email filter: ${value}`, async () => {
      await this.emailInput.fill(value);
    });
  }

  async setError(value: string) {
    await test.step(`Set blocked Error filter: ${value}`, async () => {
      await this.errorInput.fill(value);
    });
  }

  async clickSearch() {
    await test.step('Search blocked emails', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset blocked email filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitIdle();
    });
  }

  async getFirstRowEmail(): Promise<string> {
    return test.step('Get first blocked Email', async () => {
      return (
        await this.tableRows.first().locator('td').nth(this.tableColumns.email).innerText()
      ).trim();
    });
  }

  async getFirstRowError(): Promise<string> {
    return test.step('Get first blocked Error', async () => {
      return (
        await this.tableRows.first().locator('td').nth(this.tableColumns.error).innerText()
      ).trim();
    });
  }

  async expectEmptyState() {
    await test.step('Expect blocked email table empty state', async () => {
      await expect(this.emptyMessage).toContainText('No records here yet');
    });
  }

  async expectEveryEmailContains(value: string) {
    await this.expectEveryValue(this.tableColumns.email, value, 'Email');
  }

  async expectEveryErrorContains(value: string) {
    await this.expectEveryValue(this.tableColumns.error, value, 'Error');
  }

  async expectFiltersCleared() {
    await test.step('Expect blocked email filters cleared', async () => {
      await expect(this.emailInput).toHaveValue('');
      await expect(this.errorInput).toHaveValue('');
    });
  }

  async expectPaginationState() {
    await test.step('Expect blocked email pagination state', async () => {
      await expect(this.pageReport).toHaveText(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });
  }

  private async expectEveryValue(column: number, expected: string, name: string) {
    await test.step(`Expect every blocked ${name} contains: ${expected}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, column);
          return (
            values.length > 0 &&
            values.every((value) => value.toLowerCase().includes(expected.toLowerCase()))
          );
        })
        .toBeTruthy();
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
}
