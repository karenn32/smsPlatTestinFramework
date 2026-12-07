import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

const CAMPAIGNS_SMS_API_URL_PART = '/campaign';

export class CampaignsPage extends BasePage {
  // ====== ROOTS ======
  readonly filtersRoot: Locator;
  readonly primitiveFiltersRoot: Locator;

  // ====== FILTERS ======
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly filtersToggleButton: Locator;
  readonly filtersToggleIcon: Locator;

  readonly campaignNameSelect: Locator;
  readonly textInput: Locator;
  readonly senderInput: Locator;
  readonly stepSelect: Locator;
  readonly stepSelectLabel: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // Header columns
  readonly campaignNameHeader: Locator;
  readonly textHeader: Locator;
  readonly senderHeader: Locator;
  readonly countSmsHeader: Locator;
  readonly sentSmsHeader: Locator;
  readonly sentPartsHeader: Locator;
  readonly waitSmsHeader: Locator;
  readonly blockedSmsHeader: Locator;
  readonly groupsHeader: Locator;
  readonly excludedGroupsHeader: Locator;
  readonly phoneCountHeader: Locator;
  readonly sendTimeHeader: Locator;
  readonly stepHeader: Locator;
  readonly actionsHeader: Locator;

  // Sort icons
  readonly campaignNameSortIcon: Locator;
  readonly textSortIcon: Locator;
  readonly senderSortIcon: Locator;
  readonly countSmsSortIcon: Locator;
  readonly sentSmsSortIcon: Locator;
  readonly sentPartsSortIcon: Locator;
  readonly waitSmsSortIcon: Locator;
  readonly blockedSmsSortIcon: Locator;
  readonly stepSortIcon: Locator;

  // ====== PAGINATOR ======
  readonly paginatorRoot: Locator;
  readonly paginatorContent: Locator;
  readonly paginatorFirst: Locator;
  readonly paginatorPrev: Locator;
  readonly paginatorPages: Locator;
  readonly paginatorPageButtons: Locator;
  readonly paginatorNext: Locator;
  readonly paginatorLast: Locator;
  readonly paginatorReport: Locator;
  readonly rowsPerPageDropdown: Locator;

  // ====== ACTION MENU (ROW) ======
  readonly actionMenuRootButtons: Locator;
  readonly actionMenuLists: Locator;
  readonly actionMenuSuspendButtons: Locator;

  readonly tableColumns = {
    campaignName: 0,
    text: 1,
    sender: 2,
    countSms: 3,
    sentSms: 4,
    sentParts: 5,
    waitSms: 6,
    blockedSms: 7,
    groups: 8,
    excludedGroups: 9,
    phoneCount: 10,
    sendTime: 11,
    step: 12,
  } as const;

