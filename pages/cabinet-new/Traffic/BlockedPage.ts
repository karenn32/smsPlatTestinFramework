import { Locator, Page, expect, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

const BLOCKED_API_URL_PART = '/blocked';

export class BlockedPage extends BasePage {
  private readonly tableColumns = {
    id: 1,
    direction: 2,
    phone: 3,
    sender: 4,
    textSms: 5,
    dateReceive: 6,
    error: 7,
  } as const;

  private readonly tableSortColumns = {
    id: 0,
    direction: 1,
    phone: 2,
    sender: 3,
    textSms: 4,
    dateReceive: 5,
    error: 6,
  } as const;

  // Main container
  readonly card: Locator;

  // Filter panel
  readonly filtersPanel: Locator;
  readonly filtersPanelToggleIcon: Locator;
  readonly primitiveFiltersSearchBtn: Locator;
  readonly primitiveFiltersResetBtn: Locator;

  // Action buttons
  readonly actionExportBtn: Locator;

  // Filter fields
  readonly filterDirection: Locator;
  readonly filterPhone: Locator;
  readonly filterSender: Locator;
  readonly filterTextSms: Locator;
  readonly filterDateReceive: Locator;
  readonly filterDateReceiveInput: Locator;

  // Datepicker
  readonly datePickerPanel: Locator;
  readonly datePickerTodayButton: Locator;

  // Table
  readonly tableRoot: Locator;
  readonly tableBody: Locator;

  // Table columns
  readonly columnId: Locator;
  readonly columnDirection: Locator;
  readonly columnPhone: Locator;
  readonly columnSender: Locator;
  readonly columnTextSms: Locator;
  readonly columnDateReceive: Locator;
  readonly columnError: Locator;

  // Sort icons
  readonly sortIconId: Locator;
  readonly sortIconPhone: Locator;
  readonly sortIconSender: Locator;
  readonly sortIconTextSms: Locator;
  readonly sortIconDateReceive: Locator;
  readonly sortIconError: Locator;

  // Paginator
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

  // Flash alert (success)
  readonly flashAlertSuccessIcon: Locator;
  readonly flashAlertMessage: Locator;

  // Empty state
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Main container
    this.card = this.getByDataTest('blocked-page-card');

    // Filter panel
    this.filtersPanel = this.getByDataTest('blocked-page-filters');
    this.filtersPanelToggleIcon = this.getByDataTest('primitive-filters-toggle-icon');
    this.primitiveFiltersSearchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.primitiveFiltersResetBtn = this.getByDataTest('primitive-filters-reset-btn');

    // Action buttons
    this.actionExportBtn = this.getByDataTest('action-button-export');

    // Filter fields
    this.filterDirection = this.getByDataTest('filter-direction-select');
    this.filterPhone = this.getByDataTest('filter-phone-input');
    this.filterSender = this.getByDataTest('filter-sender-input');
    this.filterTextSms = this.getByDataTest('filter-text-sms-input');
    this.filterDateReceive = this.getByDataTest('filter-date-receive-input');
    this.filterDateReceiveInput = this.filterDateReceive.locator('input');

    // Datepicker
    this.datePickerPanel = this.page.locator('.p-datepicker-panel[role="dialog"]');
    this.datePickerTodayButton = this.datePickerPanel.locator('button.p-datepicker-today-button');

    // Table
    this.tableRoot = this.getByDataTest('blocked-page-table-root');
    this.tableBody = this.getByDataTest('blocked-page-table-tbody');

    // Table columns
    this.columnId = this.getByDataTest('column-id');
    this.columnDirection = this.getByDataTest('column-direction');
    this.columnPhone = this.getByDataTest('column-phone');
    this.columnSender = this.getByDataTest('column-sender');
    this.columnTextSms = this.getByDataTest('column-text-sms');
    this.columnDateReceive = this.getByDataTest('column-date-receive');
    this.columnError = this.getByDataTest('column-column-error');

    // Sort icons
    this.sortIconId = this.getByDataTest('filter-id-sort-icon');
    this.sortIconPhone = this.getByDataTest('filter-phone-sort-icon');
    this.sortIconSender = this.getByDataTest('filter-sender-sort-icon');
    this.sortIconTextSms = this.getByDataTest('filter-text-sms-sort-icon');
    this.sortIconDateReceive = this.getByDataTest('filter-date-receive-sort-icon');
    this.sortIconError = this.getByDataTest('filter-column-error-sort-icon');

    // Paginator (use .first() to avoid strict-mode violation)
    this.paginatorRoot = this.getByDataTest('blocked-page-table-paginator-root').first();
    this.paginatorContent = this.getByDataTest('blocked-page-table-paginator-content').first();
    this.firstPageBtn = this.getByDataTest('blocked-page-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('blocked-page-table-prev-page').first();
    this.pagesContainer = this.getByDataTest('blocked-page-table-pages').first();
    this.nextPageBtn = this.getByDataTest('blocked-page-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('blocked-page-table-last-page').first();
    this.pageButtons = this.getByDataTest('blocked-page-table-page-button');
    this.pageReport = this.getByDataTest('blocked-page-table-page-report').first();
    this.rowsPerPageDropdown = this.getByDataTest(
      'blocked-page-table-rows-per-page-dropdown'
    ).first();

    // Empty state
    this.emptyMessage = this.getByDataTest('blocked-page-table-empty');

    // Flash alert
    this.flashAlertSuccessIcon = this.getByDataTest('flash-alert-success-icon');
    this.flashAlertMessage = this.getByDataTest('flash-alert-message');
  }

  /**
   * Navigate to Blocked SMS page
   */
  async gotoBlocked(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/blocked-sms`);
    await this.tableRoot.waitFor();
  }

  /**
   * Open Blocked SMS page
   */
  async open(): Promise<void> {
    await this.gotoBlocked();
  }

  /**
   * Expect page is loaded
   */
  async expectLoaded(): Promise<void> {
    await expect(this.card).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  /**
   * Reload and wait for table to load
   */
  async reloadAndWaitTable(): Promise<void> {
    const listResp = this.page
      .waitForResponse(
        (r) => r.url().includes(BLOCKED_API_URL_PART) && r.request().method() === 'GET',
        { timeout: 15_000 }
      )
      .catch(() => null);

    await this.page.reload();
    await this.expectLoaded();

    await listResp;
    await this.page.waitForTimeout(150);
  }

  /**
   * Reload until at least one row appears in the table
   */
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

  /**
   * Get table row by index (0-based)
   */
  getTableRow(index: number): Locator {
    return this.getByDataTest(`blocked-page-table-row-${index}`);
  }

  /**
   * Get all table rows locator
   */
  get tableRows(): Locator {
    return this.tableBody.locator('tr:not(.p-datatable-empty-message)');
  }

  /**
   * Expect table has at least one row
   */
  async expectHasRows(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible({ timeout: 10_000 });
  }

  /**
   * Reset filters and ensure rows exist
   */
  async resetAndEnsureRows(): Promise<void> {
    await this.clickReset();
    await this.reloadUntilHasRows({ timeout: 60_000 });
  }

  /**
   * Get first row ID
   */
  async getFirstRowId(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.id);
  }

  /**
   * Get first row phone
   */
  async getFirstRowPhone(): Promise<string> {
    const cell = this.getTableRow(0).locator('[data-test="phone-number"]');
    return (await cell.innerText()).trim();
  }

  /**
   * Get first row sender
   */
  async getFirstRowSender(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.sender);
  }

  /**
   * Get first row text SMS
   */
  async getFirstRowTextSms(): Promise<string> {
    const cell = this.getTableRow(0).locator('[data-test="text-sms-content"]');
    return (await cell.innerText()).trim();
  }

  /**
   * Get first row date receive
   */
  async getFirstRowDateReceive(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.dateReceive);
  }

  /**
   * Get first row error
   */
  async getFirstRowError(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.error);
  }

  // ====================== Sorting Methods ======================

  async sortById(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.columnId.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.id, before);
  }

  async sortByPhone(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.phone);
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.columnPhone.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.phone, before);
  }

  async sortBySender(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.sender);
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.columnSender.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.sender, before);
  }

  async sortByTextSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.textSms);
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.columnTextSms.click(),
    ]);
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.textSms,
      before
    );
  }

  async sortByDateReceive(): Promise<void> {
    const before = await this.getTableColumnValues(
      this.tableRows,
      this.tableSortColumns.dateReceive
    );
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.columnDateReceive.click(),
    ]);
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.dateReceive,
      before
    );
  }

  async sortByError(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.error);
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.columnError.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.error, before);
  }

  // ====================== Sort Expectations ======================

  async expectSortedByIdAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
          const nums = values.map(Number).filter((n) => !Number.isNaN(n));
          const sorted = [...nums].sort((a, b) => a - b);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByIdDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
          const nums = values.map(Number).filter((n) => !Number.isNaN(n));
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByPhoneAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.phone
          );
          const nums = values.map(Number).filter((n) => !Number.isNaN(n));
          const sorted = [...nums].sort((a, b) => a - b);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.phone
          );
          const nums = values.map(Number).filter((n) => !Number.isNaN(n));
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedBySenderAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.sender
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedBySenderDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.sender
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByTextSmsAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.textSms
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByTextSmsDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.textSms
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByDateReceiveAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.dateReceive
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByDateReceiveDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.dateReceive
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByErrorAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.error
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByErrorDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.error
          );
          const normalized = values.map((v) => v.toLowerCase());
          const sorted = [...normalized].sort((a, b) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  // ====================== Pagination ======================

  async goNextPageIfPossible(): Promise<void> {
    await expect(this.paginatorRoot).toBeVisible();
    if (await this.nextPageBtn.isVisible()) {
      const enabled = await this.nextPageBtn.isEnabled().catch(() => false);
      if (!enabled) return;
      await Promise.all([
        this.waitForBlockedTableReload(15_000).catch(() => undefined),
        this.nextPageBtn.click(),
      ]);
      await this.expectHasRows();
    }
  }

  /**
   * Click next page button
   */
  async clickNextPage(): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(15_000).catch(() => undefined),
      this.nextPageBtn.click(),
    ]);
  }

  /**
   * Click previous page button
   */
  async clickPrevPage(): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(15_000).catch(() => undefined),
      this.prevPageBtn.click(),
    ]);
  }

  /**
   * Click first page button
   */
  async clickFirstPage(): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(15_000).catch(() => undefined),
      this.firstPageBtn.click(),
    ]);
  }

  /**
   * Click last page button
   */
  async clickLastPage(): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(15_000).catch(() => undefined),
      this.lastPageBtn.click(),
    ]);
  }

  /**
   * Get page button by page number
   */
  getPageButton(pageNumber: number): Locator {
    return this.pagesContainer.locator('button', { hasText: pageNumber.toString() });
  }

  /**
   * Click to navigate to specific page
   */
  async goToPage(pageNumber: number): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(15_000).catch(() => undefined),
      this.getPageButton(pageNumber).click(),
    ]);
  }

  // ====================== Filters ======================

  /**
   * Set Phone filter value
   */
  async setPhone(value: string): Promise<void> {
    await this.filterPhone.fill(value);
  }

  /**
   * Set Sender filter value
   */
  async setSender(value: string): Promise<void> {
    await this.filterSender.fill(value);
  }

  /**
   * Set Text SMS filter value
   */
  async setTextSms(value: string): Promise<void> {
    await this.filterTextSms.fill(value);
  }

  /**
   * Set Date Receive filter value
   */
  async setDateReceive(value: string): Promise<void> {
    await this.filterDateReceiveInput.fill(value);
  }

  async setDateReceiveTodayViaDatepicker(): Promise<void> {
    const today = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());

    await this.filterDateReceiveInput.click();
    await this.page.keyboard.press('Escape');
    await expect(this.datePickerPanel).toBeHidden({ timeout: 5_000 }).catch(() => undefined);
    await this.filterDateReceiveInput.fill(`${today} 00:00 - ${today} 23:59`);
    await this.filterDateReceiveInput.press('Enter');
  }

  /**
   * Expect filters are cleared
   */
  async expectFiltersCleared(): Promise<void> {
    await expect(this.filterPhone).toHaveValue('');
    await expect(this.filterSender).toHaveValue('');
    await expect(this.filterTextSms).toHaveValue('');
    await expect(this.filterDateReceiveInput).toHaveValue('');
  }

  // ====================== Filter Aliases ======================

  get phoneFilter(): Locator {
    return this.filterPhone;
  }

  get senderFilter(): Locator {
    return this.filterSender;
  }

  get textSmsFilter(): Locator {
    return this.filterTextSms;
  }

  get directionFilter(): Locator {
    return this.filterDirection;
  }

  get dateFilter(): Locator {
    return this.filterDateReceive;
  }

  // ====================== Column Headers ======================

  get idColumnHeader(): Locator {
    return this.columnId;
  }

  get phoneColumnHeader(): Locator {
    return this.columnPhone;
  }

  get senderColumnHeader(): Locator {
    return this.columnSender;
  }

  get textSmsColumnHeader(): Locator {
    return this.columnTextSms;
  }

  get dateReceiveColumnHeader(): Locator {
    return this.columnDateReceive;
  }

  get errorColumnHeader(): Locator {
    return this.columnError;
  }

  // ====================== Action Buttons Aliases ======================

  get exportButton(): Locator {
    return this.actionExportBtn;
  }

  // ====================== Paginator Container Alias ======================

  get paginatorContainer(): Locator {
    return this.paginatorRoot;
  }

  // ====================== Actions ======================

  private async waitForBlockedTableReload(timeout = 7_000): Promise<void> {
    const respPromise = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(BLOCKED_API_URL_PART) &&
          r.request().method() !== 'OPTIONS' &&
          ['GET', 'POST'].includes(r.request().method()),
        { timeout }
      )
      .catch(() => null);

    const resp = await respPromise;
    if (!resp) return;

    if (!resp.ok()) {
      throw new Error(
        `Blocked table reload failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`
      );
    }

    await this.page.waitForTimeout(50);
  }

  private async hasAnyPrimitiveFilterValue(): Promise<boolean> {
    const tryGet = async (loc: Locator): Promise<string> => {
      try {
        return (await loc.inputValue()).trim();
      } catch {
        return '';
      }
    };

    const [phone, sender, textSms, dateReceive] = await Promise.all([
      tryGet(this.filterPhone),
      tryGet(this.filterSender),
      tryGet(this.filterTextSms),
      tryGet(this.filterDateReceiveInput),
    ]);

    return Boolean(phone || sender || textSms || dateReceive);
  }

  /**
   * Click search button to apply filters and wait for table reload
   */
  async clickSearch(): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(10_000),
      this.primitiveFiltersSearchBtn.click(),
    ]);
  }

  /**
   * Click reset button to clear filters and wait for table reload
   */
  async clickReset(): Promise<void> {
    await Promise.all([
      this.waitForBlockedTableReload(10_000).catch(() => undefined),
      this.primitiveFiltersResetBtn.click(),
    ]);
  }

  /**
   * Click Export button
   */
  async clickExport(): Promise<void> {
    await this.actionExportBtn.click();
  }

  /**
   * Expect success flash alert is visible
   */
  async expectSuccessFlashAlert(): Promise<void> {
    await expect(this.flashAlertSuccessIcon).toBeVisible({ timeout: 10_000 });
  }

  /**
   * Toggle filters panel
   */
  async toggleFiltersPanel(): Promise<void> {
    await this.filtersPanelToggleIcon.click();
  }

  /**
   * Get number of visible table rows
   */
  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  /**
   * Wait for table to have at least one row
   */
  async waitForRows(timeout = 30_000): Promise<void> {
    await expect(this.tableBody.locator('tr').first()).toBeVisible({ timeout });
  }

  async verifySMSinList(message: string) {
    await test.step(`Verify SMS with text "${message}" is visible in the list`, async () => {
    const l = this.page.getByText(message).first();
    try {
      await expect(l).toBeVisible();
    } catch {
      await this.reload(2000)
      await expect(l).toBeVisible();
    }
    });
  }
}
