import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class TemplatesPage extends BasePage {
  // Laravel endpoint for templates list (GET)
  private readonly apiSortUrl = '/cabinet/v1/template';

  readonly templateNameFilterInput: Locator;
  readonly templateContentFilterInput: Locator;
  readonly filterSearchButton: Locator;
  readonly emptyStateMessage: Locator;

  readonly idSortIcon: Locator;
  readonly nameSortIcon: Locator;
  readonly contentSortIcon: Locator;

  readonly tableRows: Locator;
  readonly tableBody: Locator;

  readonly paginatorRoot: Locator;
  readonly paginatorPageButtons: Locator;
  readonly rowsPerPageLabel: Locator;
  readonly lastPageButton: Locator;

  readonly resetFiltersButton: Locator;

  readonly createTemplateButton: Locator;

  constructor(page: Page) {
    super(page);
    this.templateNameFilterInput = page.locator('input[placeholder="Template name"]');
    this.filterSearchButton = this.getByDataTest('primitive-filters-search-btn');
    this.templateContentFilterInput = page.locator('input[placeholder="Template pattern"]');
    this.emptyStateMessage = this.getByDataTest('template-table-empty');
    this.idSortIcon = this.getByDataTest('template-id-sort-icon');
    this.nameSortIcon = this.getByDataTest('template-name-sort-icon');
    this.contentSortIcon = this.getByDataTest('template-content-sort-icon');

    this.tableBody = this.getByDataTest('template-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorRoot = this.getByDataTest('template-table-paginator-root');
    this.paginatorPageButtons = this.paginatorRoot.locator(
      '[data-test="template-table-page-button"]'
    );
    this.rowsPerPageLabel = this.paginatorRoot
      .locator('[data-test="template-table-rows-per-page-dropdown"] .p-select-label')
      .first();
    this.lastPageButton = this.paginatorRoot
      .locator('[data-test="template-table-last-page"]')
      .first();
    this.resetFiltersButton = this.getByDataTest('primitive-filters-reset-btn');
    this.createTemplateButton = this.getByDataTest('primitive-filters-create-btn');
  }

  async expectLoaded() {
    await expect(this.page.locator('h3:has-text("SMS Templates")')).toBeVisible();
  }

  async open() {
    await this.goto(`${webBaseUrl}/sms/template`);
    await this.expectLoaded();
  }

  async expectNoResults() {
    await expect(this.emptyStateMessage).toBeVisible();
  }

  private async waitForTemplatesTableReload(timeout = 10_000): Promise<void> {
    await this.page
      .waitForResponse((r) => r.url().includes(this.apiSortUrl) && r.request().method() === 'GET', {
        timeout,
      })
      .catch(() => null);
  }

  async clickResetFilters() {
    await Promise.all([this.waitForTemplatesTableReload(), this.resetFiltersButton.click()]);
    await this.waitIdle();
  }

  async clickIdSort() {
    await Promise.all([this.waitForTemplatesTableReload(), this.idSortIcon.click()]);
    await this.waitIdle();
  }

  async clickCreateTemplate() {
    await this.createTemplateButton.click();
  }

  async expectSortedByIdAsc() {
    await expect
      .poll(
        async () => {
          const texts = await this.tableRows.locator('td:nth-child(2)').allInnerTexts();
          const nums = texts.map((v) => Number(v.trim())).filter((v) => !Number.isNaN(v));
          const sorted = [...nums].sort((a, b) => a - b);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByIdDesc() {
    await expect
      .poll(
        async () => {
          const texts = await this.tableRows.locator('td:nth-child(2)').allInnerTexts();
          const nums = texts.map((v) => Number(v.trim())).filter((v) => !Number.isNaN(v));
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async clickNameSort() {
    await Promise.all([this.waitForTemplatesTableReload(), this.nameSortIcon.click()]);
    await this.waitIdle();
  }

  async expectSortedByNameAsc() {
    await expect
      .poll(
        async () => {
          const texts = await this.tableRows.locator('td:nth-child(3)').allInnerTexts();
          const normalized = texts.map((v) => v.trim().toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByNameDesc() {
    await expect
      .poll(
        async () => {
          const texts = await this.tableRows.locator('td:nth-child(3)').allInnerTexts();
          const normalized = texts.map((v) => v.trim().toLowerCase());
          const sorted = [...normalized].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async clickContentSort() {
    await Promise.all([this.waitForTemplatesTableReload(), this.contentSortIcon.click()]);
    await this.waitIdle();
  }

  async expectSortedByContentAsc() {
    await expect
      .poll(
        async () => {
          const texts = await this.tableRows.locator('td:nth-child(4)').allInnerTexts();
          const normalized = texts.map((v) => v.trim().toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByContentDesc() {
    await expect
      .poll(
        async () => {
          const texts = await this.tableRows.locator('td:nth-child(4)').allInnerTexts();
          const normalized = texts.map((v) => v.trim().toLowerCase());
          const sorted = [...normalized].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectRowsPerPageEquals(value: string) {
    await expect(this.rowsPerPageLabel).toHaveText(value);
  }

  async expectPageButtonsCount(count: number) {
    await expect
      .poll(async () => this.paginatorPageButtons.count(), { timeout: 10_000 })
      .toBeGreaterThanOrEqual(count);
  }

  async setRowsPerPage(value: string) {
    await this.rowsPerPageLabel.click();

    await Promise.all([
      this.waitForTableReload(this.apiSortUrl),
      this.page.getByRole('option', { name: value }).click(),
    ]);

    await expect(this.rowsPerPageLabel).toHaveText(value);
  }
  async goToLastPage() {
    await Promise.all([this.waitForTableReload(this.apiSortUrl), this.lastPageButton.click()]);
  }

  async expectRowsCount(count: number) {
    await expect.poll(async () => this.tableRows.count(), { timeout: 10_000 }).toBe(count);
  }

  async searchByName(name: string) {
    await this.templateNameFilterInput.fill(name);
    await Promise.all([this.waitForTableReload(this.apiSortUrl), this.filterSearchButton.click()]);
  }

  async clearNameFilter() {
    await this.templateNameFilterInput.fill('');
    await Promise.all([this.waitForTableReload(this.apiSortUrl), this.filterSearchButton.click()]);
  }

  async expectRowVisible(text: string) {
    await expect(this.tableRows.filter({ hasText: text }).first()).toBeVisible();
  }

  async verifyTemplateIsVisible(text: string) {
    await test.step(`Verify template ${text} is visible`, async () => {
      const l = this.page.getByText(text).first();
      await expect(l).toBeVisible({ timeout: 10_000 });
    });
  }

  async clickOnPlusBtn(templateName: string) {
    const row = this.page.locator('tr', { hasText: templateName });
    const plusBtn = row.locator('button[aria-label="Actions"]');
    await plusBtn.click()
  }

  async deleteTemplate(templateName: string) {
    const row = this.page.locator('tr', { hasText: templateName });
    const deleteBtn = row.locator('[data-test="template-table-action-menu-item-delete"]');
    await expect(deleteBtn).toBeVisible();
    await expect(deleteBtn).toBeEnabled();
    await deleteBtn.click()
    const confirmBtn = this.page.locator('[aria-label="Delete"]');
    await confirmBtn.click()
  }
}
