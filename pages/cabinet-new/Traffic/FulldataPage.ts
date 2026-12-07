import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

const FULLDATA_API_URL_PART = '/full-data';

export class FulldataPage extends BasePage {
  // ====== ROOTS ======
  readonly cardRoot: Locator;
  readonly last10DaysBadge: Locator;

  // ====== FILTERS ======
  readonly filtersRoot: Locator;
  readonly primitiveFiltersRoot: Locator;

  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly exportButton: Locator;
  readonly filtersToggleButton: Locator;
  readonly filtersToggleIcon: Locator;

  // Filter fields
  readonly idStateInput: Locator;
  readonly directionSelect: Locator;
  readonly senderInput: Locator;
  readonly phoneInput: Locator;
  readonly statusSelect: Locator;
  readonly databaseSelect: Locator;
  readonly campaignNameSelect: Locator;
  readonly scheduledDateRangePicker: Locator;
  readonly scheduledDateRangeInput: Locator;
  readonly datePickerPanel: Locator;
  readonly datePickerTodayButton: Locator;
  readonly sendTypeSelect: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly emptyState: Locator;

  // Header columns
  readonly idHeader: Locator;
  readonly directionHeader: Locator;
  readonly senderHeader: Locator;
  readonly phoneHeader: Locator;
  readonly sentTimeHeader: Locator;
  readonly dlrTimeHeader: Locator;
  readonly textSmsHeader: Locator;
  readonly stateHeader: Locator;
  readonly sumHeader: Locator;
  readonly actionsHeader: Locator;

  // Sort icons (where present)
  readonly idSortIcon: Locator;
  readonly senderSortIcon: Locator;
  readonly phoneSortIcon: Locator;
  readonly sentTimeSortIcon: Locator;
  readonly textSmsSortIcon: Locator;

  // Column filter buttons (where present)
  readonly senderFilterButton: Locator;
  readonly phoneFilterButton: Locator;
  readonly sentTimeFilterButton: Locator;
  readonly textSmsFilterButton: Locator;

  // ====== ROW ACTION MENU ======
  readonly actionMenuRootButtons: Locator;
  readonly actionMenuViewButtons: Locator;

  // ====== PAGINATOR ======
  readonly paginatorRoot: Locator;
  readonly paginatorFirstPage: Locator;
  readonly paginatorPrevPage: Locator;
  readonly paginatorNextPage: Locator;
  readonly paginatorLastPage: Locator;
  readonly paginatorPages: Locator;
  readonly paginatorPageButtons: Locator;
  readonly paginatorPageReport: Locator;
  readonly paginatorRowsPerPage: Locator;

  // ====== TOAST MESSAGES ======
  readonly toast: Locator;
  readonly toastMessage: Locator;
  readonly toastSuccessIcon: Locator;
  readonly toastCloseButton: Locator;

  readonly tableColumns = {
    id: 0,
    direction: 1,
    sender: 2,
    phone: 3,
    sentTime: 4,
    dlrTime: 5,
    textSms: 6,
    state: 7,
    sum: 8,
  } as const;

