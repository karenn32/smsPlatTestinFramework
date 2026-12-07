import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

const INCOMING_REPORTS_API_URL_PART = '/incoming-report';

export class IncomingReportsPage extends BasePage {
  private readonly tableColumns = {
    id: 1,
    createdAt: 2,
    status: 3,
    download: 4,
  } as const;

  private readonly tableSortColumns = {
    id: 0,
    createdAt: 1,
    status: 2,
    download: 3,
  } as const;

  readonly card: Locator;
  readonly filtersPanel: Locator;
  readonly filtersPanelToggleIcon: Locator;
  readonly primitiveFiltersSearchBtn: Locator;
  readonly primitiveFiltersResetBtn: Locator;

  readonly filterCreatedAt: Locator;
  readonly datePickerPanel: Locator;
  readonly datePickerTodayButton: Locator;

  readonly tableRoot: Locator;
  readonly tableBody: Locator;

  readonly columnId: Locator;
  readonly columnCreatedAt: Locator;

  readonly sortIconId: Locator;
  readonly sortIconCreatedAt: Locator;

  readonly paginatorRoot: Locator;
  readonly paginatorContent: Locator;
  readonly firstPageBtn: Locator;
  readonly prevPageBtn: Locator;
  readonly pagesContainer: Locator;
  readonly nextPageBtn: Locator;
  readonly lastPageBtn: Locator;
  readonly pageButtons: Locator;
  readonly pageReport: Locator;
  readonly rowsPerPageDropdown: Locator;

