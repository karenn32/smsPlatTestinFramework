import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class ScheduledPage extends BasePage {
  readonly page: Page;

  // ====== FILTERS PANEL (DESKTOP) ======
  readonly filtersRoot: Locator;
  readonly primitiveFiltersRoot: Locator;

  readonly deleteSelectedButton: Locator;
  readonly deleteAllButton: Locator;

  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly filtersToggleButton: Locator;
  readonly filtersToggleIcon: Locator;

  // Fields
  readonly smsIdInput: Locator;
  readonly senderInput: Locator;
  readonly phoneInput: Locator;
  readonly campaignsSelect: Locator;
  readonly campaignsSelectHiddenInput: Locator;

  readonly putDatePicker: Locator;
  readonly putDateInput: Locator;

  readonly scheduledDatePicker: Locator;
  readonly scheduledDateInput: Locator;

  readonly smsCountInput: Locator;
  readonly contentInput: Locator;

  // ====== MOBILE TOOLBAR ======
  readonly mobileToolbar: Locator;
  readonly mobileDeleteSelectedButton: Locator;
  readonly mobileDeleteAllButton: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly emptyState: Locator;

  readonly headerCheckbox: Locator;
  readonly headerCheckboxInput: Locator;
  readonly headerCheckboxBox: Locator;

  // Header columns
  readonly idHeader: Locator;
  readonly campaignHeader: Locator;
  readonly senderHeader: Locator;
  readonly phoneHeader: Locator;
  readonly putTimeHeader: Locator;
  readonly scheduledTimeHeader: Locator;
  readonly smsCountHeader: Locator;
  readonly smsTextHeader: Locator;

  // Column filter buttons
  readonly idFilterButton: Locator;
  readonly campaignFilterButton: Locator;
  readonly senderFilterButton: Locator;
  readonly phoneFilterButton: Locator;
  readonly putTimeFilterButton: Locator;
  readonly scheduledTimeFilterButton: Locator;
  readonly smsCountFilterButton: Locator;
  readonly smsTextFilterButton: Locator;

  // ====== CONTEXTUAL ACTION BAR (appears on row selection) ======
  readonly contextualActionBarCount: Locator;
  readonly contextualActionBarTitle: Locator;
  readonly contextualActionBarCancelButton: Locator;
  readonly contextualActionBarDeleteButton: Locator;

  // ====== CONFIRM DIALOG ======
  readonly confirmDialogAcceptDeleteButton: Locator;

  // ====== NETWORK ======
  private readonly apiUrl = '/cabinet/v1/turn';

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.filtersRoot = this.getByDataTest('schedule-filters');
    this.primitiveFiltersRoot = this.getByDataTest('schedule-primitive-filters');

    this.deleteSelectedButton = this.filtersRoot.locator(
      '[data-test="action-button-deleteSelected"]'
    );
    this.deleteAllButton = this.filtersRoot.locator('[data-test="action-button-deleteAll"]');

    this.searchButton = this.filtersRoot.locator('[data-test="primitive-filters-search-btn"]');
    this.resetButton = this.filtersRoot.locator('[data-test="primitive-filters-reset-btn"]');
    this.filtersToggleButton = this.filtersRoot.locator('.p-panel-toggle-button');
    this.filtersToggleIcon = this.filtersRoot.locator(
      '[data-test="primitive-filters-toggle-icon"]'
    );

    this.smsIdInput = this.getByDataTest('schedule-filters-sms-id-input');
    this.senderInput = this.getByDataTest('schedule-filters-sender-input');
    this.phoneInput = this.getByDataTest('schedule-filters-phone-input');

    this.campaignsSelect = this.getByDataTest('schedule-filters-campaigns-select');
    this.campaignsSelectHiddenInput = this.campaignsSelect.locator(
      '[data-pc-section="hiddeninputcontainer"] input'
    );

    this.putDatePicker = this.getByDataTest('schedule-filters-put-date-picker');
    this.putDateInput = this.putDatePicker.locator('input');

    this.scheduledDatePicker = this.getByDataTest('schedule-filters-scheduled-date-picker');
    this.scheduledDateInput = this.scheduledDatePicker.locator('input');

    this.smsCountInput = this.getByDataTest('schedule-filters-sms-count-input');
    this.contentInput = this.getByDataTest('schedule-filters-content-input');

    this.mobileToolbar = this.getByDataTest('schedule-mobile-toolbar');
    this.mobileDeleteSelectedButton = this.getByDataTest('schedule-mobile-delete-selected');
    this.mobileDeleteAllButton = this.getByDataTest('schedule-mobile-delete-all');

    this.tableRoot = this.getByDataTest('schedule-table-root');
    this.tableBody = this.getByDataTest('schedule-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.emptyState = this.getByDataTest('schedule-table-empty');

    this.headerCheckbox = this.getByDataTest('schedule-table-header-checkbox');
    this.headerCheckboxInput = this.getByDataTest('schedule-table-header-checkbox-input');
    this.headerCheckboxBox = this.getByDataTest('schedule-table-header-checkbox-box');

    this.idHeader = this.getByDataTest('scheduling-id-column');
    this.campaignHeader = this.getByDataTest('scheduling-campaign-column');
    this.senderHeader = this.getByDataTest('scheduling-sender-column');
    this.phoneHeader = this.getByDataTest('scheduling-phone-column');
    this.putTimeHeader = this.getByDataTest('scheduling-put-time-column');
    this.scheduledTimeHeader = this.getByDataTest('scheduling-time-column');
    this.smsCountHeader = this.getByDataTest('scheduling-sms-count-column');
    this.smsTextHeader = this.getByDataTest('scheduling-sms-text-column');

    this.idFilterButton = this.getByDataTest('scheduling-id-filter-button');
    this.campaignFilterButton = this.getByDataTest('scheduling-campaign-filter-button');
    this.senderFilterButton = this.getByDataTest('scheduling-sender-filter-button');
    this.phoneFilterButton = this.getByDataTest('scheduling-phone-filter-button');
    this.putTimeFilterButton = this.getByDataTest('scheduling-put-time-filter-button');
    this.scheduledTimeFilterButton = this.getByDataTest('scheduling-time-filter-button');
    this.smsCountFilterButton = this.getByDataTest('scheduling-sms-count-filter-button');
    this.smsTextFilterButton = this.getByDataTest('scheduling-sms-text-filter-button');

    this.confirmDialogAcceptDeleteButton = page.locator('button.p-confirmdialog-accept-button', {
      hasText: 'Delete',
    });

    this.contextualActionBarCount = this.getByDataTest('contextual-action-bar-count');
    this.contextualActionBarTitle = this.getByDataTest('contextual-action-bar-title');
    this.contextualActionBarCancelButton = page.locator(
      '[data-test="contextual-action-bar-actions-container"] button',
      { hasText: 'Cancel' }
    );
    this.contextualActionBarDeleteButton = page.locator(
      '[data-test="contextual-action-bar-actions-container"] button',
      { hasText: 'Delete selected' }
    );
  }

  // ====== INTERNAL WAITERS ======

  private async waitForScheduledTableReload(): Promise<void> {
    await this.waitForTableReload(this.apiUrl);
  }

  // ====== NAVIGATION ======

  async open() {
    await this.page.goto(`${webBaseUrl}/sms/scheduled`);
  }

  async expectLoaded() {
    await expect(this.filtersRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  // ====== FILTERS ======

  async setSmsId(value: string) {
    await this.smsIdInput.fill(value);
  }

  async setSender(value: string) {
    await this.senderInput.fill(value);
  }

  async setPhone(value: string) {
    await this.phoneInput.fill(value);
  }

  async setSmsCount(value: string) {
    await this.smsCountInput.fill(value);
  }

  async setContent(value: string) {
    await this.contentInput.fill(value);
  }

  async setPutToTurnDateRange(rangeValue: string) {
    await this.putDateInput.fill(rangeValue);
  }

  async setScheduledDateRange(rangeValue: string) {
    await this.scheduledDateInput.fill(rangeValue);
  }

  async selectCampaignByName(name: string) {
    await expect(this.campaignsSelect).toBeVisible();
    await this.campaignsSelect.click();

    // у тебя реально открывается p-multiselect-overlay, но иногда Prime может рендерить panel
    const overlay = this.page.locator('.p-multiselect-overlay:visible');
    const panel = this.page.locator('.p-multiselect-panel:visible');
    const container = overlay.or(panel);

    await expect(container).toBeVisible();

    const option = container
      .locator('li[role="option"], li.p-multiselect-option, [role="option"]', {
        hasText: name,
      })
      .first();

    await expect(option).toBeVisible();
    await option.click();

    await this.page.keyboard.press('Escape');
  }

  async clickSearch() {
    await Promise.all([this.waitForScheduledTableReload(), this.searchButton.click()]);
  }

  // алиас под твою старую идею (и чтобы не было throw)
  async clickSearchAndWaitReload() {
    await this.clickSearch();
    await this.waitIdle();
  }

  async reloadAndWaitTable(): Promise<void> {
    await Promise.all([this.waitForScheduledTableReload(), this.page.reload()]);
    await this.expectLoaded();
    await this.page.waitForTimeout(150);
  }

  async clickReset() {
    await Promise.all([this.waitForScheduledTableReload(), this.resetButton.click()]);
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

  async clearAllFilters() {
    await this.smsIdInput.fill('');
    await this.senderInput.fill('');
    await this.phoneInput.fill('');
    await this.smsCountInput.fill('');
    await this.contentInput.fill('');
    await this.putDateInput.fill('');
    await this.scheduledDateInput.fill('');
  }

  async expectFiltersCleared() {
    await expect(this.smsIdInput).toHaveValue('');
    await expect(this.senderInput).toHaveValue('');
    await expect(this.phoneInput).toHaveValue('');
    await expect(this.smsCountInput).toHaveValue('');
    await expect(this.contentInput).toHaveValue('');
    await expect(this.putDateInput).toHaveValue('');
    await expect(this.scheduledDateInput).toHaveValue('');
  }

  // ====== TABLE HELPERS ======

  async expectEmptyState() {
    await expect(this.emptyState).toBeVisible();
    await expect(this.tableRows).toHaveCount(0);
  }

  async expectHasRows() {
    await this.waitIdle();
    const count = await this.tableRows.count();
    expect(count).toBeGreaterThan(0);
    await expect(this.emptyState).toHaveCount(0);
  }

  async waitForRows(params?: {
    min?: number;
    timeoutMs?: number;
    reapplyFilters?: () => Promise<void>;
  }): Promise<void> {
    const min = params?.min ?? 1;
    const timeoutMs = params?.timeoutMs ?? 60_000;
    const recheckIntervalMs = 5_000;
    const startTime = Date.now();

    while (Date.now() - startTime < timeoutMs) {
      const count = await this.tableRows.count();
      if (count >= min) return;

      if (Date.now() - startTime < timeoutMs - recheckIntervalMs) {
        await this.reloadAndWaitTable();

        if (params?.reapplyFilters) {
          await params.reapplyFilters();
        }

        await this.page.waitForTimeout(recheckIntervalMs);
      } else {
        await this.page.waitForTimeout(1000);
      }
    }

    const finalCount = await this.tableRows.count();
    expect(
      finalCount,
      `Expected at least ${min} rows, but found ${finalCount} after ${timeoutMs}ms with page reloads`
    ).toBeGreaterThanOrEqual(min);
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  rowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  cellByIndex(rowIndex: number, cellIndex: number): Locator {
    return this.rowByIndex(rowIndex).locator('td').nth(cellIndex);
  }

  rowCheckbox(rowIndex: number): Locator {
    return this.rowByIndex(rowIndex).locator('td').first().locator('input[type="checkbox"]');
  }

  async selectRow(rowIndex: number) {
    await this.waitIdle();
    const cb = this.rowCheckbox(rowIndex);
    await expect(cb).toBeVisible();
    await cb.check({ force: true });
  }

  async confirmDelete() {
    await expect(this.confirmDialogAcceptDeleteButton).toBeVisible();
    await this.confirmDialogAcceptDeleteButton.click();
  }

  async clickDeleteSelectedButtonAndConfirm() {
    await this.waitIdle();
    await expect(this.contextualActionBarDeleteButton).toBeVisible();
    await Promise.all([
      this.waitForScheduledTableReload(),
      (async () => {
        await this.contextualActionBarDeleteButton.click();
        await this.confirmDelete();
      })(),
    ]);
  }

  async clickDeleteAllButtonAndConfirm() {
    await Promise.all([
      this.waitForScheduledTableReload(),
      (async () => {
        await this.deleteAllButton.click();
        await this.confirmDelete();
      })(),
    ]);
  }

  async verifyNoScheduledSMS(phone: string, text: string): Promise<void> {
    const row = this.page.locator('tr', { hasText: phone });
    const l = row.getByText(text);
    const maxRetries = 10;
    const retryInterval = 3000;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        await expect(l).not.toBeVisible();
        return;
      } catch {
        if (attempt < maxRetries - 1) {
          await this.page.waitForTimeout(retryInterval);
          await this.page.reload();
        } else {
          throw new Error(`Failed to verify '${text}' after ${maxRetries} attempts.`);
        }
      }
    }
    await this.page.waitForTimeout(1000);
  }
}