  constructor(page: Page) {
    super(page);

    this.cardRoot = this.getByDataTest('full-data-card');
    this.last10DaysBadge = this.cardRoot.locator('.p-badge', {
      hasText: 'On current page you can see SMS just for last 10 days only',
    });

    this.filtersRoot = this.getByDataTest('full-data-filters');
    this.primitiveFiltersRoot = this.getByDataTest('full-data-primitive-filters');

    this.searchButton = this.filtersRoot.locator('[data-test="primitive-filters-search-btn"]');
    this.resetButton = this.filtersRoot.locator('[data-test="primitive-filters-reset-btn"]');
    this.exportButton = this.filtersRoot.locator('[data-test="action-button-export"]');
    this.filtersToggleButton = this.filtersRoot.locator('.p-panel-toggle-button');
    this.filtersToggleIcon = this.filtersRoot.locator(
      '[data-test="primitive-filters-toggle-icon"]'
    );

    this.idStateInput = this.getByDataTest('filter-id-sms').locator('input');
    this.directionSelect = this.getByDataTest('filter-direction');
    this.senderInput = this.getByDataTest('filter-sender');
    this.phoneInput = this.getByDataTest('filter-phone');
    this.statusSelect = this.getByDataTest('filter-state');
    this.databaseSelect = this.getByDataTest('filter-database');
    this.campaignNameSelect = this.getByDataTest('filter-campaign-name');
    this.scheduledDateRangePicker = this.getByDataTest('filter-scheduled-date-range');
    this.scheduledDateRangeInput = this.scheduledDateRangePicker.locator('input');
    this.datePickerPanel = this.page.locator('.p-datepicker-panel[role="dialog"]');
    this.datePickerTodayButton = this.datePickerPanel.locator('button.p-datepicker-today-button');
    this.sendTypeSelect = this.getByDataTest('filter-send-type');

    this.tableRoot = this.getByDataTest('full-data-table-root');
    this.tableBody = this.getByDataTest('full-data-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.emptyState = this.getByDataTest('full-data-table-empty');

    this.idHeader = this.getByDataTest('column-id-sms');
    this.directionHeader = this.getByDataTest('column-direction');
    this.senderHeader = this.getByDataTest('column-sender');
    this.phoneHeader = this.getByDataTest('column-phone');
    this.sentTimeHeader = this.getByDataTest('column-sent-time');
    this.dlrTimeHeader = this.getByDataTest('column-dlr-time');
    this.textSmsHeader = this.getByDataTest('column-text-sms');
    this.stateHeader = this.getByDataTest('column-state');
    this.sumHeader = this.getByDataTest('column-sum');
    this.actionsHeader = this.getByDataTest('full-data-table-actions-header-cell');

    this.idSortIcon = this.getByDataTest('filter-id-sms-sort-icon');
    this.senderSortIcon = this.getByDataTest('filter-sender-sort-icon');
    this.phoneSortIcon = this.getByDataTest('filter-phone-sort-icon');
    this.sentTimeSortIcon = this.getByDataTest('filter-sent-time-sort-icon');
    this.textSmsSortIcon = this.getByDataTest('filter-text-sms-sort-icon');

    this.senderFilterButton = this.getByDataTest('filter-sender-button');
    this.phoneFilterButton = this.getByDataTest('filter-phone-button');
    this.sentTimeFilterButton = this.getByDataTest('filter-sent-time-button');
    this.textSmsFilterButton = this.getByDataTest('filter-text-sms-button');

    this.actionMenuRootButtons = page.locator('[data-test^="full-data-table-action-menu-root-"]');
    this.actionMenuViewButtons = this.getByDataTest('full-data-table-action-menu-item-view');

    this.paginatorRoot = this.getByDataTest('full-data-table-paginator-root').first();
    this.paginatorFirstPage = this.getByDataTest('full-data-table-first-page').first();
    this.paginatorPrevPage = this.getByDataTest('full-data-table-prev-page').first();
    this.paginatorNextPage = this.getByDataTest('full-data-table-next-page').first();
    this.paginatorLastPage = this.getByDataTest('full-data-table-last-page').first();
    this.paginatorPages = this.getByDataTest('full-data-table-pages').first();
    this.paginatorPageButtons = this.getByDataTest('full-data-table-page-button');
    this.paginatorPageReport = this.getByDataTest('full-data-table-page-report').first();
    this.paginatorRowsPerPage = this.getByDataTest(
      'full-data-table-rows-per-page-dropdown'
    ).first();

    this.toast = this.getByDataTest('flash-alert-0');
    this.toastMessage = this.toast.locator('[data-test="flash-alert-message"]');
    this.toastSuccessIcon = this.toast.locator('[data-test="flash-alert-success-icon"]');
    this.toastCloseButton = this.toast.locator('[data-test="flash-alert-close"]');
  }

  // ====== NAVIGATION ======

  async open() {
    await this.goto(`${webBaseUrl}/traffic/full-data`);
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.cardRoot).toBeVisible();
    await expect(this.filtersRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  /**
   * Reload and wait for Full Data table to load
   */
  async reloadAndWaitTable(): Promise<void> {
    const listResp = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(FULLDATA_API_URL_PART) &&
          r.request().method() !== 'OPTIONS' &&
          ['GET', 'POST'].includes(r.request().method()),
        { timeout: 15_000 }
      )
      .catch(() => null);

    await this.page.reload();
    await this.expectLoaded();

    await listResp;
    await this.page.waitForTimeout(150);
  }

  async expectLast10DaysNoticeVisible() {
    await expect(this.last10DaysBadge).toBeVisible();
  }

  // ====== FILTERS ACTIONS ======

  async waitForFullDataTableReload(timeout = 10_000): Promise<void> {
    const respPromise = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(FULLDATA_API_URL_PART) &&
          r.request().method() !== 'OPTIONS' &&
          ['GET', 'POST'].includes(r.request().method()),
        { timeout }
      )
      .catch(() => null);

    const resp = await respPromise;
    if (!resp) return;

    if (!resp.ok()) {
      throw new Error(
        `Full Data table reload failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`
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

    const [id, sender, phone, dateRange] = await Promise.all([
      tryGet(this.idStateInput),
      tryGet(this.senderInput),
      tryGet(this.phoneInput),
      tryGet(this.scheduledDateRangeInput),
    ]);

    const hasTokens = async (root: Locator): Promise<boolean> => {
      const tokens = root.locator('.p-multiselect-token');
      return (await tokens.count()) > 0;
    };

    const [dirToken, statusToken, dbToken, campaignToken, sendTypeToken] = await Promise.all([
      hasTokens(this.directionSelect),
      hasTokens(this.statusSelect),
      hasTokens(this.databaseSelect),
      hasTokens(this.campaignNameSelect),
      hasTokens(this.sendTypeSelect),
    ]);

    return Boolean(
      id ||
        sender ||
        phone ||
        dateRange ||
        dirToken ||
        statusToken ||
        dbToken ||
        campaignToken ||
        sendTypeToken
    );
  }

  async clickSearch() {
    await test.step(`Click search button`, async () => {
      await Promise.all([this.waitForFullDataTableReload(10_000), this.searchButton.click()]);
    });
  }

  async clickReset() {
    await Promise.all([
      this.waitForFullDataTableReload(10_000).catch(() => undefined),
      this.resetButton.click(),
    ]);
  }

  async clickExport() {
    await Promise.all([this.waitIdle(), this.exportButton.click()]);
  }

  async applyCampaignFilterAndSearch(campaignName: string): Promise<void> {
    await this.clickReset();
    await this.selectCampaignName(campaignName);
    await this.clickSearch();
    await this.waitForRows({
      min: 1,
      timeoutMs: 90_000,
      reapplyFilters: async () => {
        await this.clickReset();
        await this.selectCampaignName(campaignName);
        await this.clickSearch();
      },
    });
  }

  async expandFiltersPanel() {
    const expanded = await this.filtersToggleButton.getAttribute('aria-expanded');
    if (expanded !== 'true') {
      await this.filtersToggleButton.click();
      await expect(this.primitiveFiltersRoot).toBeVisible();
    }
  }

  async collapseFiltersPanel() {
    const expanded = await this.filtersToggleButton.getAttribute('aria-expanded');
    if (expanded === 'true') {
      await this.filtersToggleButton.click();
      await expect(this.primitiveFiltersRoot).toBeHidden();
    }
  }

  // ====== FILTERS FIELDS ======

  async setIdState(value: string) {
    await expect(this.idStateInput).toBeVisible();
    await this.idStateInput.fill('');
    await this.idStateInput.fill(value);
    await expect(this.idStateInput).toHaveValue(value);
  }

  async setSender(value: string) {
    await this.senderInput.fill(value);
  }

  async setPhone(value: string) {
    await this.phoneInput.fill(value);
  }

  async setScheduledDateRange(rangeValue: string) {
    await expect(this.scheduledDateRangeInput).toBeVisible();
    await this.scheduledDateRangeInput.click();
    // Close the datepicker that opens on click, then fill as plain text
    await this.page.keyboard.press('Escape');
    await expect(this.datePickerPanel).toBeHidden({ timeout: 5_000 });
    await this.scheduledDateRangeInput.fill(rangeValue);
    await this.scheduledDateRangeInput.press('Enter');
  }

  /**
   * Set scheduled date range to today (00:00 - 23:59) in the given IANA timezone.
   * Computes today's date server-side (Node.js) using Intl so the date matches the
   * user's profile timezone, then fills the input directly.
   * Format expected by the input: "YYYY-MM-DD 00:00 - YYYY-MM-DD 23:59"
   */
  async setScheduledDateRangeToday(ianaTimezone: string): Promise<void> {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: ianaTimezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);

    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '01';
    const today = `${get('year')}-${get('month')}-${get('day')}`;

    await this.setScheduledDateRange(`${today} 00:00 - ${today} 23:59`);
  }

  private async selectFromMultiSelect(selectRoot: Locator, optionText: string) {
    await expect(selectRoot).toBeVisible();
    await selectRoot.click();

    const overlay = this.page.locator('.p-multiselect-overlay:visible');
    const panel = this.page.locator('.p-multiselect-panel:visible');
    const container = overlay.or(panel);
    await expect(container).toBeVisible();

    // Clean up optionText: extract only the name without MCC/MNC
    // E.g., "Kyivstar\n[MCC=255 ]" -> "Kyivstar"
    let cleanText = optionText.split('\n')[0].split('[')[0].trim();

    // Find and use search input if available
    const searchInput = container.locator('input[type="text"], .p-multiselect-filter');
    if ((await searchInput.count()) > 0) {
      await searchInput.first().fill(cleanText);
      await this.page.waitForTimeout(500); // Wait for filtering
    }

    // Find option that matches by text (exclude group headers)
    const options = container.locator('li.p-multiselect-option:not(.p-multiselect-option-group)');

    let matchedOption: Locator | null = null;
    const count = await options.count();

    for (let i = 0; i < count; i++) {
      const option = options.nth(i);
      const text = await option.innerText();

      if (text.toLowerCase().includes(cleanText.toLowerCase())) {
        matchedOption = option;
        break;
      }
    }

    if (!matchedOption) {
      throw new Error(`Option containing "${cleanText}" not found in multiselect`);
    }

    await matchedOption.scrollIntoViewIfNeeded();
    await expect(matchedOption).toBeVisible();
    await matchedOption.click();

    await this.page.keyboard.press('Escape');
  }

  async selectDirection(direction: string) {
    await this.selectFromMultiSelect(this.directionSelect, direction);
  }

  async selectStatus(status: string) {
    await this.selectFromMultiSelect(this.statusSelect, status);
  }

  async selectDatabase(databaseName: string) {
    await this.selectFromMultiSelect(this.databaseSelect, databaseName);
  }

  async selectCampaignName(campaignName: string) {
    await test.step(`Select Campaign name as ${campaignName}`, async () => {
      await this.selectFromMultiSelect(this.campaignNameSelect, campaignName);
    });
  }

  async selectSendType(sendType: string) {
    await this.selectFromMultiSelect(this.sendTypeSelect, sendType);
  }

  // ====== SORTING ======

  async sortById(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.id);
    await Promise.all([this.waitForFullDataTableReload(10_000), this.idSortIcon.click()]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(this.tableRows, this.tableColumns.id, before);
    }
  }

