import { expect, test, type Locator, type Page } from '@playwright/test';
import { webBaseUrl } from '../../../config';
import { BasePage } from '../../common/BasePage';

type TimeGrouping = 'Hour' | 'Day' | 'Week' | 'Month';

export class EmailStatisticsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly timeInput: Locator;
  readonly timeGroupingSelect: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;
  readonly totalRow: Locator;

  private readonly listApiPath = '/cabinet/v1/email/statistic/general';
  private readonly tableSortColumns = {
    period: 1,
    sent: 2,
    delivered: 3,
    undelivered: 4,
    failed: 5,
    pending: 6,
    price: 7,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('primitive-filters-fields');
    this.timeInput = this.getByDataTest('email-general-statistic-filters-time').locator('input');
    this.timeGroupingSelect = this.getByDataTest('email-general-statistic-filters-time-grouping');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.tableRoot = this.getByDataTest('email-general-statistic-table-root');
    this.tableBody = this.getByDataTest('email-general-statistic-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.pageReport = this.getByDataTest('email-general-statistic-table-page-report').first();
    this.nextPageButton = this.getByDataTest('email-general-statistic-table-next-page').first();
    this.totalRow = this.tableRoot.locator('tfoot tr');
  }

  async open() {
    await test.step('Open Email General Statistics page', async () => {
      await this.goto(`${webBaseUrl}/email/statistics/general`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email General Statistics page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Email General Statistics');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.timeInput).toBeVisible();
      await expect(this.timeGroupingSelect).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableBody).toBeVisible();
      await expect(this.totalRow).toBeVisible();
    });
  }

  async expectHasRows() {
    await test.step('Expect general statistics rows displayed', async () => {
      await expect.poll(async () => this.tableRows.count()).toBeGreaterThan(0);
    });
  }

  async selectTimeGrouping(grouping: TimeGrouping) {
    await test.step(`Select statistics time grouping: ${grouping}`, async () => {
      await this.timeGroupingSelect.click();
      const overlay = this.page.locator('.p-select-overlay');
      await expect(overlay).toBeVisible();
      const option = overlay.getByRole('option', { name: grouping, exact: true });
      await expect(option).toBeVisible();
      await option.click();
      await expect(this.timeGroupingSelect.locator('.p-select-label')).toHaveText(grouping);
    });
  }

  async clickSearch() {
    await test.step('Search email general statistics', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset email general statistics filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitIdle();
    });
  }

  async expectTimeGrouping(grouping: TimeGrouping) {
    await test.step(`Expect statistics time grouping: ${grouping}`, async () => {
      await expect(this.timeGroupingSelect.locator('.p-select-label')).toHaveText(grouping);
    });
  }

  async expectPeriodsMatch(pattern: RegExp) {
    await test.step(`Expect statistics periods match ${pattern}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.period
          );
          return values.length > 0 && values.every((value) => pattern.test(value));
        })
        .toBeTruthy();
    });
  }

  async expectVisibleTotalsCorrect() {
    await test.step('Expect statistics totals equal visible row sums', async () => {
      await expect
        .poll(async () => {
          const footer = await this.totalRow.locator('td').allInnerTexts();
          const numericColumns = [
            this.tableSortColumns.sent,
            this.tableSortColumns.delivered,
            this.tableSortColumns.undelivered,
            this.tableSortColumns.failed,
            this.tableSortColumns.pending,
          ];
          const matchesNumericTotals = await Promise.all(
            numericColumns.map(async (column) => {
              const values = await this.getTableColumnValues(this.tableRows, column);
              const sum = values.reduce((total, value) => total + this.parseNumber(value), 0);
              return sum === this.parseNumber(footer[column] ?? '');
            })
          );
          const prices = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.price
          );
          const priceSum = prices.reduce((total, value) => total + this.parseNumber(value), 0);
          const footerPrice = this.parseNumber(footer[this.tableSortColumns.price] ?? '');
          return matchesNumericTotals.every(Boolean) && Math.abs(priceSum - footerPrice) < 0.001;
        })
        .toBeTruthy();
    });
  }

  async expectPaginationState() {
    await test.step('Expect general statistics pagination state', async () => {
      await expect(this.pageReport).toHaveText(/Showing\s+\d+-\d+\s+of\s+\d+/);
      const report = await this.pageReport.innerText();
      const match = report.match(/Showing\s+(\d+)-(\d+)\s+of\s+(\d+)/);
      expect(match, `Unexpected pagination report: ${report}`).not.toBeNull();
      const [, start, end, total] = match!;
      expect(Number(start)).toBe(1);
      expect(Number(end)).toBeLessThanOrEqual(Number(total));
      if (Number(end) === Number(total)) {
        await expect(this.nextPageButton).toBeDisabled();
      }
    });
  }

  async getTotalEmailSent(): Promise<string> {
    return test.step('Get total emails sent', async () => {
      const total = this.totalRow.locator('td').nth(this.tableSortColumns.sent);
      await expect(total).toBeVisible();
      return (await total.innerText()).trim();
    });
  }

  async getTotalEmailDelivered(): Promise<string> {
    return test.step('Get total emails delivered', async () => {
      const total = this.totalRow.locator('td').nth(this.tableSortColumns.delivered);
      await expect(total).toBeVisible();
      return (await total.innerText()).trim();
    });
  }

  async verifyCountChanges(total: string, updated: string, number: number) {
    await test.step(`Expect statistics count increased by ${number}`, async () => {
      expect(this.parseNumber(updated)).toBe(this.parseNumber(total) + number);
    });
  }

  private parseNumber(value: string): number {
    return Number(value.replace(/[^\d.-]/g, ''));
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
