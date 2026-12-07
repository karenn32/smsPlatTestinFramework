import { expect, test, type Locator, type Page } from '@playwright/test';
import { webBaseUrl } from '../../../config';
import { BasePage } from '../../common/BasePage';

export class EmailCampaignsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly campaignSelect: Locator;
  readonly subjectInput: Locator;
  readonly statusSelect: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly totalHeader: Locator;
  readonly sentHeader: Locator;
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;

  private readonly listApiPath = '/cabinet/v1/email/campaign';
  private readonly tableColumns = {
    name: 0,
    subject: 1,
    total: 2,
    sent: 3,
    blocked: 4,
    status: 6,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('primitive-filters-fields');
    this.campaignSelect = this.getByDataTest('email-campaigns-filters-name-select');
    this.subjectInput = this.getByDataTest('email-campaigns-filters-subject-input');
    this.statusSelect = this.getByDataTest('email-campaigns-filters-status-select');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.tableRoot = this.getByDataTest('email-campaigns-table-root');
    this.tableBody = this.getByDataTest('email-campaigns-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.totalHeader = this.getByDataTest('email-campaigns-table-count-header-sort-cell');
    this.sentHeader = this.getByDataTest('email-campaigns-table-sent-header-sort-cell');
    this.pageReport = this.getByDataTest('email-campaigns-table-page-report').first();
    this.nextPageButton = this.getByDataTest('email-campaigns-table-next-page').first();
  }

  async open() {
    await test.step('Open Email Campaigns page', async () => {
      await this.goto(`${webBaseUrl}/email/traffic/campaigns`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Campaigns page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Email Campaigns');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.campaignSelect).toBeVisible();
      await expect(this.subjectInput).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableBody).toBeVisible();
      await expect(this.pageReport).toBeVisible();
    });
  }

  async expectHasRows() {
    await test.step('Expect email campaign rows displayed', async () => {
      await expect.poll(async () => this.tableRows.count()).toBeGreaterThan(0);
    });
  }

  async setSubject(value: string) {
    await test.step(`Set email campaign Subject filter: ${value}`, async () => {
      await this.subjectInput.fill(value);
    });
  }

  async selectStatus(status: string) {
    await test.step(`Select email campaign Status: ${status}`, async () => {
      await this.statusSelect.click();
      const overlay = this.page.locator('.p-select-overlay');
      await expect(overlay).toBeVisible();
      const option = overlay.getByRole('option', { name: status, exact: true });
      await expect(option).toBeVisible();
      await option.click();
    });
  }

  async clickSearch() {
    await test.step('Search email campaigns', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset email campaign filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitIdle();
    });
  }

  async sortByTotal() {
    await this.sortBy(this.totalHeader, 'Total');
  }

  async sortBySent() {
    await this.sortBy(this.sentHeader, 'Sent');
  }

  async expectSortedBySentAsc() {
    await this.expectNumericSorted(this.tableColumns.sent, 'asc', 'Sent');
  }

  async expectSortedBySentDesc() {
    await this.expectNumericSorted(this.tableColumns.sent, 'desc', 'Sent');
  }

  async expectSortedByTotalAsc() {
    await this.expectNumericSorted(this.tableColumns.total, 'asc', 'Total');
  }

  async expectSortedByTotalDesc() {
    await this.expectNumericSorted(this.tableColumns.total, 'desc', 'Total');
  }

  async getFirstRowSubject(): Promise<string> {
    return test.step('Get first email campaign Subject', async () => {
      return (
        await this.tableRows.first().locator('td').nth(this.tableColumns.subject).innerText()
      ).trim();
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first email campaign Status', async () => {
      return (
        await this.tableRows.first().locator('td').nth(this.tableColumns.status).innerText()
      ).trim();
    });
  }

  async getFirstSelectableStatus(): Promise<string> {
    return test.step('Get first selectable email campaign Status', async () => {
      const selectableStatuses = new Set([
        'Expect',
        'Loading',
        'Loaded',
        'Processing',
        'Processed',
        'Paused',
        'Canceled',
        'Failed',
      ]);
      const statuses = await this.getTableColumnValues(this.tableRows, this.tableColumns.status);
      const status = statuses.find((value) => selectableStatuses.has(value));
      if (!status) {
        throw new Error('No campaign row has a status available in the Status filter');
      }
      return status;
    });
  }

  async expectEverySubjectContains(value: string) {
    await this.expectEveryValue(this.tableColumns.subject, value, 'contains', 'Subject');
  }

  async expectEveryStatusEquals(value: string) {
    await this.expectEveryValue(this.tableColumns.status, value, 'equals', 'Status');
  }

  async expectFiltersCleared() {
    await test.step('Expect email campaign filters cleared', async () => {
      await expect(this.subjectInput).toHaveValue('');
      await expect(this.statusSelect.locator('.p-select-label')).toHaveText('Status');
    });
  }

  async expectPaginationState() {
    await test.step('Expect email campaign pagination state', async () => {
      await expect(this.pageReport).toHaveText(/Showing\s+\d+-\d+\s+of\s+\d+/);
      const report = await this.pageReport.innerText();
      const total = Number(report.match(/of\s+(\d+)/)?.[1] ?? 0);
      if (total > 20) {
        await expect(this.nextPageButton).toBeEnabled();
      }
    });
  }

  async verifyCampaign(
    campaign: string,
    total: string,
    sent: string,
    blocked: string,
    status: string
  ) {
    await test.step(`Verify email campaign: ${campaign}`, async () => {
      await expect
        .poll(
          async () => {
            await this.page.reload();
            const row = this.tableRows.filter({ hasText: campaign }).first();
            if ((await row.count()) === 0) return false;
            const values = await row.locator('td').allInnerTexts();
            return (
              values[this.tableColumns.name]?.trim() === campaign &&
              values[this.tableColumns.total]?.trim() === total &&
              values[this.tableColumns.sent]?.trim() === sent &&
              values[this.tableColumns.blocked]?.trim() === blocked &&
              values[this.tableColumns.status]?.trim() === status
            );
          },
          { timeout: 60_000, intervals: [3_000] }
        )
        .toBeTruthy();
    });
  }

  private async sortBy(header: Locator, column: string) {
    await test.step(`Sort email campaigns by ${column}`, async () => {
      await Promise.all([this.waitForListResponse(), header.click()]);
      await this.waitIdle();
    });
  }

  private async expectNumericSorted(column: number, direction: 'asc' | 'desc', name: string) {
    await test.step(`Expect email campaign ${name} sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = (await this.getTableColumnValues(this.tableRows, column)).map(Number);
          const sorted = [...values].sort((a, b) => a - b);
          if (direction === 'desc') sorted.reverse();
          return JSON.stringify(values) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  private async expectEveryValue(
    column: number,
    expected: string,
    comparison: 'contains' | 'equals',
    name: string
  ) {
    await test.step(`Expect every email campaign ${name} ${comparison}: ${expected}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, column);
          return (
            values.length > 0 &&
            values.every((value) =>
              comparison === 'equals'
                ? value.toLowerCase() === expected.toLowerCase()
                : value.toLowerCase().includes(expected.toLowerCase())
            )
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
