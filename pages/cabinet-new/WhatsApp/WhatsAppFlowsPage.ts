import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppFlowsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly metaFlowsButton: Locator;
  readonly toggleFiltersButton: Locator;
  readonly nameFilterInput: Locator;
  readonly categoriesMultiSelect: Locator;
  readonly statusSelect: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorRoot: Locator;
  readonly paginatorReport: Locator;
  private readonly tableColumns = {
    name: 2,
    category: 3,
    status: 4,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole('heading', { name: 'WhatsApp Flows', exact: true });
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.metaFlowsButton = page.getByRole('button', { name: 'Meta flows', exact: true });
    this.toggleFiltersButton = this.filtersPanel.locator('.p-panel-toggle-button');
    this.nameFilterInput = this.filtersPanel.locator('input[placeholder="Name"]').first();
    this.categoriesMultiSelect = this.filtersPanel.locator('.p-multiselect').first();
    this.statusSelect = this.filtersPanel.locator('.p-select').first();
    this.tableRoot = this.getByDataTest('smpp-data-table-root');
    this.tableBody = this.getByDataTest('smpp-data-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorRoot = this.getByDataTest('smpp-data-table-paginator-root').first();
    this.paginatorReport = this.getByDataTest('smpp-data-table-page-report').first();
  }

  async open() {
    await test.step('Open WhatsApp Flows page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/flows`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Flows page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Flows');
      await expect(this.helpButton).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.metaFlowsButton).toBeVisible();
      await expect(this.nameFilterInput).toBeVisible();
      await expect(this.categoriesMultiSelect).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp flows page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp flows rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getFirstRowName(): Promise<string> {
    return test.step('Get first WhatsApp flow name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.name);
    });
  }

  async getFirstRowCategory(): Promise<string> {
    return test.step('Get first WhatsApp flow category', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.category);
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first WhatsApp flow status', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.status);
    });
  }

  async openMetaFlows() {
    await test.step('Open Flows On WhatsApp Manager page', async () => {
      await this.metaFlowsButton.click();
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp flows summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.metaFlowsButton).toBeVisible();
      await expect(this.nameFilterInput).toBeVisible();
      await expect(this.categoriesMultiSelect).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
      expect(await this.getFirstRowName()).not.toBe('');
      expect(await this.getFirstRowCategory()).not.toBe('');
      expect(await this.getFirstRowStatus()).not.toBe('');
    });
  }
}