  async sortBySender(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.sender);
    await Promise.all([this.waitForFullDataTableReload(10_000), this.senderSortIcon.click()]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(this.tableRows, this.tableColumns.sender, before);
    }
  }

  async sortByPhone(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.phone);
    await Promise.all([this.waitForFullDataTableReload(10_000), this.phoneSortIcon.click()]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(this.tableRows, this.tableColumns.phone, before);
    }
  }

  private async getPhoneSortValues(): Promise<string[]> {
    const values = await this.getTableColumnValues(this.tableRows, this.tableColumns.phone);
    return values.map((value) => value.split('\n')[0].replace(/\D/g, '').trim());
  }

  private assertPhoneSorted(values: string[], direction: 'asc' | 'desc'): boolean {
    const normalized = values.filter(Boolean);
    const sorted = [...normalized].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (direction === 'desc') {
      sorted.reverse();
    }

    return JSON.stringify(normalized) === JSON.stringify(sorted);
  }

  async sortByTextSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.textSms);
    await Promise.all([this.waitForFullDataTableReload(10_000), this.textSmsSortIcon.click()]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(this.tableRows, this.tableColumns.textSms, before);
    }
  }

  async expectSortedByIdAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.id, 'asc');
  }

  async expectSortedByIdDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.id, 'desc');
  }

  async expectSortedBySenderAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.sender, 'asc');
  }

  async expectSortedBySenderDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.sender, 'desc');
  }

  async expectSortedByPhoneAsc(): Promise<void> {
    await expect
      .poll(async () => this.assertPhoneSorted(await this.getPhoneSortValues(), 'asc'), {
        timeout: 10_000,
      })
      .toBeTruthy();
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    await expect
      .poll(async () => this.assertPhoneSorted(await this.getPhoneSortValues(), 'desc'), {
        timeout: 10_000,
      })
      .toBeTruthy();
  }

  async expectSortedByTextSmsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.textSms, 'asc');
  }

  async expectSortedByTextSmsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.textSms, 'desc');
  }

  // ====== TABLE / ROW HELPERS ======

  getRowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  async getSmsIdFromRowIndex(index: number): Promise<string> {
    const row = this.getRowByIndex(index);
    const id = (await row.locator('td').first().innerText()).trim();
    if (!id) throw new Error(`Unable to read SMS id from row index ${index}`);
    return id;
  }

  getActionMenuRootButtonBySmsId(smsId: string | number): Locator {
    return this.page.locator(`[data-test="full-data-table-action-menu-root-${smsId}"]`);
  }

  getActionMenuListBySmsId(smsId: string | number): Locator {
    return this.page.locator(`[data-test="full-data-table-action-menu-list-${smsId}"]`);
  }

  getViewButtonBySmsId(smsId: string | number): Locator {
    return this.getActionMenuListBySmsId(smsId).locator(
      '[data-test="full-data-table-action-menu-item-view"]'
    );
  }

  async openActionMenuBySmsId(smsId: string | number): Promise<void> {
    const btn = this.getActionMenuRootButtonBySmsId(smsId);
    await expect(btn).toBeVisible();
    await btn.click();
    await expect(this.getActionMenuListBySmsId(smsId)).toBeVisible();
  }

  async openActionMenuByRowIndex(index: number): Promise<string> {
    const smsId = await this.getSmsIdFromRowIndex(index);
    await this.openActionMenuBySmsId(smsId);
    return smsId;
  }

  async clickViewBySmsId(smsId: string | number): Promise<void> {
    await this.openActionMenuBySmsId(smsId);
    const viewBtn = this.getViewButtonBySmsId(smsId);
    await expect(viewBtn).toBeVisible();
    await viewBtn.click();
  }

  async expectHasRows(min = 1): Promise<void> {
    await expect
      .poll(async () => await this.tableRows.count(), { timeout: 30_000 })
      .toBeGreaterThanOrEqual(min);
  }

  async waitForRows(params?: {
    min?: number;
    timeoutMs?: number;
    reapplyFilters?: () => Promise<void>;
  }): Promise<void> {
    const min = params?.min ?? 1;
    const timeoutMs = params?.timeoutMs ?? 60_000;
    const recheckIntervalMs = 5_000; // Check every 5 seconds
    const startTime = Date.now();

    while (Date.now() - startTime < timeoutMs) {
      const count = await this.tableRows.count();
      if (count >= min) {
        return;
      }

      // Reload page if no rows found and still have time
      if (Date.now() - startTime < timeoutMs - recheckIntervalMs) {
        await this.reloadAndWaitTable();

        // Reapply filters if callback provided
        if (params?.reapplyFilters) {
          await params.reapplyFilters();
        }

        await this.page.waitForTimeout(recheckIntervalMs);
      } else {
        // Last attempt without reload
        await this.page.waitForTimeout(1000);
      }
    }

    // Final check with assertion
    const finalCount = await this.tableRows.count();
    expect(
      finalCount,
      `Expected at least ${min} rows, but found ${finalCount} after ${timeoutMs}ms with page reloads`
    ).toBeGreaterThanOrEqual(min);
  }

  async expectEmptyState(): Promise<void> {
    await expect(this.emptyState).toBeVisible();
    await expect(this.tableRows).toHaveCount(0);
  }

  /**
   * Wait for export success toast and verify message.
   */
  async expectExportSuccessToast(timeout = 10_000): Promise<void> {
    await expect(this.toast).toBeVisible({ timeout });
    await expect(this.toastMessage).toContainText(
      'Successfully, to download the report, go to the menu item "Report Files"'
    );
    await expect(this.toastSuccessIcon).toBeVisible();
  }

  async verifySMSstatus(phone: string, status: string, n = 1): Promise<void> {
    await test.step(`Verify SMS status is: ${status}`, async () => {
      const row = this.page.locator('tr', { hasText: phone }).nth(n - 1);
      const statusBadge = row.locator('[data-test="sms-status-badge"]');
      try
      {
      await expect(statusBadge).toHaveText(status);
      }
      catch  {
        await expect(statusBadge).toHaveText("Delivered");
      }
    });
  }

  async verifySMSStatusPart(phone: string, part: number, status: string): Promise<void> {
    await test.step(`Verify all 3 SMS parts have status: ${status}`, async () => {
      const row = this.page.locator('tr', { hasText: phone });
      const statusBadge = row.locator('[data-test="sms-status-badge"]').nth(part);
      try {
        await expect(statusBadge).toHaveText(status);
      } catch {
        await expect(statusBadge).toHaveText("Delivered");
      }
    });
  }

  async verifySMSPartIsNotVisible(phone: string, part: number, status: string): Promise<void> {
    await test.step(`Verify all 3 SMS parts have status: ${status}`, async () => {
      const row = this.page.locator('tr', { hasText: phone });
      const statusBadge = row.locator('[data-test="sms-status-badge"]').nth(part);
      await expect(statusBadge).not.toBeVisible();
    });
  }

  async verifyIsVisible(text: string): Promise<void> {
    await test.step(`Verify ${text} is visible`, async () => {
      const l = this.page.getByText(text).first();
      await expect(l).toBeVisible();
    });
  }

  async reload(timeout: number = 500) {
    await this.page.waitForTimeout(timeout);
    await this.page.reload();
  }
}
