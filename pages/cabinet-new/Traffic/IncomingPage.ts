import { Locator, Page, expect, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

const INCOMING_API_URL_PART = '/incoming';

export class IncomingPage extends BasePage {
  private readonly tableColumns = {
    checkbox: 1,
    id: 2,
    direction: 3,
    sender: 4,
    phone: 5,
    dateReceive: 6,
    textSms: 7,
    campaign: 8,
  } as const;

  private readonly tableSortColumns = {
    checkbox: 0,
    id: 1,
    direction: 2,
    sender: 3,
    phone: 4,
    dateReceive: 5,
    textSms: 6,
    campaign: 7,
  } as const;

  readonly card: Locator;

  readonly filtersPanel: Locator;
  readonly filtersPanelToggleIcon: Locator;
  readonly primitiveFiltersSearchBtn: Locator;
  readonly primitiveFiltersResetBtn: Locator;

  readonly actionAddToAddressBookBtn: Locator;
  readonly actionExportBtn: Locator;
  readonly actionDeleteSelectedBtn: Locator;

  readonly filterIdSms: Locator;
  readonly filterSender: Locator;
  readonly filterPhone: Locator;
  readonly filterDateReceive: Locator;
  readonly filterTextSms: Locator;
  readonly filterCampaigns: Locator;

  readonly datePickerPanel: Locator;
  readonly datePickerTodayButton: Locator;

  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableHeaderCheckbox: Locator;
  readonly tableHeaderCheckboxInput: Locator;
  readonly tableHeaderCheckboxBox: Locator;

  readonly columnIdSms: Locator;
  readonly columnDirection: Locator;
  readonly columnSender: Locator;
  readonly columnPhone: Locator;
  readonly columnDateReceive: Locator;
  readonly columnTextSms: Locator;
  readonly columnCampaign: Locator;

  readonly sortIconIdSms: Locator;
  readonly sortIconSender: Locator;
  readonly sortIconPhone: Locator;
  readonly sortIconDateReceive: Locator;
  readonly sortIconTextSms: Locator;
  readonly sortIconCampaign: Locator;

  readonly paginatorRoot: Locator;
  readonly paginatorContent: Locator;
  readonly firstPageBtn: Locator;
  readonly prevPageBtn: Locator;
  readonly pagesContainer: Locator;
  readonly nextPageBtn: Locator;
  readonly lastPageBtn: Locator;
  readonly pageButtons: Locator;

  readonly infoMessage: Locator;
  readonly infoText: Locator;

  readonly confirmDialog: Locator;
  readonly confirmDialogDeleteButton: Locator;
  readonly confirmDialogCancelButton: Locator;

  readonly addToAddressBookDialog: Locator;
  readonly databaseSelect: Locator;
  readonly databaseNameInput: Locator;
  readonly confirmAddToAddressBookButton: Locator;
  readonly cancelAddToAddressBookButton: Locator;

  readonly flashAlertSuccessIcon: Locator;
  readonly flashAlertMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.card = this.getByDataTest('content');

    this.filtersPanel = this.getByDataTest('incoming-page-filters');
    this.filtersPanelToggleIcon = this.getByDataTest('primitive-filters-toggle-icon');
    this.primitiveFiltersSearchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.primitiveFiltersResetBtn = this.getByDataTest('primitive-filters-reset-btn');

    this.actionAddToAddressBookBtn = this.getByDataTest('primitive-filters-add-to-address-btn');
    this.actionExportBtn = this.getByDataTest('action-button-export');
    this.actionDeleteSelectedBtn = this.getByDataTest('incoming-contextual-action-bar').getByRole(
      'button',
      { name: 'Delete selected', exact: true }
    );

    this.filterIdSms = this.getByDataTest('filter-id-sms-input');
    this.filterSender = this.getByDataTest('filter-sender-input');
    this.filterPhone = this.getByDataTest('filter-phone-input');
    this.filterDateReceive = this.getByDataTest('filter-date-receive-datepicker');
    this.filterTextSms = this.getByDataTest('filter-text-sms-input');
    this.filterCampaigns = this.getByDataTest('filter-sms-campaigns-multiselect');

    this.datePickerPanel = this.page.locator('.p-datepicker-panel[role="dialog"]');
    this.datePickerTodayButton = this.datePickerPanel.locator('button.p-datepicker-today-button');

    this.tableRoot = this.getByDataTest('smpp-data-table-root');
    this.tableBody = this.getByDataTest('smpp-data-table-tbody');
    this.tableHeaderCheckbox = this.getByDataTest('smpp-data-table-header-checkbox');
    this.tableHeaderCheckboxInput = this.getByDataTest('smpp-data-table-header-checkbox-input');
    this.tableHeaderCheckboxBox = this.getByDataTest('smpp-data-table-header-checkbox-box');

    this.columnIdSms = this.getByDataTest('column-id-sms');
    this.columnDirection = this.getByDataTest('column-direction');
    this.columnSender = this.getByDataTest('column-sender');
    this.columnPhone = this.getByDataTest('column-phone');
    this.columnDateReceive = this.getByDataTest('column-date-receive');
    this.columnTextSms = this.getByDataTest('column-text-sms');
    this.columnCampaign = this.getByDataTest('column-campaign');

    this.sortIconIdSms = this.getByDataTest('filter-id-sms-sort-icon');
    this.sortIconSender = this.getByDataTest('filter-sender-sort-icon');
    this.sortIconPhone = this.getByDataTest('filter-phone-sort-icon');
    this.sortIconDateReceive = this.getByDataTest('filter-date-receive-sort-icon');
    this.sortIconTextSms = this.getByDataTest('filter-text-sms-sort-icon');
    this.sortIconCampaign = this.getByDataTest('filter-campaign-sort-icon');

    this.paginatorRoot = this.getByDataTest('smpp-data-table-paginator-root').first();
    this.paginatorContent = this.getByDataTest('smpp-data-table-paginator-content').first();
    this.firstPageBtn = this.getByDataTest('smpp-data-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('smpp-data-table-prev-page').first();
    this.pagesContainer = this.getByDataTest('smpp-data-table-pages').first();
    this.nextPageBtn = this.getByDataTest('smpp-data-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('smpp-data-table-last-page').first();
    this.pageButtons = this.getByDataTest('smpp-data-table-page-button');

    this.infoMessage = this.getByDataTest('smpp-data-table-empty');
    this.infoText = this.getByDataTest('info-text');

    this.confirmDialog = this.page.locator('.p-confirmdialog');
    this.confirmDialogDeleteButton = this.confirmDialog.locator(
      'button.p-confirmdialog-accept-button'
    );
    this.confirmDialogCancelButton = this.confirmDialog.locator(
      'button.p-confirmdialog-reject-button'
    );

    this.addToAddressBookDialog = this.getByDataTest('add-address-book');
    this.databaseSelect = this.getByDataTest('database-select');
    this.databaseNameInput = this.getByDataTest('database-name-input');
    this.confirmAddToAddressBookButton = this.getByDataTest('confirm-add-to-address-book-button');
    this.cancelAddToAddressBookButton = this.getByDataTest('cancel-add-to-address-book-button');

    this.flashAlertSuccessIcon = this.getByDataTest('flash-alert-success-icon');
    this.flashAlertMessage = this.getByDataTest('flash-alert-message');
  }

  async gotoIncoming() {
    await test.step('Open Incoming page', async () => {
      await this.goto(`${webBaseUrl}/traffic/incoming`);
      await this.tableRoot.waitFor();
    });
  }

  async open() {
    await test.step('Open Incoming page', async () => {
      await this.gotoIncoming();
    });
  }

  async expectLoaded() {
    await test.step('Verify Incoming page is loaded', async () => {
      await expect(this.card).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
    });
  }

  async verifyDeleteAllBtnVisible(visible = true) {
    await test.step(`Verify Delete all button is ${visible ? 'visible' : 'hidden'}`, async () => {
      const button = this.getByDataTest('action-button-deleteAll').first();
      if (visible) {
        await expect(button).toBeVisible();
      } else {
        await expect(button).not.toBeVisible();
      }
    });
  }

  async verifyExportBtnVisible(visible = true) {
    await test.step(`Verify Export button is ${visible ? 'visible' : 'hidden'}`, async () => {
      const button = this.getByDataTest('action-button-export').first();
      if (visible) {
        await expect(button).toBeVisible();
      } else {
        await expect(button).not.toBeVisible();
      }
    });
  }

  async reloadAndWaitTable() {
    await test.step('Reload Incoming table', async () => {
      const listResp = this.page
        .waitForResponse(
          (r) => r.url().includes(INCOMING_API_URL_PART) && r.request().method() === 'GET',
          { timeout: 15_000 }
        )
        .catch(() => null);

      await this.page.reload();
      await this.expectLoaded();
      await listResp;
      await this.page.waitForTimeout(150);
    });
  }

  async reloadUntilHasRows(params?: { timeout?: number; intervals?: number[] }) {
    await test.step('Reload Incoming table until rows are visible', async () => {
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
    });
  }

  getTableRow(index: number): Locator {
    return this.getByDataTest(`smpp-data-table-row-${index}`);
  }

  get tableRows(): Locator {
    return this.tableBody.locator('tr');
  }

  getTableRows(): Locator {
    return this.tableRows;
  }

  async expectHasRows() {
    await test.step('Verify Incoming table has rows', async () => {
      await expect(this.tableRows.first()).toBeVisible({ timeout: 10_000 });
    });
  }

  async resetAndEnsureRows() {
    await test.step('Reset filters and ensure Incoming table has rows', async () => {
      await this.clickReset();
      await this.reloadUntilHasRows({ timeout: 60_000 });
    });
  }

  async getFirstRowId(): Promise<string> {
    return await test.step('Get first row ID', async () => {
      return await this.getCellText(this.tableRows, 0, this.tableColumns.id);
    });
  }

  async getFirstRowSender(): Promise<string> {
    return await test.step('Get first row sender', async () => {
      return await this.getCellText(this.tableRows, 0, this.tableColumns.sender);
    });
  }

  async getFirstRowPhone(): Promise<string> {
    return await test.step('Get first row phone', async () => {
      return await this.getCellText(this.tableRows, 0, this.tableColumns.phone);
    });
  }

  async getFirstRowTextSms(): Promise<string> {
    return await test.step('Get first row SMS text', async () => {
      return await this.getCellText(this.tableRows, 0, this.tableColumns.textSms);
    });
  }

  async getFirstRowCampaign(): Promise<string> {
    return await test.step('Get first row campaign', async () => {
      return await this.getCellText(this.tableRows, 0, this.tableColumns.campaign);
    });
  }

  async sortById() {
    await test.step('Sort Incoming table by ID', async () => {
      const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.columnIdSms.click(),
      ]);
      await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.id, before);
    });
  }

  async sortBySender() {
    await test.step('Sort Incoming table by sender', async () => {
      const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.sender);
      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.columnSender.click(),
      ]);
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableSortColumns.sender,
        before
      );
    });
  }

  async sortByPhone() {
    await test.step('Sort Incoming table by phone', async () => {
      const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.phone);
      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.columnPhone.click(),
      ]);
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableSortColumns.phone,
        before
      );
    });
  }

  async sortByDateReceive() {
    await test.step('Sort Incoming table by date received', async () => {
      const before = await this.getTableColumnValues(
        this.tableRows,
        this.tableSortColumns.dateReceive
      );
      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.columnDateReceive.click(),
      ]);
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableSortColumns.dateReceive,
        before
      );
    });
  }

  async sortByTextSms() {
    await test.step('Sort Incoming table by SMS text', async () => {
      const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.textSms);
      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.columnTextSms.click(),
      ]);
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableSortColumns.textSms,
        before
      );
    });
  }

  async sortByCampaign() {
    await test.step('Sort Incoming table by campaign', async () => {
      const before = await this.getTableColumnValues(
        this.tableRows,
        this.tableSortColumns.campaign
      );
      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.columnCampaign.click(),
      ]);
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableSortColumns.campaign,
        before
      );
    });
  }

  async expectSortedByIdAsc() {
    await test.step('Verify Incoming table is sorted by ID ascending', async () => {
      await this.waitIdle();
      await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'asc');
    });
  }

  async expectSortedByIdDesc() {
    await test.step('Verify Incoming table is sorted by ID descending', async () => {
      await this.waitIdle();
      await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'desc');
    });
  }

  async expectSortedBySenderAsc() {
    await test.step('Verify Incoming table is sorted by sender ascending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.sender, 'asc');
    });
  }

  async expectSortedBySenderDesc() {
    await test.step('Verify Incoming table is sorted by sender descending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.sender, 'desc');
    });
  }

  async expectSortedByPhoneAsc() {
    await test.step('Verify Incoming table is sorted by phone ascending', async () => {
      await this.waitIdle();
      await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.phone, 'asc');
    });
  }

  async expectSortedByPhoneDesc() {
    await test.step('Verify Incoming table is sorted by phone descending', async () => {
      await this.waitIdle();
      await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.phone, 'desc');
    });
  }

  async expectSortedByDateReceiveAsc() {
    await test.step('Verify Incoming table is sorted by date ascending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.dateReceive, 'asc');
    });
  }

  async expectSortedByDateReceiveDesc() {
    await test.step('Verify Incoming table is sorted by date descending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.dateReceive, 'desc');
    });
  }

  async expectSortedByTextSmsAsc() {
    await test.step('Verify Incoming table is sorted by SMS text ascending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.textSms, 'asc');
    });
  }

  async expectSortedByTextSmsDesc() {
    await test.step('Verify Incoming table is sorted by SMS text descending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.textSms, 'desc');
    });
  }

  async expectSortedByCampaignAsc() {
    await test.step('Verify Incoming table is sorted by campaign ascending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.campaign, 'asc');
    });
  }

  async expectSortedByCampaignDesc() {
    await test.step('Verify Incoming table is sorted by campaign descending', async () => {
      await this.waitIdle();
      await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.campaign, 'desc');
    });
  }

  async goNextPageIfPossible() {
    await test.step('Go to next Incoming page if available', async () => {
      await expect(this.paginatorRoot).toBeVisible();
      if (!(await this.nextPageBtn.isVisible())) return;

      const enabled = await this.nextPageBtn.isEnabled().catch(() => false);
      if (!enabled) return;

      await Promise.all([
        this.waitForIncomingTableReload(15_000).catch(() => undefined),
        this.nextPageBtn.click(),
      ]);
      await this.expectHasRows();
    });
  }

  async clickNextPage() {
    await test.step('Click next Incoming page', async () => {
      await Promise.all([
        this.waitForIncomingTableReload(15_000).catch(() => undefined),
        this.nextPageBtn.click(),
      ]);
    });
  }

  async clickPrevPage() {
    await test.step('Click previous Incoming page', async () => {
      await Promise.all([
        this.waitForIncomingTableReload(15_000).catch(() => undefined),
        this.prevPageBtn.click(),
      ]);
    });
  }

  async clickFirstPage() {
    await test.step('Click first Incoming page', async () => {
      await Promise.all([
        this.waitForIncomingTableReload(15_000).catch(() => undefined),
        this.firstPageBtn.click(),
      ]);
    });
  }

  async clickLastPage() {
    await test.step('Click last Incoming page', async () => {
      await Promise.all([
        this.waitForIncomingTableReload(15_000).catch(() => undefined),
        this.lastPageBtn.click(),
      ]);
    });
  }

  getPageButton(pageNumber: number): Locator {
    return this.pagesContainer.locator('button', { hasText: pageNumber.toString() });
  }

  async goToPage(pageNumber: number) {
    await test.step(`Go to Incoming page ${pageNumber}`, async () => {
      await Promise.all([
        this.waitForIncomingTableReload(15_000).catch(() => undefined),
        this.getPageButton(pageNumber).click(),
      ]);
    });
  }

  async setIdSms(value: string) {
    await test.step(`Set Incoming ID filter to "${value}"`, async () => {
      await this.filterIdSms.fill(value);
    });
  }

  async setSender(value: string) {
    await test.step(`Set Incoming sender filter to "${value}"`, async () => {
      await this.filterSender.fill(value);
    });
  }

  async setPhone(value: string) {
    await test.step(`Set Incoming phone filter to "${value}"`, async () => {
      await this.filterPhone.fill(value);
    });
  }

  async setDateReceive(value: string) {
    await test.step(`Set Incoming date filter to "${value}"`, async () => {
      await this.filterDateReceive.fill(value);
    });
  }

  async setDateReceiveTodayViaDatepicker() {
    await test.step('Set Incoming date filter to today', async () => {
      await this.filterDateReceive.click();
      await expect(this.datePickerPanel).toBeVisible({ timeout: 7_000 });
      await expect(this.datePickerTodayButton).toBeVisible({ timeout: 7_000 });
      await this.datePickerTodayButton.click();
    });
  }

  async setTextSms(value: string) {
    await test.step(`Set Incoming SMS text filter to "${value}"`, async () => {
      await this.filterTextSms.fill(value);
    });
  }

  async expectFiltersCleared() {
    await test.step('Verify Incoming filters are cleared', async () => {
      await expect(this.filterIdSms).toHaveValue('');
      await expect(this.filterSender).toHaveValue('');
      await expect(this.filterPhone).toHaveValue('');
      await expect(this.filterTextSms).toHaveValue('');
    });
  }

  get smsIdFilter(): Locator {
    return this.filterIdSms;
  }

  get senderFilter(): Locator {
    return this.filterSender;
  }

  get phoneFilter(): Locator {
    return this.filterPhone;
  }

  get dateFilter(): Locator {
    return this.filterDateReceive;
  }

  get textSmsFilter(): Locator {
    return this.filterTextSms;
  }

  get campaignsFilter(): Locator {
    return this.filterCampaigns;
  }

  get idColumnHeader(): Locator {
    return this.columnIdSms;
  }

  get senderColumnHeader(): Locator {
    return this.columnSender;
  }

  get phoneColumnHeader(): Locator {
    return this.columnPhone;
  }

  get dateReceiveColumnHeader(): Locator {
    return this.columnDateReceive;
  }

  get textSmsColumnHeader(): Locator {
    return this.columnTextSms;
  }

  get campaignColumnHeader(): Locator {
    return this.columnCampaign;
  }

  get addToAddressBookButton(): Locator {
    return this.actionAddToAddressBookBtn;
  }

  get exportButton(): Locator {
    return this.actionExportBtn;
  }

  get deleteSelectedButton(): Locator {
    return this.actionDeleteSelectedBtn;
  }

  get emptyStateMessage(): Locator {
    return this.infoMessage;
  }

  get paginatorContainer(): Locator {
    return this.paginatorRoot;
  }

  getRowCheckbox(index: number): Locator {
    return this.getTableRow(index).locator('[data-test="smpp-data-table-row-checkbox"]');
  }

  getRowCheckboxInput(index: number): Locator {
    return this.getTableRow(index).locator('[data-test="smpp-data-table-row-checkbox-input"]');
  }

  async selectRow(index: number) {
    await test.step(`Select Incoming row ${index + 1}`, async () => {
      await this.getRowCheckboxInput(index).click();
    });
  }

  async selectAllRows() {
    await test.step('Select all Incoming rows', async () => {
      await this.tableHeaderCheckboxInput.click();
    });
  }

  private async waitForIncomingTableReload(timeout = 7_000) {
    const respPromise = this.page
      .waitForResponse(
        (r) =>
          r.url().includes(INCOMING_API_URL_PART) &&
          r.request().method() !== 'OPTIONS' &&
          ['GET', 'POST'].includes(r.request().method()),
        { timeout }
      )
      .catch(() => null);

    const resp = await respPromise;
    if (!resp) return;

    if (!resp.ok()) {
      throw new Error(
        `Incoming table reload failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`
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

    const [id, sender, phone, date, text] = await Promise.all([
      tryGet(this.filterIdSms),
      tryGet(this.filterSender),
      tryGet(this.filterPhone),
      tryGet(this.filterDateReceive),
      tryGet(this.filterTextSms),
    ]);

    return Boolean(id || sender || phone || date || text);
  }

  async clickSearch() {
    await test.step('Apply Incoming filters', async () => {
      await Promise.all([
        this.waitForIncomingTableReload(10_000),
        this.primitiveFiltersSearchBtn.click(),
      ]);
    });
  }

  async clickReset() {
    await test.step('Reset Incoming filters', async () => {
      if (!(await this.hasAnyPrimitiveFilterValue())) {
        await this.primitiveFiltersResetBtn.click();
        return;
      }

      await Promise.all([
        this.waitForIncomingTableReload(10_000).catch(() => undefined),
        this.primitiveFiltersResetBtn.click(),
      ]);
    });
  }

  async clickDeleteSelected() {
    await test.step('Click Delete selected', async () => {
      await this.actionDeleteSelectedBtn.click();
    });
  }

  async expectDeleteSelectedButtonVisible() {
    await test.step('Verify Delete selected button is visible', async () => {
      await expect(this.actionDeleteSelectedBtn).toBeVisible();
    });
  }

  async confirmDeleteSelected() {
    await test.step('Confirm deletion of selected Incoming records', async () => {
      await expect(this.confirmDialog).toBeVisible({ timeout: 10_000 });

      const deleteResp = this.page
        .waitForResponse(
          (r) => r.url().includes('/incoming/selected') && r.request().method() === 'DELETE',
          { timeout: 15_000 }
        )
        .catch(() => null);

      const listResp = this.page
        .waitForResponse(
          (r) => r.url().includes(INCOMING_API_URL_PART) && r.request().method() === 'GET',
          { timeout: 15_000 }
        )
        .catch(() => null);

      await this.confirmDialogDeleteButton.click();
      await deleteResp;
      await listResp;
    });
  }

  async cancelDeleteSelected() {
    await test.step('Cancel deletion of selected Incoming records', async () => {
      await expect(this.confirmDialog).toBeVisible({ timeout: 10_000 });
      await this.confirmDialogCancelButton.click();
      await expect(this.confirmDialog).toBeHidden();
    });
  }

  async clickAddToAddressBook() {
    await test.step('Open Add to Address Book dialog', async () => {
      await this.actionAddToAddressBookBtn.click();
      await expect(this.addToAddressBookDialog).toBeVisible({ timeout: 10_000 });
    });
  }

  async addToNewDatabase(databaseName: string) {
    await test.step(`Add selected records to new database "${databaseName}"`, async () => {
      await expect(this.addToAddressBookDialog).toBeVisible({ timeout: 10_000 });
      await this.databaseNameInput.fill(databaseName);

      const addResp = this.page
        .waitForResponse(
          (r) => r.url().includes('/incoming/address-book') && r.request().method() === 'POST',
          { timeout: 15_000 }
        )
        .catch(() => null);

      await this.confirmAddToAddressBookButton.click();
      await addResp;
    });
  }

  async addToExistingDatabase(databaseNameOrPartial: string) {
    await test.step(`Add selected records to database "${databaseNameOrPartial}"`, async () => {
      await expect(this.addToAddressBookDialog).toBeVisible({ timeout: 10_000 });
      await this.databaseSelect.click();

      const option = this.page.locator('.p-select-overlay .p-select-option', {
        hasText: databaseNameOrPartial,
      });
      await option.click();

      const addResp = this.page
        .waitForResponse(
          (r) => r.url().includes('/incoming/address-book') && r.request().method() === 'POST',
          { timeout: 15_000 }
        )
        .catch(() => null);

      await this.confirmAddToAddressBookButton.click();
      await addResp;
    });
  }

  async cancelAddToAddressBook() {
    await test.step('Cancel adding records to Address Book', async () => {
      await expect(this.addToAddressBookDialog).toBeVisible({ timeout: 10_000 });
      await this.cancelAddToAddressBookButton.click();
      await expect(this.addToAddressBookDialog).toBeHidden();
    });
  }

  async clickExport() {
    await test.step('Export Incoming records', async () => {
      await this.actionExportBtn.click();
    });
  }

  async expectSuccessFlashAlert() {
    await test.step('Verify success alert is visible', async () => {
      await expect(this.flashAlertSuccessIcon).toBeVisible({ timeout: 10_000 });
    });
  }

  async toggleFiltersPanel() {
    await test.step('Toggle Incoming filters panel', async () => {
      await this.filtersPanelToggleIcon.click();
    });
  }

  async getRowCount(): Promise<number> {
    return await test.step('Get Incoming row count', async () => {
      return await this.tableBody.locator('tr').count();
    });
  }

  async waitForRows(timeout = 30_000) {
    await test.step('Wait for Incoming rows', async () => {
      await expect(this.tableBody.locator('tr').first()).toBeVisible({ timeout });
    });
  }

  async expectEmptyStateVisible() {
    await test.step('Verify Incoming empty state is visible', async () => {
      await expect(this.infoMessage).toBeVisible();
    });
  }

  async selectFirstRow() {
    const l = this.getByDataTest('smpp-data-table-row-checkbox-input');
    await l.first().click();
  }

  async verifyDeleteSelectedBtnVisible(visible = true) {
    await this.selectFirstRow();
    const l = this.page.locator('button[aria-label="Delete"]');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }
}
