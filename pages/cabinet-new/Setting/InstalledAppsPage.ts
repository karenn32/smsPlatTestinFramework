import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class InstalledAppsPage extends BasePage {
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

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // ====== TABLE SORT ICONS ======
  readonly idSortIcon: Locator;
  readonly statusSortIcon: Locator;
  readonly commandSortIcon: Locator;
  readonly categorySortIcon: Locator;
  readonly option1SortIcon: Locator;

  // ====== TABLE SORT HEADERS ======
  readonly idSortHeader: Locator;
  readonly statusSortHeader: Locator;
  readonly commandSortHeader: Locator;
  readonly categorySortHeader: Locator;
  readonly option1SortHeader: Locator;

  // ====== PAGINATION ======
  readonly pageReport: Locator;

  // ====== FOOTER ======
  readonly footer: Locator;
  readonly version: Locator;

  // ====== COLUMN INDEXES (0-based td index) ======
  private readonly tableColumns = {
    id: 0,
    logo: 1,
    status: 2,
    command: 3,
    category: 4,
    option1: 5,
    actions: 6,
  } as const;

  private readonly tableSortColumns = {
    id: 0,
    status: 2,
    command: 3,
    category: 4,
    option1: 5,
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

    this.filtersPanel = this.getByDataTest('installed-page-filters');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');

    this.categoriesSelect = this.getByDataTest('filter-categories');

    this.tableRoot = this.getByDataTest('installed-page-table-root');
    this.tableBody = this.getByDataTest('installed-page-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.idSortIcon = this.getByDataTest('filter-id-sort-icon');
    this.statusSortIcon = this.getByDataTest('filter-status-sort-icon');
    this.commandSortIcon = this.getByDataTest('filter-command-sort-icon');
    this.categorySortIcon = this.getByDataTest('filter-category-sort-icon');
    this.option1SortIcon = this.getByDataTest('filter-option1-sort-icon');

    this.idSortHeader = this.getByDataTest('column-id');
    this.statusSortHeader = this.getByDataTest('column-status');
    this.commandSortHeader = this.getByDataTest('column-command');
    this.categorySortHeader = this.getByDataTest('column-category');
    this.option1SortHeader = this.getByDataTest('column-option1');

    this.pageReport = this.getByDataTest('installed-page-table-page-report').first();

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/setting/market-place/installed`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/market-place\/installed\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Installed Apps');
    await expect(this.tableRoot).toBeVisible();
  }

  async expectHasRows() {
    await expect(this.tableRows.first()).toBeVisible();
  }

  // ====== SORTING ======

  async sortById() {
    await this.idSortHeader.click();
    await this.waitIdle();
  }

  async sortByStatus() {
    await this.statusSortHeader.click();
    await this.waitIdle();
  }

  async sortByCommand() {
    await this.commandSortHeader.click();
    await this.waitIdle();
  }

  async sortByCategory() {
    await this.categorySortHeader.click();
    await this.waitIdle();
  }

  async sortByOption1() {
    await this.option1SortHeader.click();
    await this.waitIdle();
  }

  async expectSortedByIdAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
          const nums = values.map(Number);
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
          const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByStatusAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.status
          );
          const sorted = [...values].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByStatusDesc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.status
          );
          const sorted = [...values].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByCommandAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.command
          );
          const sorted = [...values].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByCommandDesc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.command
          );
          const sorted = [...values].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByCategoryAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.category
          );
          const sorted = [...values].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByCategoryDesc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.category
          );
          const sorted = [...values].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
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

  async getFirstRowStatus() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.status);
    return (await cell.innerText()).trim();
  }

  async getFirstRowCommand() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.command);
    return (await cell.innerText()).trim();
  }

  async getFirstRowCategory() {
    const cell = this.tableRows.first().locator('td').nth(this.tableColumns.category);
    return (await cell.innerText()).trim();
  }

  async getInstalledIdByOption1(option1: string) {
    return test.step(`Get installed app ID by Option 1 "${option1}"`, async () => {
      const row = this.tableRows.filter({
        has: this.page.getByText(option1, { exact: true }),
      });

      await expect(row).toHaveCount(1);

      const idText = (await row.locator('td').nth(this.tableColumns.id).innerText()).trim();
      const id = Number(idText);
      expect(id, `Installed app ID must be numeric, received "${idText}"`).toBeGreaterThan(0);

      return id;
    });
  }

  // ====== ACTION MENU ======

  async openActionMenuForRow(rowId: number | string) {
    await this.getByDataTest(`installed-page-table-action-menu-root-${rowId}`).click();
  }

  async clickViewForRow(rowId: number | string) {
    await this.openActionMenuForRow(rowId);
    const list = this.getByDataTest(`installed-page-table-action-menu-list-${rowId}`);
    await list.locator('[data-test="installed-page-table-action-menu-item-view"]').click();
  }

  async clickEditForRow(rowId: number | string) {
    await this.openActionMenuForRow(rowId);
    const list = this.getByDataTest(`installed-page-table-action-menu-list-${rowId}`);
    await list.locator('[data-test="installed-page-table-action-menu-item-edit"]').click();
  }
}
