import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

const WAITING_SMS_API_URL_PART = '/waiting-sms';

export class WaitingPage extends BasePage {
  private readonly tableColumns = {
    checkbox: 1,
    id: 2,
    campaign: 3,
    sender: 4,
    phone: 5,
    timePutTurn: 6,
    textSms: 7,
  } as const;

  private readonly tableSortColumns = {
    checkbox: 0,
    id: 1,
    campaign: 2,
    sender: 3,
    phone: 4,
    timePutTurn: 5,
    textSms: 6,
  } as const;

  // Main container
  readonly card: Locator;

  // Filter panel
  readonly filtersPanel: Locator;
  readonly filtersPanelToggleIcon: Locator;
  readonly primitiveFiltersSearchBtn: Locator;
  readonly primitiveFiltersResetBtn: Locator;
  readonly actionResendAllBtn: Locator;
  readonly actionDeleteSelectedBtn: Locator;

  // Filter fields
  readonly filterSmsId: Locator;
  readonly filterSmsCampaign: Locator;
  readonly filterSender: Locator;
  readonly filterPhone: Locator;
  readonly filterTimePutTurn: Locator;
  readonly filterTimePutTurnInput: Locator;
  readonly filterTextSms: Locator;

  // Datepicker (Time of addition to queue)
  readonly datePickerPanel: Locator;
  readonly datePickerTodayButton: Locator;

  // Table
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableHeaderCheckbox: Locator;
  readonly tableHeaderCheckboxInput: Locator;
  readonly tableHeaderCheckboxBox: Locator;

  // Table columns
  readonly columnId: Locator;
  readonly columnCampaign: Locator;
  readonly columnSender: Locator;
  readonly columnPhoneNumber: Locator;
  readonly columnTimePutTurn: Locator;
  readonly columnTextSms: Locator;

  // Sort icons
  readonly sortIconId: Locator;
  readonly sortIconCampaign: Locator;
  readonly sortIconSender: Locator;
  readonly sortIconPhoneNumber: Locator;
  readonly sortIconTimePutTurn: Locator;
  readonly sortIconTextSms: Locator;

  // Paginator
  readonly paginatorRoot: Locator;
  readonly paginatorContent: Locator;
  readonly firstPageBtn: Locator;
  readonly prevPageBtn: Locator;
  readonly pagesContainer: Locator;
  readonly nextPageBtn: Locator;
  readonly lastPageBtn: Locator;
  readonly pageReport: Locator;
  readonly rowsPerPageDropdown: Locator;

  // Info message
  readonly infoMessage: Locator;
  readonly infoText: Locator;

  // Confirm dialog (Delete selected)
  readonly confirmDialog: Locator;
  readonly confirmDialogDeleteButton: Locator;
  readonly confirmDialogCancelButton: Locator;

  // Flash alert (success)
  readonly flashAlertSuccessIcon: Locator;
  readonly flashAlertMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Main container
    this.card = this.getByDataTest('waiting-sms-card');

    // Filter panel
    this.filtersPanel = this.getByDataTest('waiting-sms-filters');
    this.filtersPanelToggleIcon = this.getByDataTest('primitive-filters-toggle-icon');
    this.primitiveFiltersSearchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.primitiveFiltersResetBtn = this.getByDataTest('primitive-filters-reset-btn');
    this.actionResendAllBtn = this.getByDataTest('action-button-resendAll');
    this.actionDeleteSelectedBtn = this.getByDataTest('action-button-deleteSelected');

    // Filter fields
    this.filterSmsId = this.getByDataTest('filter-sms-id');
    this.filterSmsCampaign = this.getByDataTest('filter-sms-camping');
    this.filterSender = this.getByDataTest('filter-sender');
    this.filterPhone = this.getByDataTest('filter-phone');
    this.filterTimePutTurn = this.getByDataTest('filter-time-put-turn');
    this.filterTimePutTurnInput = this.filterTimePutTurn.locator('input');
    this.filterTextSms = this.getByDataTest('filter-text-sms');

    // Datepicker
    this.datePickerPanel = this.page.locator('.p-datepicker-panel[role="dialog"]');
    this.datePickerTodayButton = this.datePickerPanel.locator('button.p-datepicker-today-button');

