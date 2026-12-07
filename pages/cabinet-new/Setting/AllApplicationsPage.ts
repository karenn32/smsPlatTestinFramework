import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class AllApplicationsPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;
  readonly helpPopoverButton: Locator;

  // ====== FILTERS PANEL ======
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // ====== FILTER FIELDS ======
  readonly categoriesSelect: Locator;
  readonly priceSelect: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // ====== PAGINATION ======
  readonly pageReport: Locator;

  // ====== FOOTER ======
  readonly footer: Locator;
  readonly version: Locator;

  // ====== COLUMN INDEXES (0-based td index) ======
  private readonly tableColumns = {
    id: 0,
    logo: 1,
    app: 2,
    categories: 3,
    url: 4,
    price: 5,
    actions: 6,
  } as const;

  constructor(page: Page) {
    super(page);

    this.layoutMain = this.getByDataTest('layout-main');
    this.generalData = this.getByDataTest('general-data');
    this.contentRoot = this.getByDataTest('content');

    this.breadcrumbs = this.getByDataTest('breadcrumbs');
    this.titleSection = this.getByDataTest('title-section');
    this.pageTitle = this.getByDataTest('page-title');
    this.helpPopoverButton = this.getByDataTest('page-help-popover-button');

    this.filtersPanel = this.getByDataTest('applications-page-filters');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');

    this.categoriesSelect = this.getByDataTest('filter-categories');
    this.priceSelect = this.getByDataTest('filter-prices');

    this.tableRoot = this.getByDataTest('applications-page-table-root');
    this.tableBody = this.getByDataTest('applications-page-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.pageReport = this.getByDataTest('applications-page-table-page-report').first();

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/setting/market-place/applications`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/market-place\/applications\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Apps');
    await expect(this.tableRoot).toBeVisible();
  }

  async expectHasRows() {
    await expect(this.tableRows.first()).toBeVisible();
  }

  // ====== FILTERING ======

  async selectCategory(category: string) {
    await this.categoriesSelect.click();
    const overlay = this.page.locator('.p-multiselect-overlay');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('.p-multiselect-filter').fill(category);
    await overlay.locator('[role="option"]').first().waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]').first().click();
  }

  async selectPrice(price: string) {
    await this.priceSelect.click();
    const overlay = this.page.locator('.p-select-overlay');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]', { hasText: new RegExp(`^${price}$`, 'i') }).click();
  }

  async clickSearch() {
    await this.searchButton.click();
    await this.waitIdle();
  }

  async clickReset() {
    await this.resetButton.click();
    await this.waitIdle();
  }

  // ====== DATA ACCESS ======

  async getFirstRowId() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.id);
    return (await cell.innerText()).trim();
  }

  async getFirstRowAppName() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.app);
    return (await cell.innerText()).trim();
  }

  async getFirstRowCategory() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.categories);
    return (await cell.innerText()).trim();
  }

  async getFirstRowPrice() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.price);
    return (await cell.locator('[data-test="price-badge"]').innerText()).trim();
  }

  // ====== ACTIONS ======

  async clickInstallForRow(rowIndex: number) {
    const row = this.tableRows.nth(rowIndex);
    await row.locator('[data-test="navigate-to-create-page-button"]').click();
  }

  async clickInstallForFirstRow() {
    await this.clickInstallForRow(0);
  }

  async clickInstallForApp(idApp: number | string) {
    const row = this.tableRows.filter({
      has: this.page.locator('td').filter({ hasText: new RegExp(`^${idApp}$`) }),
    });
    await row.locator('[data-test="navigate-to-create-page-button"]').click();
  }
}
