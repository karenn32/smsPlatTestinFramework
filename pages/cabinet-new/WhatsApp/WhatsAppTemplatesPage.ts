import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

type WhatsAppTemplateRowSummary = {
  id: string;
  name: string;
  category: string;
  format: string;
  status: string;
  isDefault: string;
};

export class WhatsAppTemplatesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly pageRoot: Locator;
  readonly card: Locator;
  readonly filtersPanel: Locator;
  readonly createButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly nameFilter: Locator;
  readonly categoryFilter: Locator;
  readonly formatFilter: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  readonly idHeader: Locator;
  readonly nameHeader: Locator;
  readonly categoryHeader: Locator;
  readonly formatHeader: Locator;
  readonly statusHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.pageRoot = this.getByDataTest('whatsapp-templates-page');
    this.card = this.getByDataTest('card-whatsapp-templates');
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.createButton = this.getByDataTest('primitive-filters-create-btn');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.nameFilter = this.filtersPanel.locator('input[placeholder="Name"]').first();
    this.categoryFilter = this.filtersPanel.locator('input[placeholder="Category"]').first();
    this.formatFilter = this.filtersPanel.locator('input[placeholder="Format"]').first();
    this.tableRoot = this.getByDataTest('whatsapp-templates-table-root');
    this.tableBody = this.getByDataTest('whatsapp-templates-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest('whatsapp-templates-table-page-report').first();
    this.idHeader = this.getByDataTest('whatsapp-templates-table-id-header-sort-cell');
    this.nameHeader = this.getByDataTest('whatsapp-templates-table-name-header-sort-cell');
    this.categoryHeader = this.getByDataTest('whatsapp-templates-table-category-header-sort-cell');
    this.formatHeader = this.getByDataTest('whatsapp-templates-table-format-header-sort-cell');
    this.statusHeader = this.getByDataTest('whatsapp-templates-table-status-header-sort-cell');
  }

  async open() {
    await test.step('Open WhatsApp Templates page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/template`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Templates page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Templates');
      await expect(this.helpButton).toBeVisible();
      await expect(this.pageRoot).toBeVisible();
      await expect(this.card).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.createButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.nameFilter).toBeVisible();
      await expect(this.categoryFilter).toBeVisible();
      await expect(this.formatFilter).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async clickSearch() {
    await test.step('Search on WhatsApp Templates page', async () => {
      await this.searchButton.click();
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset WhatsApp Templates filters', async () => {
      await this.resetButton.click();
      await this.waitIdle();
    });
  }

  async clickCreate() {
    await test.step('Open create WhatsApp Template page from list', async () => {
      await this.createButton.click();
    });
  }

  async setName(value: string) {
    await test.step('Set WhatsApp templates name filter', async () => {
      await this.nameFilter.fill(value);
    });
  }

  async setCategory(value: string) {
    await test.step('Set WhatsApp templates category filter', async () => {
      await this.categoryFilter.fill(value);
    });
  }

  async setFormat(value: string) {
    await test.step('Set WhatsApp templates format filter', async () => {
      await this.formatFilter.fill(value);
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp templates rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp templates page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowId(): Promise<string> {
    return test.step('Get first WhatsApp template row ID', async () => {
      return this.getCellText(this.tableRows, 0, 1);
    });
  }

  async getFirstRowName(): Promise<string> {
    return test.step('Get first WhatsApp template row name', async () => {
      return this.getCellText(this.tableRows, 0, 2);
    });
  }

  async getFirstRowCategory(): Promise<string> {
    return test.step('Get first WhatsApp template row category', async () => {
      return this.getCellText(this.tableRows, 0, 3);
    });
  }

  async getFirstRowFormat(): Promise<string> {
    return test.step('Get first WhatsApp template row format', async () => {
      return this.getCellText(this.tableRows, 0, 4);
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first WhatsApp template row status', async () => {
      return this.getCellText(this.tableRows, 0, 5);
    });
  }

  async getFirstRowDefaultState(): Promise<string> {
    return test.step('Get first WhatsApp template row default state', async () => {
      return (
        (await this.tableRows
          .first()
          .locator('td:nth-child(6) input[role="switch"]')
          .getAttribute('aria-checked')) ?? 'false'
      ).trim();
    });
  }

  async getFirstRowSummary(): Promise<WhatsAppTemplateRowSummary> {
    return test.step('Get first WhatsApp template row summary', async () => {
      return {
        id: await this.getFirstRowId(),
        name: await this.getFirstRowName(),
        category: await this.getFirstRowCategory(),
        format: await this.getFirstRowFormat(),
        status: await this.getFirstRowStatus(),
        isDefault: await this.getFirstRowDefaultState(),
      };
    });
  }

  async sortById() {
    await test.step('Sort WhatsApp templates by ID', async () => {
      await this.idHeader.click();
      await this.waitIdle();
    });
  }

  async sortByName() {
    await test.step('Sort WhatsApp templates by name', async () => {
      await this.nameHeader.click();
      await this.waitIdle();
    });
  }

  async sortByCategory() {
    await test.step('Sort WhatsApp templates by category', async () => {
      await this.categoryHeader.click();
      await this.waitIdle();
    });
  }

  async sortByFormat() {
    await test.step('Sort WhatsApp templates by format', async () => {
      await this.formatHeader.click();
      await this.waitIdle();
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp templates summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.createButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.nameFilter).toBeVisible();
      await expect(this.categoryFilter).toBeVisible();
      await expect(this.formatFilter).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const firstRow = await this.getFirstRowSummary();
      expect(firstRow.id).toMatch(/^\d+$/);
      expect(firstRow.name).not.toBe('');
      expect(firstRow.category).not.toBe('');
      expect(firstRow.format).not.toBe('');
      expect(firstRow.status).not.toBe('');
      expect(['true', 'false']).toContain(firstRow.isDefault);
    });
  }

  async expectSortedByIdAsc() {
    await test.step('Expect WhatsApp templates ID sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 0);
          const normalized = values.map((value) => Number(value));
          const sorted = [...normalized].sort((left, right) => left - right);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByIdDesc() {
    await test.step('Expect WhatsApp templates ID sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 0);
          const normalized = values.map((value) => Number(value));
          const sorted = [...normalized].sort((left, right) => right - left);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByNameAsc() {
    await test.step('Expect WhatsApp templates name sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 1);
          const normalized = values.map((value) => value.toLowerCase().replaceAll('_', '\uffff'));
          const sorted = [...normalized].sort((left, right) =>
            left < right ? -1 : left > right ? 1 : 0
          );
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByNameDesc() {
    await test.step('Expect WhatsApp templates name sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 1);
          const normalized = values.map((value) => value.toLowerCase().replaceAll('_', '\uffff'));
          const sorted = [...normalized].sort((left, right) =>
            left < right ? 1 : left > right ? -1 : 0
          );
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByCategoryAsc() {
    await test.step('Expect WhatsApp templates category sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 2);
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByCategoryDesc() {
    await test.step('Expect WhatsApp templates category sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 2);
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByFormatAsc() {
    await test.step('Expect WhatsApp templates format sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 3);
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByFormatDesc() {
    await test.step('Expect WhatsApp templates format sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 3);
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectNameSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp templates search by name works', async () => {
      const firstName = await this.getFirstRowName();

      await this.clickReset();
      await this.setName(firstName);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowName()).toLowerCase()).toContain(firstName.toLowerCase());
    });
  }

  async expectCategorySearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp templates search by category works', async () => {
      const firstCategory = await this.getFirstRowCategory();

      await this.clickReset();
      await this.setCategory(firstCategory);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowCategory()).toLowerCase()).toContain(
        firstCategory.toLowerCase()
      );
    });
  }

  async expectFormatSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp templates search by format works', async () => {
      const firstFormat = await this.getFirstRowFormat();

      await this.clickReset();
      await this.setFormat(firstFormat);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowFormat()).toLowerCase()).toContain(firstFormat.toLowerCase());
    });
  }
}

export type { WhatsAppTemplateRowSummary };