  constructor(page: Page) {
    super(page);

    this.filtersRoot = this.getByDataTest('campaigns-page-filters');
    this.primitiveFiltersRoot = this.getByDataTest('campaigns-primitive-filters');

    this.searchButton = this.filtersRoot.locator('[data-test="primitive-filters-search-btn"]');
    this.resetButton = this.filtersRoot.locator('[data-test="primitive-filters-reset-btn"]');
    this.filtersToggleButton = this.filtersRoot.locator('.p-panel-toggle-button');
    this.filtersToggleIcon = this.filtersRoot.locator(
      '[data-test="primitive-filters-toggle-icon"]'
    );

    this.campaignNameSelect = this.getByDataTest('filter-campaigns-name');
    this.textInput = this.getByDataTest('filter-text');
    this.senderInput = this.getByDataTest('filter-sender');
    this.stepSelect = this.getByDataTest('filter-step');
    this.stepSelectLabel = this.stepSelect.locator('.p-select-label');

    this.tableRoot = this.getByDataTest('campaigns-page-table-root');
    this.tableBody = this.getByDataTest('campaigns-page-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.campaignNameHeader = this.getByDataTest('column-campaign-name');
    this.textHeader = this.getByDataTest('column-text');
    this.senderHeader = this.getByDataTest('column-sender');
    this.countSmsHeader = this.getByDataTest('column-count-sms');
    this.sentSmsHeader = this.getByDataTest('column-sent-sms');
    this.sentPartsHeader = this.getByDataTest('column-sent-parts');
    this.waitSmsHeader = this.getByDataTest('column-wait-sms');
    this.blockedSmsHeader = this.getByDataTest('column-blocked-sms');
    this.groupsHeader = this.getByDataTest('column-groups');
    this.excludedGroupsHeader = this.getByDataTest('column-excluded-groups');
    this.phoneCountHeader = this.getByDataTest('column-phone-count');
    this.sendTimeHeader = this.getByDataTest('send-time');
    this.stepHeader = this.getByDataTest('column-step');
    this.actionsHeader = this.getByDataTest('campaigns-page-table-actions-header-cell');

    this.campaignNameSortIcon = this.getByDataTest('filter-campaign-name-sort-icon');
    this.textSortIcon = this.getByDataTest('filter-text-sort-icon');
    this.senderSortIcon = this.getByDataTest('filter-sender-sort-icon');
    this.countSmsSortIcon = this.getByDataTest('filter-count-sms-sort-icon');
    this.sentSmsSortIcon = this.getByDataTest('filter-sent-sms-sort-icon');
    this.sentPartsSortIcon = this.getByDataTest('filter-sent-parts-sort-icon');
    this.waitSmsSortIcon = this.getByDataTest('filter-wait-sms-sort-icon');
    this.blockedSmsSortIcon = this.getByDataTest('filter-blocked-sms-sort-icon');
    this.stepSortIcon = this.getByDataTest('filter-step-sort-icon');

    this.paginatorRoot = this.getByDataTest('campaigns-page-table-paginator-root');
    this.paginatorContent = this.getByDataTest('campaigns-page-table-paginator-content');
    this.paginatorFirst = this.getByDataTest('campaigns-page-table-first-page');
    this.paginatorPrev = this.getByDataTest('campaigns-page-table-prev-page');
    this.paginatorPages = this.getByDataTest('campaigns-page-table-pages');
    this.paginatorPageButtons = this.getByDataTest('campaigns-page-table-page-button');
    this.paginatorNext = this.getByDataTest('campaigns-page-table-next-page');
    this.paginatorLast = this.getByDataTest('campaigns-page-table-last-page');
    this.paginatorReport = this.getByDataTest('campaigns-page-table-page-report');
    this.rowsPerPageDropdown = this.getByDataTest('campaigns-page-table-rows-per-page-dropdown');

    this.actionMenuRootButtons = page.locator(
      '[data-test^="campaigns-page-table-action-menu-root-"]'
    );
    this.actionMenuLists = page.locator('[data-test^="campaigns-page-table-action-menu-list-"]');
    this.actionMenuSuspendButtons = this.getByDataTest(
      'campaigns-page-table-action-menu-item-suspend'
    );
  }

  // ====== NAVIGATION ======

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/campaigns-sms`);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.filtersRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  // ====== INTERNAL WAITERS ======

  private async waitForCampaignsTableReload(timeout = 10_000): Promise<void> {
    const respPromise = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(CAMPAIGNS_SMS_API_URL_PART) &&
          r.request().method() !== 'OPTIONS' &&
          ['GET', 'POST'].includes(r.request().method()),
        { timeout }
      )
      .catch(() => null);

    const resp = await respPromise;
    if (!resp) return;

    if (!resp.ok()) {
      throw new Error(
        `Campaigns table reload failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`
      );
    }

    await this.page.waitForTimeout(50);
  }

  // ====== FILTERS ACTIONS ======

  private async hasAnyPrimitiveFilterValue(): Promise<boolean> {
    const tryGet = async (loc: Locator): Promise<string> => {
      try {
        return (await loc.inputValue()).trim();
      } catch {
        return '';
      }
    };

    const [text, sender] = await Promise.all([tryGet(this.textInput), tryGet(this.senderInput)]);

    const hasTokens = async (root: Locator): Promise<boolean> => {
      const tokens = root.locator('.p-multiselect-token');
      return (await tokens.count()) > 0;
    };

    const campaignTokens = await hasTokens(this.campaignNameSelect);
    const stepLabel = (await this.stepSelectLabel.textContent())?.trim() ?? '';
    const stepSelected = stepLabel !== '' && stepLabel.toLowerCase() !== 'step';

    return Boolean(text || sender || campaignTokens || stepSelected);
  }

  async clickSearch(): Promise<void> {
    await Promise.all([this.waitForCampaignsTableReload(10_000), this.searchButton.click()]);
  }

  async clickReset(): Promise<void> {
    if (!(await this.hasAnyPrimitiveFilterValue())) {
      await this.resetButton.click();
      return;
    }

    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.resetButton.click(),
    ]);
  }

  async expandFiltersPanel(): Promise<void> {
    const expanded = await this.filtersToggleButton.getAttribute('aria-expanded');
    if (expanded !== 'true') {
      await this.filtersToggleButton.click();
      await expect(this.primitiveFiltersRoot).toBeVisible();
    }
  }

  async collapseFiltersPanel(): Promise<void> {
    const expanded = await this.filtersToggleButton.getAttribute('aria-expanded');
    if (expanded === 'true') {
      await this.filtersToggleButton.click();
      await expect(this.primitiveFiltersRoot).toBeHidden();
    }
  }

  // ====== FILTERS FIELDS ======

  async setText(value: string): Promise<void> {
    await this.textInput.fill(value);
  }

  async setSender(value: string): Promise<void> {
    await this.senderInput.fill(value);
  }

  private async selectFromMultiSelect(selectRoot: Locator, optionText: string): Promise<void> {
    await expect(selectRoot).toBeVisible();
    await selectRoot.click();

    const overlay = this.page.locator('.p-multiselect-overlay:visible');
    const panel = this.page.locator('.p-multiselect-panel:visible');
    const container = overlay.or(panel);
    await expect(container).toBeVisible();

    const searchInput = container.locator('input[type="text"], .p-multiselect-filter');
    if ((await searchInput.count()) > 0) {
      await searchInput.first().fill(optionText.trim());
      await this.page.waitForTimeout(300);
    }

    const options = container.locator('li.p-multiselect-option:not(.p-multiselect-option-group)');
    const option = options.filter({ hasText: optionText }).first();
    await expect(option).toBeVisible();
    await option.click();

    await this.page.keyboard.press('Escape');
  }

  async selectCampaignName(name: string): Promise<void> {
    await this.selectFromMultiSelect(this.campaignNameSelect, name);
  }

  private async selectFromSelect(selectRoot: Locator, optionText: string): Promise<void> {
    await expect(selectRoot).toBeVisible();
    await selectRoot.click();

    const overlay = this.page.locator('.p-select-overlay:visible');
    const panel = this.page.locator('.p-select-panel:visible');
    const container = overlay.or(panel);
    await expect(container).toBeVisible();

    const option = container.locator('li[role="option"], li.p-select-option', {
      hasText: optionText,
    });

    await expect(option.first()).toBeVisible();
    await option.first().click();
  }

  async selectStep(stepName: string): Promise<void> {
    await this.selectFromSelect(this.stepSelect, stepName);
  }

  // ====== SORTING ======

  async sortByCampaignName(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.campaignName);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.campaignNameSortIcon.click(),
    ]);

    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.campaignName,
        before
      ).catch(() => undefined);
    }
  }

  async sortByText(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.text);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.textSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.text,
        before
      ).catch(() => undefined);
    }
  }

  async sortBySender(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.sender);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.senderSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.sender,
        before
      ).catch(() => undefined);
    }
  }

  async sortByCountSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.countSms);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.countSmsSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.countSms,
        before
      ).catch(() => undefined);
    }
  }

  async sortBySentSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.sentSms);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.sentSmsSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.sentSms,
        before
      ).catch(() => undefined);
    }
  }

  async sortBySentParts(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.sentParts);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.sentPartsSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.sentParts,
        before
      ).catch(() => undefined);
    }
  }

  async sortByWaitSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.waitSms);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.waitSmsSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.waitSms,
        before
      ).catch(() => undefined);
    }
  }

  async sortByBlockedSms(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.blockedSms);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.blockedSmsSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.blockedSms,
        before
      ).catch(() => undefined);
    }
  }

  async sortByStep(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableColumns.step);
    await Promise.all([
      this.waitForCampaignsTableReload(10_000).catch(() => undefined),
      this.stepSortIcon.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableColumns.step,
        before
      ).catch(() => undefined);
    }
  }

  async expectSortedByCampaignNameAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.campaignName, 'asc');
  }

  async expectSortedByCampaignNameDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.campaignName, 'desc');
  }

  async expectSortedByTextAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.text, 'asc');
  }

  async expectSortedByTextDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.text, 'desc');
  }

  async expectSortedBySenderAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.sender, 'asc');
  }

  async expectSortedBySenderDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.sender, 'desc');
  }

  async expectSortedByCountSmsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.countSms, 'asc');
  }

  async expectSortedByCountSmsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.countSms, 'desc');
  }

  async expectSortedBySentSmsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.sentSms, 'asc');
  }

  async expectSortedBySentSmsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.sentSms, 'desc');
  }

  async expectSortedBySentPartsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.sentParts, 'asc');
  }

  async expectSortedBySentPartsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.sentParts, 'desc');
  }

  async expectSortedByWaitSmsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.waitSms, 'asc');
  }

  async expectSortedByWaitSmsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.waitSms, 'desc');
  }

  async expectSortedByBlockedSmsAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.blockedSms, 'asc');
  }

  async expectSortedByBlockedSmsDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableColumns.blockedSms, 'desc');
  }

  async expectSortedByStepAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.step, 'asc');
  }

  async expectSortedByStepDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableColumns.step, 'desc');
  }

  // ====== TABLE / ROW HELPERS ======

  getRowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  cellByIndex(rowIndex: number, cellIndex: number): Locator {
    return this.getRowByIndex(rowIndex).locator('td').nth(cellIndex);
  }

  async getCellTextByRowIndex(rowIndex: number, colIndex1Based: number): Promise<string> {
    return this.getCellText(this.tableRows, rowIndex, colIndex1Based);
  }

  getDatabasesListByRowIndex(index: number): Locator {
    return this.getRowByIndex(index).locator('[data-test="groups-list"]');
  }

  getExcludedDatabasesListByRowIndex(index: number): Locator {
    return this.getRowByIndex(index).locator('[data-test="excluded-groups-list"]');
  }

  getShowPhoneNumbersButtonByRowIndex(index: number): Locator {
    return this.getRowByIndex(index).locator('[data-test="show-phone-numbers-button"]');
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
    const recheckIntervalMs = 5_000;
    const startTime = Date.now();

    while (Date.now() - startTime < timeoutMs) {
      const count = await this.tableRows.count();
      if (count >= min) return;

      if (Date.now() - startTime < timeoutMs - recheckIntervalMs) {
        // IMPORTANT: do not reload the page here.
        // Reloading after clicking Search can mask bugs and can also lead to a state
        // where the UI filter is no longer applied (the request is not re-triggered).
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
      `Expected at least ${min} rows, but found ${finalCount} after ${timeoutMs}ms`
    ).toBeGreaterThanOrEqual(min);
  }

  // ====== ACTION MENU ======

  getActionMenuRootButtonById(campaignId: string | number): Locator {
    return this.page.locator(`[data-test="campaigns-page-table-action-menu-root-${campaignId}"]`);
  }

  getActionMenuListById(campaignId: string | number): Locator {
    return this.page.locator(`[data-test="campaigns-page-table-action-menu-list-${campaignId}"]`);
  }

  getSuspendButtonById(campaignId: string | number): Locator {
    return this.getActionMenuListById(campaignId).locator(
      '[data-test="campaigns-page-table-action-menu-item-suspend"]'
    );
  }

  private async getActionMenuListByRootButton(rootButton: Locator): Promise<Locator> {
    const controls = await rootButton.getAttribute('aria-controls');
    if (controls) {
      return this.page.locator(`#${controls}`);
    }

    return this.actionMenuLists.first();
  }

  async openActionMenuById(campaignId: string | number): Promise<void> {
    const btn = this.getActionMenuRootButtonById(campaignId);
    await expect(btn).toBeVisible();
    await btn.click();
    await expect(this.getActionMenuListById(campaignId)).toBeVisible();
  }

  async openActionMenuByRowIndex(index: number): Promise<void> {
    const row = this.getRowByIndex(index);
    const btn = row.locator('[data-test^="campaigns-page-table-action-menu-root-"]').first();
    await expect(btn).toBeVisible();
    await btn.click();

    const list = await this.getActionMenuListByRootButton(btn);
    await expect(list).toBeVisible();
  }

  // ====== TABLE RELOAD ======

  async reloadAndWaitTable(): Promise<void> {
    const listResp = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(CAMPAIGNS_SMS_API_URL_PART) &&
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

  async verifySMSHasParts(parts: string) {
      const sentParts = this.cellByIndex(0, this.tableColumns.sentParts);
      await expect(sentParts).toHaveText(parts, { timeout: 10_000 });
  }
}
