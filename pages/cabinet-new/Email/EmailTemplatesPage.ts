import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class EmailTemplatesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly nameInput: Locator;
  readonly titleInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly createButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly nameSortIcon: Locator;
  readonly titleSortIcon: Locator;
  readonly pageReport: Locator;
  readonly nextPageButton: Locator;
  readonly deleteDialog: Locator;
  readonly deleteDialogCancelButton: Locator;
  readonly deleteDialogConfirmButton: Locator;

  private readonly tableColumns = { index: 1, name: 2, title: 3 } as const;
  private readonly tableSortColumns = { name: 1, title: 2 } as const;
  private readonly listApiPath = '/cabinet/v1/email/template';

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('email-template-filters');
    this.nameInput = this.getByDataTest('email-templates-filters-name-input');
    this.titleInput = this.getByDataTest('email-templates-filters-title-input');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.createButton = this.getByDataTest('primitive-filters-create-btn');
    this.tableRoot = this.getByDataTest('email-template-table-root');
    this.tableBody = this.getByDataTest('email-template-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.nameSortIcon = this.getByDataTest('email-template-name-sort-icon');
    this.titleSortIcon = this.getByDataTest('email-template-title-sort-icon');
    this.pageReport = this.getByDataTest('email-template-table-page-report').first();
    this.nextPageButton = this.getByDataTest('email-template-table-next-page').first();
    this.deleteDialog = page.locator('.p-dialog', {
      hasText: 'Do you want to delete this record?',
    });
    this.deleteDialogCancelButton = this.deleteDialog.getByRole('button', {
      name: 'Cancel',
      exact: true,
    });
    this.deleteDialogConfirmButton = this.deleteDialog.getByRole('button', {
      name: 'Delete',
      exact: true,
    });
  }

  async open() {
    await test.step('Open Email Templates page', async () => {
      await this.goto(`${webBaseUrl}/email/email-templates`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Templates page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Email Templates');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.nameInput).toBeVisible();
      await expect(this.titleInput).toBeVisible();
      await expect(this.createButton).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.pageReport).toBeVisible();
    });
  }

  async reloadAndExpectLoaded() {
    await test.step('Reload Email Templates page', async () => {
      await this.page.reload();
      await this.expectLoaded();
    });
  }

  async setName(value: string) {
    await test.step(`Set email template name filter: ${value}`, async () => {
      await this.nameInput.fill(value);
    });
  }

  async setTitle(value: string) {
    await test.step(`Set email template title filter: ${value}`, async () => {
      await this.titleInput.fill(value);
    });
  }

  async clickSearch() {
    await test.step('Search email templates', async () => {
      await Promise.all([this.waitForListResponse(), this.searchButton.click()]);
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset email template filters', async () => {
      await Promise.all([this.waitForListResponse(), this.resetButton.click()]);
      await this.waitIdle();
    });
  }

  async searchByName(value: string) {
    await test.step(`Search email templates by name: ${value}`, async () => {
      await this.setName(value);
      await this.clickSearch();
    });
  }

  async searchByTitle(value: string) {
    await test.step(`Search email templates by title: ${value}`, async () => {
      await this.setTitle(value);
      await this.clickSearch();
    });
  }

  async sortByName() {
    await test.step('Sort email templates by name', async () => {
      await Promise.all([this.waitForListResponse(), this.nameSortIcon.click()]);
      await this.waitIdle();
    });
  }

  async sortByTitle() {
    await test.step('Sort email templates by title', async () => {
      await Promise.all([this.waitForListResponse(), this.titleSortIcon.click()]);
      await this.waitIdle();
    });
  }

  async expectSortedByNameAsc() {
    await this.expectTextSorted('name', 'asc');
  }

  async expectSortedByNameDesc() {
    await this.expectTextSorted('name', 'desc');
  }

  async expectSortedByTitleAsc() {
    await this.expectTextSorted('title', 'asc');
  }

  async expectSortedByTitleDesc() {
    await this.expectTextSorted('title', 'desc');
  }

  async expectHasRows() {
    await test.step('Expect email template rows displayed', async () => {
      await expect(this.tableRows.first()).toBeVisible();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get email template rows count', async () => this.tableRows.count());
  }

  async getPageReport(): Promise<string> {
    return test.step('Get email template page report', async () => {
      return (await this.pageReport.innerText()).trim();
    });
  }

  async getFirstRowName(): Promise<string> {
    return test.step('Get first email template name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.name);
    });
  }

  async getFirstRowTitle(): Promise<string> {
    return test.step('Get first email template title', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.title);
    });
  }

  async expectRow(name: string, title?: string) {
    await test.step(`Expect email template row: ${name}`, async () => {
      const row = this.rowByName(name);
      await expect(row).toBeVisible();
      if (title !== undefined) {
        await expect(row.locator('td').nth(this.tableSortColumns.title)).toHaveText(title);
      }
    });
  }

  async expectRowNotVisible(name: string) {
    await test.step(`Expect email template row absent: ${name}`, async () => {
      await expect.poll(async () => this.rowByName(name).count()).toBe(0);
    });
  }

  async expectEveryNameContains(value: string) {
    await test.step(`Expect every email template name contains: ${value}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.name
          );
          return values.length > 0 && values.every((item) => item.includes(value));
        })
        .toBeTruthy();
    });
  }

  async expectEveryTitleContains(value: string) {
    await test.step(`Expect every email template title contains: ${value}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.title
          );
          return values.length > 0 && values.every((item) => item.includes(value));
        })
        .toBeTruthy();
    });
  }

  async expectFiltersCleared() {
    await test.step('Expect email template filters cleared', async () => {
      await expect(this.nameInput).toHaveValue('');
      await expect(this.titleInput).toHaveValue('');
    });
  }

  async expectPageReportMatches(pattern: RegExp) {
    await test.step(`Expect email template page report matches ${pattern}`, async () => {
      await expect(this.pageReport).toHaveText(pattern);
    });
  }

  async openCreate() {
    await test.step('Open Create Email Template page', async () => {
      await this.createButton.click();
      await expect(this.page).toHaveURL(/\/email\/email-templates\/create$/);
    });
  }

  async openEdit(name: string) {
    await test.step(`Open email template for editing: ${name}`, async () => {
      const row = this.rowByName(name);
      await row.getByRole('button', { name: 'Actions', exact: true }).click();
      const editButton = row.locator('[data-test="email-template-table-action-menu-item-edit"]');
      await expect(editButton).toBeVisible();
      await editButton.click();
      await expect(this.page).toHaveURL(/\/email\/email-templates\/edit\/\d+$/);
    });
  }

  async requestDelete(name: string) {
    await test.step(`Request deletion of email template: ${name}`, async () => {
      const row = this.rowByName(name);
      await row.getByRole('button', { name: 'Actions', exact: true }).click();
      const deleteButton = row.locator(
        '[data-test="email-template-table-action-menu-item-delete"]'
      );
      await expect(deleteButton).toBeVisible();
      await deleteButton.click();
      await expect(this.deleteDialog).toBeVisible();
    });
  }

  async cancelDeletion() {
    await test.step('Cancel email template deletion', async () => {
      await this.deleteDialogCancelButton.click();
      await expect(this.deleteDialog).toBeHidden();
    });
  }

  async confirmDeletion() {
    await test.step('Confirm email template deletion', async () => {
      await this.deleteDialogConfirmButton.click();
      await expect(this.deleteDialog).toBeHidden();
      await this.waitIdle();
    });
  }

  async goToNextPage() {
    await test.step('Open next email templates page', async () => {
      await Promise.all([this.waitForListResponse(), this.nextPageButton.click()]);
      await this.waitIdle();
    });
  }

  private rowByName(name: string): Locator {
    return this.tableRows.filter({
      has: this.page.locator('td:nth-child(2)', { hasText: name }),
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

  private async expectTextSorted(column: 'name' | 'title', direction: 'asc' | 'desc') {
    await test.step(`Expect email template ${column} sorted ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns[column]
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          if (direction === 'desc') sorted.reverse();
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }
}
