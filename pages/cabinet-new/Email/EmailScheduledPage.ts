import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class EmailScheduledPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly idInput: Locator;
  readonly campaignSelect: Locator;
  readonly emailInput: Locator;
  readonly scheduledDatePicker: Locator;
  readonly scheduledDateInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly idHeader: Locator;
  readonly scheduledTimeHeader: Locator;
  readonly createdHeader: Locator;
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;
  readonly emptyMessage: Locator;

  private readonly tableColumns = {
    id: 1,
    campaign: 2,
    email: 3,
    scheduledTime: 4,
    created: 5,
  } as const;

  private readonly tableSortColumns = {
    id: 0,
    campaign: 1,
    email: 2,
    scheduledTime: 3,
    created: 4,
  } as const;

  private readonly listApiPath = '/cabinet/v1/email/scheduled';

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('primitive-filters-fields');
    this.idInput = this.getByDataTest('email-scheduled-filters-id-input');
    this.campaignSelect = this.getByDataTest('email-scheduled-filters-delivery-select');
    this.emailInput = this.getByDataTest('email-scheduled-filters-email-input');
    this.scheduledDatePicker = this.getByDataTest('email-scheduled-filters-scheduled-time-picker');
    this.scheduledDateInput = this.scheduledDatePicker.locator('input');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.tableRoot = this.getByDataTest('email-scheduled-table-root');
    this.tableBody = this.getByDataTest('email-scheduled-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.idHeader = this.getByDataTest('email-scheduled-table-id-header-cell');
    this.scheduledTimeHeader = this.getByDataTest('email-scheduled-table-scheduled-header-cell');
    this.createdHeader = this.getByDataTest('email-scheduled-table-created-header-cell');
    this.pageReport = this.getByDataTest('email-scheduled-table-page-report').first();
    this.nextPageButton = this.getByDataTest('email-scheduled-table-next-page').first();
    this.emptyMessage = this.tableBody.locator('.p-datatable-empty-message');
  }

  async open() {
    await test.step('Open Email Scheduled page', async () => {
      await this.goto(`${webBaseUrl}/email/traffic/scheduled`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Scheduled page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Email Scheduled');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.idInput).toBeVisible();
      await expect(this.campaignSelect).toBeVisible();
      await expect(this.emailInput).toBeVisible();
      await expect(this.scheduledDateInput).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.pageReport).toBeVisible();
    });
  }

  async setId(value: string) {
    await test.step(`Set scheduled email ID filter: ${value}`, async () => {
      await this.idInput.fill(value);
    });
  }

  async setEmail(value: string) {
    await test.step(`Set scheduled email address filter: ${value}`, async () => {
      await this.emailInput.fill(value);
    });
  }

  async selectScheduledDateRangeThrough(targetDate: string) {
    await test.step(`Select scheduled email date range through ${targetDate}`, async () => {
      await this.scheduledDateInput.click();
      const panel = this.page.locator('.p-datepicker-panel');
      await expect(panel).toBeVisible();

      await panel.getByRole('button', { name: 'Choose Year', exact: true }).click();
      const targetYear = targetDate.slice(0, 4);
      const yearOption = panel.locator('[data-pc-section="year"]').filter({
        hasText: targetYear,
      });

      for (let attempt = 0; attempt < 20 && (await yearOption.count()) === 0; attempt++) {
        await panel.getByRole('button', { name: 'Next Decade', exact: true }).click();
      }

      await expect(yearOption).toBeVisible();
      await yearOption.click();

      const monthNames = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ] as const;
      const targetMonth = monthNames[Number(targetDate.slice(5, 7)) - 1];
      await panel.locator('[data-pc-section="month"]').filter({ hasText: targetMonth }).click();

      const targetDay = String(Number(targetDate.slice(8, 10)));
      const dayOption = panel
        .locator('td:not(.p-datepicker-other-month) .p-datepicker-day')
        .filter({ hasText: new RegExp(`^${targetDay}$`) });
      await expect(dayOption).toBeVisible();
      await dayOption.click();
      await dayOption.click();
      const applyButton = panel.getByRole('button', { name: 'Apply', exact: true });
      await expect(applyButton).toBeEnabled();
      await applyButton.click();
      await expect(panel).toBeHidden();
      await expect(this.scheduledDateInput).not.toHaveValue('');
    });
  }

  async selectCampaign(campaign: string) {
    await test.step(`Select scheduled email campaign: ${campaign}`, async () => {
      await this.campaignSelect.click();
      const overlay = this.page.locator('.p-multiselect-overlay');
      await expect(overlay).toBeVisible();
      await overlay.locator('.p-multiselect-filter').fill(campaign);
      const option = overlay.locator('[role="option"]').first();
      await expect(option).toBeVisible();
      await option.click();
      await this.page.keyboard.press('Escape');
    });
  }

  async clickSearch() {
    await test.step('Search scheduled emails', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset scheduled email filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitIdle();
    });
  }

  async sortById() {
    await this.sortBy(this.idHeader, 'ID');
  }

  async sortByScheduledTime() {
    await this.sortBy(this.scheduledTimeHeader, 'Scheduled Time');
  }

  async sortByCreated() {
    await this.sortBy(this.createdHeader, 'Created');
  }

  async expectSortedByIdAsc() {
    await this.expectNumericSorted('id', 'asc');
  }

  async expectSortedByIdDesc() {
    await this.expectNumericSorted('id', 'desc');
  }

  async expectSortedByScheduledTimeAsc() {
    await this.expectTextSorted('scheduledTime', 'asc');
  }

  async expectSortedByScheduledTimeDesc() {
    await this.expectTextSorted('scheduledTime', 'desc');
  }

  async expectSortedByCreatedAsc() {
    await this.expectTextSorted('created', 'asc');
  }

  async expectSortedByCreatedDesc() {
    await this.expectTextSorted('created', 'desc');
  }

  async getFirstRowId(): Promise<string> {
    return test.step('Get first scheduled email ID', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.id);
    });
  }

  async getFirstRowCampaign(): Promise<string> {
    return test.step('Get first scheduled email campaign', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.campaign);
    });
  }

  async getFirstRowEmail(): Promise<string> {
    return test.step('Get first scheduled email address', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.email);
    });
  }

  async getFirstRowScheduledData(): Promise<{ id: string; date: string }> {
    return test.step('Get first scheduled email ID and date', async () => {
      const id = await this.getCellText(this.tableRows, 0, this.tableColumns.id);
      const scheduledTime = await this.getCellText(
        this.tableRows,
        0,
        this.tableColumns.scheduledTime
      );
      const date = scheduledTime.split(' ')[0];
      return { id, date };
    });
  }

  async expectHasRows() {
    await test.step('Expect scheduled email rows displayed', async () => {
      await expect(this.tableRows.first()).toBeVisible();
    });
  }

  async expectEmptyState() {
    await test.step('Expect scheduled email table empty state', async () => {
      await expect(this.emptyMessage).toBeVisible();
      await expect(this.tableRows).toHaveCount(0);
    });
  }

  async expectOnlyId(id: string) {
    await test.step(`Expect only scheduled email ID ${id}`, async () => {
      await expect(this.tableRows).toHaveCount(1);
      await expect(this.tableRows.locator('td').nth(this.tableSortColumns.id)).toHaveText(id);
    });
  }

  async expectRowIdVisible(id: string) {
    await test.step(`Expect scheduled email ID ${id} visible`, async () => {
      await expect(
        this.tableRows.filter({
          has: this.page.locator('td:first-child', { hasText: id }),
        })
      ).toBeVisible();
    });
  }

  async expectEveryCampaignEquals(campaign: string) {
    await this.expectEveryValue('campaign', campaign, 'equals');
  }

  async expectEveryEmailContains(email: string) {
    await this.expectEveryValue('email', email, 'contains');
  }

  async expectFiltersCleared() {
    await test.step('Expect scheduled email filters cleared', async () => {
      await expect(this.idInput).toHaveValue('');
      await expect(this.emailInput).toHaveValue('');
      await expect(this.scheduledDateInput).toHaveValue('');
      await expect(this.campaignSelect.locator('.p-multiselect-label')).toHaveText('Campaign');
    });
  }

  async expectPageReportMatches(pattern: RegExp) {
    await test.step(`Expect scheduled email page report matches ${pattern}`, async () => {
      await expect(this.pageReport).toHaveText(pattern);
    });
  }

  async goToNextPage() {
    await test.step('Open next scheduled emails page', async () => {
      await expect(this.nextPageButton).toBeEnabled();
      await Promise.all([this.waitForListResponse(), this.nextPageButton.click()]);
      await this.waitIdle();
    });
  }

  async expectPageReportChanged(previousReport: string) {
    await test.step('Expect scheduled email page report changed', async () => {
      await expect(this.pageReport).not.toHaveText(previousReport);
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get scheduled email page report', async () => {
      return (await this.pageReport.innerText()).trim();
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
    await test.step(`Sort scheduled emails by ${column}`, async () => {
      await Promise.all([this.waitForListResponse(), header.click()]);
      await this.waitIdle();
    });
  }

  private async expectNumericSorted(column: 'id', direction: 'asc' | 'desc') {
    await test.step(`Expect scheduled email ${column} sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns[column]
          );
          const numbers = values.map(Number);
          const sorted = [...numbers].sort((left, right) => left - right);
          if (direction === 'desc') sorted.reverse();
          return values.length > 0 && JSON.stringify(numbers) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  private async expectTextSorted(column: 'scheduledTime' | 'created', direction: 'asc' | 'desc') {
    await test.step(`Expect scheduled email ${column} sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns[column]
          );
          const sorted = [...values].sort((left, right) => left.localeCompare(right));
          if (direction === 'desc') sorted.reverse();
          return values.length > 0 && JSON.stringify(values) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  private async expectEveryValue(
    column: 'campaign' | 'email',
    expected: string,
    comparison: 'equals' | 'contains'
  ) {
    await test.step(`Expect every scheduled email ${column} ${comparison}: ${expected}`, async () => {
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
}