    // Table
    this.tableRoot = this.getByDataTest('waiting-sms-table-root');
    this.tableBody = this.getByDataTest('waiting-sms-table-tbody');
    this.tableHeaderCheckbox = this.getByDataTest('waiting-sms-table-header-checkbox');
    this.tableHeaderCheckboxInput = this.getByDataTest('waiting-sms-table-header-checkbox-input');
    this.tableHeaderCheckboxBox = this.getByDataTest('waiting-sms-table-header-checkbox-box');

    // Table columns
    this.columnId = this.getByDataTest('column-id');
    this.columnCampaign = this.getByDataTest('column-campaign');
    this.columnSender = this.getByDataTest('column-sender');
    this.columnPhoneNumber = this.getByDataTest('column-phone-number');
    this.columnTimePutTurn = this.getByDataTest('column-time-put-turn');
    this.columnTextSms = this.getByDataTest('column-text-sms');

    // Sort icons
    this.sortIconId = this.getByDataTest('filter-id-sort-icon');
    this.sortIconCampaign = this.getByDataTest('filter-campaign-sort-icon');
    this.sortIconSender = this.getByDataTest('filter-sender-sort-icon');
    this.sortIconPhoneNumber = this.getByDataTest('filter-phone-number-sort-icon');
    this.sortIconTimePutTurn = this.getByDataTest('filter-time-put-turn-sort-icon');
    this.sortIconTextSms = this.getByDataTest('filter-text-sms-sort-icon');

