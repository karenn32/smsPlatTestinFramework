import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';

export class WhatsAppMetaFlowsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly nameFilterInput: Locator;
  readonly statusSelect: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  private readonly tableColumns = {
    name: 2,
    category: 3,
    status: 4,
    imported: 5,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.nameFilterInput = this.filtersPanel.locator('input[placeholder="Name"]').first();
    this.statusSelect = this.filtersPanel.locator('.p-select').first();
    this.tableRoot = this.getByDataTest('whatsapp-meta-flows-table-root');
    this.tableBody = this.getByDataTest('whatsapp-meta-flows-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest('whatsapp-meta-flows-table-page-report').first();
  }

  async expectLoaded() {
    await test.step('Expect Flows On WhatsApp Manager page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Flows On WhatsApp Manager');
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.nameFilterInput).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp meta flows page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp meta flows rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getFirstRowName(): Promise<string> {
    return test.step('Get first WhatsApp meta flow name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.name);
    });
  }

  async getFirstRowCategory(): Promise<string> {
    return test.step('Get first WhatsApp meta flow category', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.category);
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first WhatsApp meta flow status', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.status);
    });
  }

  async getFirstRowImported(): Promise<string> {
    return test.step('Get first WhatsApp meta flow imported state', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.imported);
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp meta flows summary displayed', async () => {
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.nameFilterInput).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
      expect(await this.getFirstRowName()).not.toBe('');
      expect(await this.getFirstRowCategory()).not.toBe('');
      expect(await this.getFirstRowStatus()).not.toBe('');
      expect(await this.getFirstRowImported()).toMatch(/Yes|No/);
    });
  }
}