  constructor(page: Page) {
    super(page);

    this.card = this.getByDataTest('incoming-report-files-card');

    this.filtersPanel = this.getByDataTest('incoming-report-files-filters');
    this.filtersPanelToggleIcon = this.getByDataTest('primitive-filters-toggle-icon');
    this.primitiveFiltersSearchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.primitiveFiltersResetBtn = this.getByDataTest('primitive-filters-reset-btn');

    this.filterCreatedAt = this.getByDataTest('filter-created-at-datepicker');
    this.datePickerPanel = this.page.locator('.p-datepicker-panel[role="dialog"]');
    this.datePickerTodayButton = this.datePickerPanel.locator('button.p-datepicker-today-button');

    this.tableRoot = this.getByDataTest('incoming-report-files-table-root');
    this.tableBody = this.getByDataTest('incoming-report-files-table-tbody');

    this.columnId = this.getByDataTest('column-id-report');
    this.columnCreatedAt = this.getByDataTest('column-created-at');

    this.sortIconId = this.getByDataTest('filter-id-report-sort-icon');
    this.sortIconCreatedAt = this.getByDataTest('filter-created-at-sort-icon');

    this.paginatorRoot = this.getByDataTest('incoming-report-files-table-paginator-root').first();
    this.paginatorContent = this.getByDataTest(
      'incoming-report-files-table-paginator-content'
    ).first();
    this.firstPageBtn = this.getByDataTest('incoming-report-files-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('incoming-report-files-table-prev-page').first();
    this.pagesContainer = this.getByDataTest('incoming-report-files-table-pages').first();
    this.nextPageBtn = this.getByDataTest('incoming-report-files-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('incoming-report-files-table-last-page').first();
    this.pageButtons = this.getByDataTest('incoming-report-files-table-page-button');
    this.pageReport = this.getByDataTest('incoming-report-files-table-page-report').first();
    this.rowsPerPageDropdown = this.getByDataTest(
      'incoming-report-files-table-rows-per-page-dropdown'
    ).first();
  }

  async gotoIncomingReports(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/incoming-reports`);
    await this.tableRoot.waitFor();
  }

  async open(): Promise<void> {
    await this.gotoIncomingReports();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.card).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  async verifyDownloadBtnVisible(visible = true) {
    const l = this.getByDataTest('download-button').first();
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyDownloadReportBtnVisible(visible = true) {
    const l = this.getByDataTest('download-report-button').first();
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async reloadAndWaitTable(): Promise<void> {
    const listResp = this.page
      .waitForResponse(
        (r) => r.url().includes(INCOMING_REPORTS_API_URL_PART) && r.request().method() === 'GET',
        { timeout: 15_000 }
      )
      .catch(() => null);

    await this.page.reload();
    await this.expectLoaded();

    await listResp;
    await this.page.waitForTimeout(150);
  }

  async reloadUntilHasRows(params?: { timeout?: number; intervals?: number[] }): Promise<void> {
    const timeout = params?.timeout ?? 60_000;
    const intervals = params?.intervals ?? [500, 1000, 1500, 2000, 3000];

    await expect
      .poll(
        async () => {
          await this.reloadAndWaitTable();
          return await this.tableRows.count();
        },
        { timeout, intervals }
      )
      .toBeGreaterThan(0);
  }

  getTableRow(index: number): Locator {
    return this.getByDataTest(`incoming-report-files-table-row-${index}`);
  }

  get tableRows(): Locator {
    return this.tableBody.locator('tr');
  }

  async expectHasRows(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible({ timeout: 10_000 });
  }

  async resetAndEnsureRows(): Promise<void> {
    await this.clickReset();
    await this.reloadUntilHasRows({ timeout: 60_000 });
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async getFirstRowId(): Promise<string> {
    return this.getCellText(this.tableRows, 0, this.tableColumns.id);
  }

  async getFirstRowCreatedAt(): Promise<string> {
    return this.getCellText(this.tableRows, 0, this.tableColumns.createdAt);
  }

  async getFirstRowStatus(): Promise<string> {
    const cell = this.getTableRow(0).locator('[data-test^="badge-"]');
    return (await cell.innerText()).trim();
  }

  async sortById(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
    await Promise.all([
      this.waitForIncomingReportsTableReload(10_000).catch(() => undefined),
      this.columnId.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.id, before);
  }

  async sortByCreatedAt(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.createdAt);
    await Promise.all([
      this.waitForIncomingReportsTableReload(10_000).catch(() => undefined),
      this.columnCreatedAt.click(),
    ]);
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.createdAt,
      before
    );
  }

  async expectSortedByIdAsc(): Promise<void> {
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'asc');
  }

  async expectSortedByIdDesc(): Promise<void> {
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'desc');
  }

  async expectSortedByCreatedAtAsc(): Promise<void> {
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.createdAt, 'asc');
  }

  async expectSortedByCreatedAtDesc(): Promise<void> {
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.createdAt, 'desc');
  }

  async setCreatedAtTodayViaDatepicker(): Promise<void> {
    await this.filterCreatedAt.click();
    await expect(this.datePickerPanel).toBeVisible();
    await this.datePickerTodayButton.click();
  }

  async clickSearch(): Promise<void> {
    await Promise.all([
      this.waitForIncomingReportsTableReload(10_000).catch(() => undefined),
      this.primitiveFiltersSearchBtn.click(),
    ]);
    await this.waitIdle();
  }

  async clickReset(): Promise<void> {
    await Promise.all([
      this.waitForIncomingReportsTableReload(10_000).catch(() => undefined),
      this.primitiveFiltersResetBtn.click(),
    ]);
    await this.waitIdle();
  }

  async expectFiltersCleared(): Promise<void> {
    await expect(this.filterCreatedAt.locator('input')).toHaveValue('');
  }

  async clickFirstDownloadButton(): Promise<void> {
    const rowCount = await this.getRowCount();
    for (let i = 0; i < rowCount; i += 1) {
      const row = this.getTableRow(i);
      const downloadButton = row.locator('[data-test="download-button"]');
      if ((await downloadButton.count()) > 0 && (await downloadButton.isVisible())) {
        await downloadButton.click();
        return;
      }
    }
    throw new Error('No download button found in incoming reports table');
  }

  private async waitForIncomingReportsTableReload(timeoutMs = 10_000): Promise<void> {
    const response = await this.page.waitForResponse(
      (r) => r.url().includes(INCOMING_REPORTS_API_URL_PART) && r.request().method() === 'GET',
      { timeout: timeoutMs }
    );
    if (!response.ok()) {
      throw new Error(`Incoming reports reload failed: ${response.status()}`);
    }
  }
}