    // Paginator
    this.paginatorRoot = this.getByDataTest('waiting-sms-table-paginator-root').first();
    this.paginatorContent = this.getByDataTest('waiting-sms-table-paginator-content').first();
    this.firstPageBtn = this.getByDataTest('waiting-sms-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('waiting-sms-table-prev-page').first();
    this.pagesContainer = this.getByDataTest('waiting-sms-table-pages');
    this.nextPageBtn = this.getByDataTest('waiting-sms-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('waiting-sms-table-last-page').first();
    this.pageReport = this.getByDataTest('waiting-sms-table-page-report');
    this.rowsPerPageDropdown = this.getByDataTest('waiting-sms-table-rows-per-page-dropdown');

    // Info message
    this.infoMessage = this.getByDataTest('waiting-sms-table-empty');
    this.infoText = this.getByDataTest('info-text');

    // Confirm dialog
    this.confirmDialog = this.page.locator('.p-confirmdialog');
    this.confirmDialogDeleteButton = this.confirmDialog.locator(
      'button.p-confirmdialog-accept-button'
    );
    this.confirmDialogCancelButton = this.confirmDialog.locator(
      'button.p-confirmdialog-reject-button'
    );

    // Flash alert
    this.flashAlertSuccessIcon = this.getByDataTest('flash-alert-success-icon');
    this.flashAlertMessage = this.getByDataTest('flash-alert-message');
  }

  /**
   * Navigate to Waiting SMS page
   */
  async gotoWaitingSms(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/waiting-sms`);
    await this.tableRoot.waitFor();
  }

  /**
   * Open Waiting SMS page
   */
  async open(): Promise<void> {
    await this.gotoWaitingSms();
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
        (r) => r.url().includes(WAITING_SMS_API_URL_PART) && r.request().method() === 'GET',
        { timeout: 15_000 }
      )
      .catch(() => null);

    await this.page.reload();
    await this.expectLoaded();

    await listResp;
    await this.page.waitForTimeout(150);
  }

  /**
   * Some actions (seed/queue) may populate Waiting SMS asynchronously.
   * This helper reloads the page until at least one row appears.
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
      .toBeGreaterThan(1);
  }

  /**
   * Get table row by index (0-based)
   */
  getTableRow(index: number): Locator {
    return this.getByDataTest(`waiting-sms-table-row-${index}`);
  }

  /**
   * Get all table rows locator
   */
  get tableRows(): Locator {
    return this.tableBody.locator('tr');
  }

  /**
   * Get all table rows (old method for compatibility)
   */
  getTableRows(): Locator {
    return this.tableRows;
  }

  /**
   * Expect table has at least one row
   */
  async expectHasRows(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible({ timeout: 10_000 });
  }

  async resetAndEnsureRows(): Promise<void> {
    await this.clickReset();
    await this.reloadUntilHasRows({ timeout: 60_000 });
  }

  async getFirstRowId(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.id);
  }

  async getFirstRowSender(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.sender);
  }

  async getFirstRowPhone(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.phone);
  }

  async getFirstRowTextSms(): Promise<string> {
    return await this.getCellText(this.tableRows, 0, this.tableColumns.textSms);
  }

  async sortById(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.idColumnHeader.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.id, before);
  }

  async sortByCampaign(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.campaign);
    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.campaignColumnHeader.click(),
    ]);
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.campaign,
      before
    );
  }

  async sortBySender(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.sender);
    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.senderColumnHeader.click(),
    ]);
  }

  async sortByPhone(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.phone);
    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.phoneColumnHeader.click(),
    ]);
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.phone, before);
  }

  async sortByTimePutTurn(): Promise<void> {
    const before = await this.getTableColumnValues(
      this.tableRows,
      this.tableSortColumns.timePutTurn
    );
    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.timeColumnHeader.click(),
    ]);
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.timePutTurn,
      before
    );
  }

  async sortByTextSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.textSms);
    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.textSmsColumnHeader.click(),
    ]);
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.textSms,
      before
    );
  }

  async expectSortedByIdAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'asc');
  }

  async expectSortedByIdDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'desc');
  }

  async expectSortedByCampaignAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.campaign, 'asc');
  }

  async expectSortedByCampaignDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.campaign, 'desc');
  }

  async expectSortedBySenderAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.sender, 'asc');
  }

  async expectSortedBySenderDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.sender, 'desc');
  }

  async expectSortedByPhoneAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.phone, 'asc');
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.phone, 'desc');
  }

  async expectSortedByTimePutTurnAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.timePutTurn, 'asc');
  }

  async expectSortedByTimePutTurnDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.timePutTurn, 'desc');
  }

  async expectSortedByTextSmsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.textSms, 'asc');
  }

  async expectSortedByTextSmsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.textSms, 'desc');
  }

  async goNextPageIfPossible(): Promise<void> {
    await expect(this.paginatorContainer).toBeVisible();
    if (await this.nextPageBtn.isVisible()) {
      const enabled = await this.nextPageBtn.isEnabled().catch(() => false);
      if (!enabled) return;
      await Promise.all([
        this.waitForWaitingTableReload(15_000).catch(() => undefined),
        this.nextPageBtn.click(),
      ]);
      await this.expectHasRows();
    }
  }

  async expectFiltersCleared(): Promise<void> {
    await expect(this.smsIdFilter).toHaveValue('');
    await expect(this.senderFilter).toHaveValue('');
    await expect(this.phoneFilter).toHaveValue('');
    await expect(this.textSmsFilter).toHaveValue('');
  }

  // Column headers for sorting
  get idColumnHeader(): Locator {
    return this.columnId;
  }

  get campaignColumnHeader(): Locator {
    return this.columnCampaign;
  }

  get senderColumnHeader(): Locator {
    return this.columnSender;
  }

  get phoneColumnHeader(): Locator {
    return this.columnPhoneNumber;
  }

  get timeColumnHeader(): Locator {
    return this.columnTimePutTurn;
  }

  get textSmsColumnHeader(): Locator {
    return this.columnTextSms;
  }

  // Filter aliases
  get smsIdFilter(): Locator {
    return this.filterSmsId;
  }

  get campaignFilter(): Locator {
    return this.filterSmsCampaign;
  }

  get senderFilter(): Locator {
    return this.filterSender;
  }

  get phoneFilter(): Locator {
    return this.filterPhone;
  }

  get dateFilter(): Locator {
    return this.filterTimePutTurn;
  }

  get textSmsFilter(): Locator {
    return this.filterTextSms;
  }

  // Action buttons aliases
  get resendAllButton(): Locator {
    return this.actionResendAllBtn;
  }

  get deleteSelectedButton(): Locator {
    return this.actionDeleteSelectedBtn;
  }

  // Empty state message
  get emptyStateMessage(): Locator {
    return this.infoMessage;
  }

  // Paginator alias
  get paginatorContainer(): Locator {
    return this.paginatorRoot;
  }

  /**
   * Set SMS ID filter value
   */
  async setSmsId(value: string): Promise<void> {
    await this.filterSmsId.fill(value);
  }

  /**
   * Set Sender filter value
   */
  async setSender(value: string): Promise<void> {
    await this.filterSender.fill(value);
  }

  /**
   * Set Phone filter value
   */
  async setPhone(value: string): Promise<void> {
    await this.filterPhone.fill(value);
  }

  /**
   * Set Date From filter value
   */
  async setDateFrom(value: string): Promise<void> {
    await this.filterTimePutTurnInput.fill(value);
  }

  async setDateFromTodayViaDatepicker(): Promise<void> {
    const today = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());

    await this.filterTimePutTurnInput.click();
    await this.page.keyboard.press('Escape');
    await expect(this.datePickerPanel).toBeHidden({ timeout: 5_000 }).catch(() => undefined);
    await this.filterTimePutTurnInput.fill(`${today} 00:00 - ${today} 23:59`);
    await this.filterTimePutTurnInput.press('Enter');
  }

  /**
   * Set Text SMS filter value
   */
  async setTextSms(value: string): Promise<void> {
    await this.filterTextSms.fill(value);
  }

  /**
   * Get row checkbox by row index (0-based)
   */
  getRowCheckbox(index: number): Locator {
    return this.getTableRow(index).locator('[data-test="waiting-sms-table-row-checkbox"]');
  }

  /**
   * Get row checkbox input by row index (0-based)
   */
  getRowCheckboxInput(index: number): Locator {
    return this.getTableRow(index).locator('[data-test="waiting-sms-table-row-checkbox-input"]');
  }

  /**
   * Get SMS text content in row (with tooltip)
   */
  getTextSmsContent(index: number): Locator {
    return this.getTableRow(index).locator('[data-test="text-sms-content"]');
  }

  /**
   * Select row by index
   */
  async selectRow(index: number): Promise<void> {
    await this.getRowCheckboxInput(index).click();
  }

  /**
   * Select all rows using header checkbox
   */
  async selectAllRows(): Promise<void> {
    await this.tableHeaderCheckboxInput.click();
  }

  /**
   * Fill SMS ID filter
   */
  async fillSmsIdFilter(smsId: string): Promise<void> {
    await this.filterSmsId.fill(smsId);
  }

  /**
   * Fill Sender filter
   */
  async fillSenderFilter(sender: string): Promise<void> {
    await this.filterSender.fill(sender);
  }

  /**
   * Fill Phone filter
   */
  async fillPhoneFilter(phone: string): Promise<void> {
    await this.filterPhone.fill(phone);
  }

  /**
   * Fill Text SMS filter
   */
  async fillTextSmsFilter(text: string): Promise<void> {
    await this.filterTextSms.fill(text);
  }

  private async waitForWaitingTableReload(timeout = 7_000): Promise<void> {
    const respPromise = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(WAITING_SMS_API_URL_PART) &&
          r.request().method() !== 'OPTIONS' &&
          // иногда лоадер/прогрузка может идти через разные методы
          ['GET', 'POST'].includes(r.request().method()),
        { timeout }
      )
      .catch(() => null);

    const resp = await respPromise;
    if (!resp) return;

    if (!resp.ok()) {
      throw new Error(
        `Waiting SMS table reload failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`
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

    const [id, sender, phone, time, text] = await Promise.all([
      tryGet(this.filterSmsId),
      tryGet(this.filterSender),
      tryGet(this.filterPhone),
      tryGet(this.filterTimePutTurnInput),
      tryGet(this.filterTextSms),
    ]);

    return Boolean(id || sender || phone || time || text);
  }

  /**
   * Click search button to apply filters and wait for table reload
   */
  async clickSearch(): Promise<void> {
    await Promise.all([
      this.waitForWaitingTableReload(10_000),
      this.primitiveFiltersSearchBtn.click(),
    ]);
  }

  /**
   * Click reset button to clear filters and wait for table reload
   */
  async clickReset(): Promise<void> {
    // reset может не триггерить запрос если фильтры уже пустые — тогда не ждём
    if (!(await this.hasAnyPrimitiveFilterValue())) {
      await this.primitiveFiltersResetBtn.click();
      return;
    }

    await Promise.all([
      this.waitForWaitingTableReload(10_000).catch(() => undefined),
      this.primitiveFiltersResetBtn.click(),
    ]);
  }

  async confirmDeleteSelected(): Promise<void> {
    await expect(this.confirmDialog).toBeVisible({ timeout: 10_000 });

    const deleteResp = this.page
      .waitForResponse(
        (r) => r.url().includes('/waiting-sms/selected') && r.request().method() === 'DELETE',
        { timeout: 15_000 }
      )
      .catch(() => null);

    const listResp = this.page
      .waitForResponse(
        (r) => r.url().includes(WAITING_SMS_API_URL_PART) && r.request().method() === 'GET',
        { timeout: 15_000 }
      )
      .catch(() => null);

    await this.confirmDialogDeleteButton.click();

    await deleteResp;
    await listResp;
  }

  async expectSuccessFlashAlert(): Promise<void> {
    await expect(this.flashAlertSuccessIcon).toBeVisible({ timeout: 10_000 });
  }

  /**
   * Click Resend All button
   */
  async clickResendAll(): Promise<void> {
    await this.actionResendAllBtn.click();
  }

  async verifyResendAllisVisible(){
    await expect(this.actionResendAllBtn).toBeVisible({ timeout: 10_000 });
  }

  /**
   * Resend all and wait until backend responds + success flash alert appears.
   */
  async resendAllAndWaitSuccess(): Promise<void> {
    const resendResp = this.page
      .waitForResponse(
        (r) => r.url().includes('/waiting-sms/resend-all') && r.request().method() === 'GET',
        { timeout: 20_000 }
      )
      .catch(() => null);

    await this.clickResendAll();

    const resp = await resendResp;
    if (resp && !resp.ok()) {
      throw new Error(`Resend all failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`);
    }

    await this.expectSuccessFlashAlert();
  }

  /**
   * Click Delete Selected button
   */
  async clickDeleteSelected(): Promise<void> {
    await this.actionDeleteSelectedBtn.click();
  }

  /**
   * Toggle filters panel
   */
  async toggleFiltersPanel(): Promise<void> {
    await this.filtersPanelToggleIcon.click();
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
    await this.getPageButton(pageNumber).click();
  }

  /**
   * Click next page button
   */
  async clickNextPage(): Promise<void> {
    await this.nextPageBtn.click();
  }

  /**
   * Click previous page button
   */
  async clickPrevPage(): Promise<void> {
    await this.prevPageBtn.click();
  }

  /**
   * Click first page button
   */
  async clickFirstPage(): Promise<void> {
    await this.firstPageBtn.click();
  }

  /**
   * Click last page button
   */
  async clickLastPage(): Promise<void> {
    await this.lastPageBtn.click();
  }

  /**
   * Get number of visible table rows
   */
  async getRowCount(): Promise<number> {
    return await this.tableBody.locator('tr').count();
  }

  /**
   * Wait for table to have at least one row
   */
  async waitForRows(timeout = 30_000): Promise<void> {
    await expect(this.tableBody.locator('tr').first()).toBeVisible({ timeout });
  }

  /**
   * Verify info message is visible
   */
  async expectInfoMessageVisible(): Promise<void> {
    await expect(this.infoMessage).toBeVisible();
    await expect(this.infoText).toContainText(
      'This page is for SMS messages that have not been sent due to insufficient funds'
    );
  }

  async verifyCampaignIsInWaitingList(campaign: string) {
    await expect(this.tableRows.first()).toContainText(campaign, { timeout: 10_000 });
  }

  async verifyCampaignIsNotInWaitingList(campaign: string) {
    await expect(this.tableRows.first()).not.toContainText(campaign, { timeout: 10_000 });
  }
}
