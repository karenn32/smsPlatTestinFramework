import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class EmailDatabasesPage extends BasePage {
  readonly pageRoot: Locator;
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly nameInput: Locator;
  readonly birthdaySelect: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly createButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly emptyMessage: Locator;
  readonly idHeader: Locator;
  readonly nameHeader: Locator;
  readonly birthdayHeader: Locator;
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;

  private readonly tableColumns = { id: 2, name: 3, birthday: 4 } as const;
  private readonly tableSortColumns = { id: 1, name: 2, birthday: 3 } as const;
  private readonly listApiPath = '/cabinet/v1/base/all';

  constructor(page: Page) {
    super(page);
    this.pageRoot = this.getByDataTest('databases-page');
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('groups-primitive-filters');
    this.phoneInput = this.getByDataTest('groups-filters-phone-input');
    this.emailInput = this.getByDataTest('groups-filters-email-input');
    this.nameInput = this.getByDataTest('groups-filters-name_base-input');
    this.birthdaySelect = this.getByDataTest('groups-filters-on_birth-select');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.createButton = this.getByDataTest('primitive-filters-create-btn');
    this.tableRoot = this.getByDataTest('databases-table-root');
    this.tableBody = this.getByDataTest('databases-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.emptyMessage = this.getByDataTest('databases-table-empty');
    this.idHeader = this.getByDataTest('databases-id-column');
    this.nameHeader = this.getByDataTest('databases-name-column');
    this.birthdayHeader = this.getByDataTest('databases-birthday-column');
    this.pageReport = this.getByDataTest('databases-table-page-report').first();
    this.nextPageButton = this.getByDataTest('databases-table-next-page').first();
  }

  async open() {
    await test.step('Open Email Databases page', async () => {
      await this.goto(`${webBaseUrl}/email/groups`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Databases page loaded', async () => {
      await expect(this.pageRoot).toBeVisible();
      await expect(this.pageTitle).toHaveText('Databases');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.phoneInput).toBeVisible();
      await expect(this.emailInput).toBeVisible();
      await expect(this.nameInput).toBeVisible();
      await expect(this.birthdaySelect).toBeVisible();
      await expect(this.createButton).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.pageReport).toBeVisible();
    });
  }

  async setPhone(value: string) {
    await test.step(`Set email database Phone filter: ${value}`, async () => {
      await this.phoneInput.fill(value);
    });
  }

  async setEmail(value: string) {
    await test.step(`Set email database Email filter: ${value}`, async () => {
      await this.emailInput.fill(value);
    });
  }

  async setName(value: string) {
    await test.step(`Set email database Name filter: ${value}`, async () => {
      await this.nameInput.fill(value);
    });
  }

  async selectBirthday(value: 'Yes' | 'No') {
    await test.step(`Select Congratulate on birthday: ${value}`, async () => {
      await this.birthdaySelect.click();
      const overlay = this.page.locator('.p-select-overlay');
      await expect(overlay).toBeVisible();
      const option = overlay.getByRole('option', { name: value, exact: true });
      await expect(option).toBeVisible();
      await option.click();
      await expect(this.birthdaySelect.locator('.p-select-label')).toHaveText(value);
    });
  }

  async clickSearch() {
    await test.step('Search email databases', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset email database filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitIdle();
    });
  }

  async waitForTableLoaded() {
    await test.step('Wait for email databases table loaded', async () => {
      await expect(this.tableRoot).not.toHaveAttribute('data-p-loading', 'true');
      await expect(this.tableRoot.locator('.p-datatable-loading-overlay')).toBeHidden();
      await expect(this.searchButton).toBeEnabled();
      await expect(this.resetButton).toBeEnabled();
      await this.waitIdle();
    });
  }

  async sortById() {
    await this.sortBy(this.idHeader, 'ID');
  }

  async sortByName() {
    await this.sortBy(this.nameHeader, 'Name');
  }

  async sortByBirthday() {
    await this.sortBy(this.birthdayHeader, 'Congratulate on birthday');
  }

  async expectSortedByIdAsc() {
    await this.expectNumericSorted('id', 'asc');
  }

  async expectSortedByIdDesc() {
    await this.expectNumericSorted('id', 'desc');
  }

  async expectSortedByNameAsc() {
    await this.expectTextSorted('name', 'asc');
  }

  async expectSortedByNameDesc() {
    await this.expectTextSorted('name', 'desc');
  }

  async expectSortedByBirthdayAsc() {
    await this.expectTextSorted('birthday', 'asc');
  }

  async expectSortedByBirthdayDesc() {
    await this.expectTextSorted('birthday', 'desc');
  }

  async getFirstRowName(): Promise<string> {
    return test.step('Get first email database name', async () => {
      const value = await this.getCellText(this.tableRows, 0, this.tableColumns.name);
      return this.normalizeDatabaseName(value);
    });
  }

  async getFirstRowBirthday(): Promise<'Yes' | 'No'> {
    return test.step('Get first email database birthday setting', async () => {
      const value = await this.getCellText(this.tableRows, 0, this.tableColumns.birthday);
      expect(['Yes', 'No']).toContain(value);
      return value as 'Yes' | 'No';
    });
  }

  async expectHasRows() {
    await test.step('Expect email database rows displayed', async () => {
      await expect(this.tableRows.first()).toBeVisible();
    });
  }

  async expectEmptyState() {
    await test.step('Expect email database table empty state', async () => {
      await expect(this.emptyMessage).toBeVisible();
      await expect(this.tableRows).toHaveCount(0);
    });
  }

  async expectRowNameVisible(name: string) {
    await test.step(`Expect email database row visible: ${name}`, async () => {
      await expect
        .poll(async () => {
          const names = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.name);
          return names.some((value) => this.normalizeDatabaseName(value) === name);
        })
        .toBeTruthy();
    });
  }

  async expectOnlyRowName(name: string) {
    await test.step(`Expect only email database row: ${name}`, async () => {
      await expect
        .poll(async () => {
          const names = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.name);
          return names.length === 1 && this.normalizeDatabaseName(names[0]) === name;
        })
        .toBeTruthy();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get email database rows count', async () => {
      return this.tableRows.count();
    });
  }

  async expectPhoneFilterCleared() {
    await test.step('Expect email database Phone filter cleared', async () => {
      await expect(this.phoneInput).toHaveValue('');
    });
  }

  async expectRowsCountAtLeast(expectedCount: number) {
    await test.step(`Expect at least ${expectedCount} email database rows`, async () => {
      await expect.poll(async () => this.tableRows.count()).toBeGreaterThanOrEqual(expectedCount);
    });
  }

  async expectEveryNameContains(name: string) {
    await test.step(`Expect every email database name contains: ${name}`, async () => {
      await expect
        .poll(async () => {
          const names = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.name);
          return (
            names.length > 0 &&
            names.every((value) => this.normalizeDatabaseName(value).includes(name))
          );
        })
        .toBeTruthy();
    });
  }

  async expectEveryBirthdayEquals(value: 'Yes' | 'No') {
    await test.step(`Expect every birthday setting equals: ${value}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.birthday
          );
          return values.length > 0 && values.every((item) => item === value);
        })
        .toBeTruthy();
    });
  }

  async expectPageReportMatches(pattern: RegExp) {
    await test.step(`Expect email database page report matches ${pattern}`, async () => {
      await expect(this.pageReport).toHaveText(pattern);
    });
  }

  async verifyPagination() {
    await test.step('Verify email databases pagination', async () => {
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

  async openFirstRowActionMenu() {
    await test.step('Open first email database action menu', async () => {
      const firstRow = this.tableRows.first();
      await expect(firstRow).toBeVisible();
      const actionsButton = firstRow.getByRole('button', { name: 'Actions', exact: true });
      await actionsButton.click();
      const actionList = firstRow.locator('[data-test^="databases-table-action-menu-list-"]');
      await expect(actionList).toBeVisible();
    });
  }

  async expectFirstRowActionMenuOptionsVisible() {
    await test.step('Expect email database action menu options visible', async () => {
      const firstRow = this.tableRows.first();
      await expect(
        firstRow.locator('[data-test="databases-table-action-menu-item-view"]')
      ).toBeVisible();
      await expect(
        firstRow.locator('[data-test="databases-table-action-menu-item-edit"]')
      ).toBeVisible();
      await expect(
        firstRow.locator('[data-test="databases-table-action-menu-item-export-csv"]')
      ).toBeVisible();
      await expect(
        firstRow.locator('[data-test="databases-table-action-menu-item-export-xlsx"]')
      ).toBeVisible();
      await expect(
        firstRow.locator('[data-test="databases-table-action-menu-item-delete"]')
      ).toBeVisible();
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
    await test.step(`Sort email databases by ${column}`, async () => {
      await Promise.all([this.waitForListResponse(), header.click()]);
      await this.waitIdle();
    });
  }

  private async expectNumericSorted(column: 'id', direction: 'asc' | 'desc') {
    await test.step(`Expect email database ${column} sorted ${direction}`, async () => {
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

  private async expectTextSorted(column: 'name' | 'birthday', direction: 'asc' | 'desc') {
    await test.step(`Expect email database ${column} sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns[column]
          );
          const normalized = values.map((value) =>
            column === 'name'
              ? this.normalizeDatabaseName(value).toLowerCase()
              : value === 'Yes'
              ? '0'
              : '1'
          );
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          if (direction === 'desc') sorted.reverse();
          return values.length > 0 && JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  private normalizeDatabaseName(value: string): string {
    return value.replace(/\s+\(\d+\)$/, '').trim();
  }
}
