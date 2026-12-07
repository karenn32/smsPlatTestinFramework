import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class BlacklistPage extends BasePage {
  readonly page: Page;

  // ====== ROOTS ======
  readonly contentRoot: Locator;
  readonly filtersRoot: Locator;
  readonly primitiveFiltersRoot: Locator;

  // ====== FILTERS ACTIONS ======
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly filtersToggleButton: Locator;
  readonly filtersToggleIcon: Locator;

  // ====== ACTION BUTTONS (DESKTOP) ======
  readonly createButton: Locator;
  readonly exportButton: Locator;
  readonly deleteSelectedButton: Locator;
  readonly deleteAllButton: Locator;

  // ====== MOBILE TOOLBAR ======
  readonly mobileToolbar: Locator;
  readonly mobileDeleteSelectedButton: Locator;
  readonly mobileDeleteAllButton: Locator;

  // ====== FILTER FIELDS ======
  readonly idInput: Locator;
  readonly phoneInput: Locator;
  readonly commentInput: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly tableEmptyMessageRow: Locator;

  readonly headerCheckbox: Locator;
  readonly headerCheckboxInput: Locator;
  readonly headerCheckboxBox: Locator;

  // Header columns / sorting
  readonly idHeaderSortCell: Locator;
  readonly idSortIcon: Locator;
  readonly phoneHeaderSortCell: Locator;
  readonly phoneSortIcon: Locator;
  readonly commentHeaderSortCell: Locator;
  readonly commentSortIcon: Locator;
  readonly createdAtHeaderSortCell: Locator;
  readonly createdAtSortIcon: Locator;

  // Column filter buttons
  readonly idFilterButton: Locator;
  readonly phoneFilterButton: Locator;
  readonly commentFilterButton: Locator;

  // ====== PAGINATOR ======
  readonly paginatorRoot: Locator;
  readonly paginatorPages: Locator;
  readonly paginatorPageButtons: Locator;
  readonly paginatorFirst: Locator;
  readonly paginatorPrev: Locator;
  readonly paginatorNext: Locator;
  readonly paginatorLast: Locator;
  readonly paginatorActivePageButton: Locator;
  readonly paginatorReport: Locator;
  readonly rowsPerPageDropdown: Locator;

  // ====== ADD MODAL ======
  readonly addPhoneComponent: Locator;
  readonly addModalRoot: Locator;

  readonly addPhoneTabsRoot: Locator;
  readonly addPhoneTabLink: Locator;
  readonly bulkUploadTabLink: Locator;

  // Single add tab
  readonly addPhoneTabContent: Locator;
  readonly addPhoneList: Locator;
  readonly addPhoneItems: Locator;
  readonly addNewPhoneButton: Locator;

  // Bulk upload tab
  readonly bulkUploadTabContent: Locator;
  readonly bulkUploadFileStatus: Locator;
  readonly bulkUploadNoFileLoadedLabel: Locator;
  readonly bulkUploadRoot: Locator;
  readonly bulkUploadInput: Locator;
  readonly bulkUploadChooseButton: Locator;
  readonly bulkUploadLoadButton: Locator;
  readonly bulkUploadCancelButton: Locator;
  readonly bulkUploadDragDropArea: Locator;
  readonly bulkUploadInstructions: Locator;
  readonly bulkUploadCommentInput: Locator;

  // Modal actions
  readonly addPhoneActionsRoot: Locator;
  readonly addPhoneCancelButton: Locator;
  readonly addPhoneSubmitButton: Locator;

  // ====== ACTION MENU (ROW) ======
  private lastOpenedActionMenuId?: string | number;

  // ====== CONFIRM DIALOG ======
  readonly confirmDialogAcceptDeleteButton: Locator;

  // ====== TABLE COLUMN INDEXES ======
  private readonly idColumnIndex = 1;
  private readonly phoneColumnIndex = 2;
  private readonly commentColumnIndex = 3;
  private readonly createdAtColumnIndex = 4;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.contentRoot = this.getByDataTest('content');
    this.filtersRoot = this.getByDataTest('black-list-filters');
    this.primitiveFiltersRoot = this.getByDataTest('black-list-primitive-filters');

    this.searchButton = this.filtersRoot.locator('[data-test="primitive-filters-search-btn"]');
    this.resetButton = this.filtersRoot.locator('[data-test="primitive-filters-reset-btn"]');
    this.filtersToggleButton = this.filtersRoot.locator('.p-panel-toggle-button');
    this.filtersToggleIcon = this.filtersRoot.locator(
      '[data-test="primitive-filters-toggle-icon"]'
    );

    this.createButton = this.filtersRoot.locator('[data-test="primitive-filters-create-btn"]');
    this.exportButton = this.filtersRoot.locator('[data-test="action-button-export"]');
    this.deleteSelectedButton = this.filtersRoot.locator(
      '[data-test="action-button-deleteSelected"]'
    );
    this.deleteAllButton = this.filtersRoot.locator('[data-test="action-button-deleteAll"]');

    this.mobileToolbar = this.getByDataTest('black-list-toolbar');
    this.mobileDeleteSelectedButton = this.getByDataTest('black-list-delete-selected');
    this.mobileDeleteAllButton = this.getByDataTest('black-list-delete-all');

    this.idInput = this.getByDataTest('black-list-id-input');
    this.phoneInput = this.getByDataTest('black-list-phone-input');
    this.commentInput = this.getByDataTest('black-list-comment-input');

    this.tableRoot = this.getByDataTest('black-list-table-root');
    this.tableBody = this.getByDataTest('black-list-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.tableEmptyMessageRow = this.tableBody.locator('tr.p-datatable-empty-message');

    this.headerCheckbox = this.getByDataTest('black-list-table-header-checkbox');
    this.headerCheckboxInput = this.getByDataTest('black-list-table-header-checkbox-input');
    this.headerCheckboxBox = this.getByDataTest('black-list-table-header-checkbox-box');

    this.idHeaderSortCell = this.getByDataTest('blacklist-table-id-header-sort-cell');
    this.idSortIcon = this.getByDataTest('blacklist-table-id-sort-icon');
    this.phoneHeaderSortCell = this.getByDataTest('blacklist-table-phone-header-sort-cell');
    this.phoneSortIcon = this.getByDataTest('blacklist-table-phone-sort-icon');
    this.commentHeaderSortCell = this.getByDataTest('blacklist-table-comment-header-sort-cell');
    this.commentSortIcon = this.getByDataTest('blacklist-table-comment-sort-icon');
    this.createdAtHeaderSortCell = this.getByDataTest(
      'blacklist-table-created-at-header-sort-cell'
    );
    this.createdAtSortIcon = this.getByDataTest('blacklist-table-created-at-sort-icon');

    this.idFilterButton = this.getByDataTest('blacklist-table-id-filter-button');
    this.phoneFilterButton = this.getByDataTest('blacklist-table-phone-filter-button');
    this.commentFilterButton = this.getByDataTest('blacklist-table-comment-filter-button');

    this.paginatorRoot = this.getByDataTest('black-list-table-paginator-root').first();
    this.paginatorPages = this.getByDataTest('black-list-table-pages');
    this.paginatorPageButtons = this.getByDataTest('black-list-table-page-button');
    this.paginatorFirst = this.getByDataTest('black-list-table-first-page').first();
    this.paginatorPrev = this.getByDataTest('black-list-table-prev-page').first();
    this.paginatorNext = this.getByDataTest('black-list-table-next-page').first();
    this.paginatorLast = this.getByDataTest('black-list-table-last-page').first();
    this.paginatorActivePageButton = this.paginatorRoot.locator(
      '[data-test="black-list-table-page-button"][aria-current="page"]'
    );
    this.paginatorReport = this.getByDataTest('black-list-table-page-report');
    this.rowsPerPageDropdown = this.getByDataTest(
      'black-list-table-rows-per-page-dropdown'
    ).first();

    this.addPhoneComponent = this.getByDataTest('black-list-add-phone');

    // PrimeVue Dialog is teleported; the template wrapper may stay in DOM but hidden.
    // Anchor modal locators to the actual rendered dialog containing our tabs.
    this.addModalRoot = page.locator('.p-dialog', {
      has: this.getByDataTest('black-list-phone-tabs'),
    });

    this.addPhoneTabsRoot = this.addModalRoot.locator('[data-test="black-list-phone-tabs"]');
    this.addPhoneTabLink = this.addPhoneTabsRoot.locator('[data-test="add-phone-tab-link"]');
    this.bulkUploadTabLink = this.addPhoneTabsRoot.locator('[data-test="bulk-upload-tab-link"]');

    this.addPhoneTabContent = this.addModalRoot.locator('[data-test="add-phone-tab-content"]');
    this.addPhoneList = this.addModalRoot.locator('[data-test="black-list-add-phone-list"]');
    this.addPhoneItems = this.addPhoneList.locator('[data-test^="black-list-add-phone-item-"]');
    this.addNewPhoneButton = this.addModalRoot.locator(
      '[data-test="black-list-add-new-phone-button"]'
    );

    this.bulkUploadTabContent = this.addModalRoot.locator('[data-test="bulk-upload-tab-content"]');
    this.bulkUploadFileStatus = this.addModalRoot.locator(
      '[data-test="black-list-phone-file-status"]'
    );
    this.bulkUploadNoFileLoadedLabel = this.bulkUploadFileStatus.locator(
      '[data-test="no-black-list-phone-no-file"]'
    );
    this.bulkUploadRoot = this.addModalRoot.locator('[data-test="black-list-phone-upload"]');
    this.bulkUploadInput = this.bulkUploadRoot.locator('input[type="file"]');
    this.bulkUploadChooseButton = this.bulkUploadRoot.locator('.p-fileupload-choose-button');
    this.bulkUploadLoadButton = this.bulkUploadRoot.locator('.p-fileupload-upload-button');
    this.bulkUploadCancelButton = this.bulkUploadRoot.locator('.p-fileupload-cancel-button');
    this.bulkUploadDragDropArea = this.addModalRoot.locator(
      '[data-test="black-list-phone-drag-drop-area"]'
    );
    this.bulkUploadInstructions = this.addModalRoot.locator(
      '[data-test="black-list-bulk-upload-instructions"]'
    );
    this.bulkUploadCommentInput = this.bulkUploadTabContent.locator('[data-test="input-text"]');

    this.addPhoneActionsRoot = this.addModalRoot.locator('[data-test="black-list-phone-actions"]');
    this.addPhoneCancelButton = this.addPhoneActionsRoot.locator(
      '[data-test="black-list-phone-cancel"]'
    );
    this.addPhoneSubmitButton = this.addPhoneActionsRoot.locator(
      '[data-test="black-list-phone-submit"]'
    );

    this.confirmDialogAcceptDeleteButton = page.locator('button.p-confirmdialog-accept-button', {
      hasText: 'Delete',
    });
  }

  // ====== NAVIGATION ======

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/sms/blacklist`);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.filtersRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  async expectHasRows(): Promise<void> {
    await expect.poll(async () => this.tableRows.count(), { timeout: 10_000 }).toBeGreaterThan(0);
    await expect(this.tableRows.first()).toBeVisible();
  }

  async expectEmptyState(): Promise<void> {
    await expect(this.tableEmptyMessageRow).toBeVisible();
  }

  // ====== ADD PHONE MODAL ======

  async openAddPhoneModal(): Promise<void> {
    await this.clickCreate();
    await this.expectAddPhoneModalVisible();
  }

  async expectAddPhoneModalVisible(): Promise<void> {
    await expect(this.addModalRoot).toBeVisible();
    await expect(this.addPhoneTabsRoot).toBeVisible();
    await expect(this.addPhoneActionsRoot).toBeVisible();
  }

  async selectAddPhonesTab(): Promise<void> {
    await expect(this.addPhoneTabLink).toBeVisible();
    await this.addPhoneTabLink.click();
    await expect(this.addPhoneTabContent).toBeVisible();
  }

  async selectBulkUploadTab(): Promise<void> {
    await expect(this.bulkUploadTabLink).toBeVisible();
    await this.bulkUploadTabLink.click();
    await expect(this.bulkUploadTabContent).toBeVisible();
  }

  addPhoneItemByIndex(index: number): Locator {
    return this.addPhoneItems.nth(index);
  }

  addSinglePhoneNumberInputByIndex(index: number): Locator {
    const item = this.addPhoneItemByIndex(index);
    return item.locator('[data-test="black-list-phone-input"] input');
  }

  addSinglePhoneCommentInputByIndex(index: number): Locator {
    const item = this.addPhoneItemByIndex(index);
    return item.locator('[data-test="black-list-phone-comment-input"] [data-test="input-text"]');
  }

  async clickAddNewPhoneRow(): Promise<void> {
    await this.selectAddPhonesTab();
    await expect(this.addNewPhoneButton).toBeVisible();
    await this.addNewPhoneButton.click();
  }

  async fillSinglePhoneRow(index: number, phoneNumber: string, comment?: string): Promise<void> {
    await this.selectAddPhonesTab();
    const numberInput = this.addSinglePhoneNumberInputByIndex(index);
    await expect(numberInput).toBeVisible();
    await numberInput.fill(phoneNumber);

    if (comment !== undefined) {
      const commentInput = this.addSinglePhoneCommentInputByIndex(index);
      await expect(commentInput).toBeVisible();
      await commentInput.fill(comment);
    }
  }

  async cancelAddPhones(): Promise<void> {
    await expect(this.addPhoneCancelButton).toBeVisible();
    await this.addPhoneCancelButton.click();
    await expect(this.addModalRoot).toBeHidden();
  }

  async submitAddPhones(): Promise<void> {
    await expect(this.addPhoneSubmitButton).toBeVisible();
    await this.addPhoneSubmitButton.click();
    await this.waitIdle();
  }

  async expectBulkUploadNoFileLoaded(): Promise<void> {
    await this.selectBulkUploadTab();
    await expect(this.bulkUploadNoFileLoadedLabel).toBeVisible();
  }

  async uploadBulkPhonesFile(filePath: string, comment: string = 'auto-test'): Promise<void> {
    await this.selectBulkUploadTab();
    await this.bulkUploadInput.setInputFiles(filePath);

    await expect(this.bulkUploadCommentInput).toBeVisible();
    await this.bulkUploadCommentInput.fill(comment);

    await expect(this.bulkUploadLoadButton).toBeEnabled();
    await this.bulkUploadLoadButton.click();
    await this.waitIdle();
  }

  // ====== FILTERS ======

  async setId(value: string): Promise<void> {
    await expect(this.idInput).toBeVisible();
    await this.idInput.fill(value);
  }

  async setPhone(value: string): Promise<void> {
    await expect(this.phoneInput).toBeVisible();
    await this.phoneInput.fill(value);
  }

  async setComment(value: string): Promise<void> {
    await expect(this.commentInput).toBeVisible();
    await this.commentInput.fill(value);
  }

  async clearFilters(): Promise<void> {
    await this.setId('');
    await this.setPhone('');
    await this.setComment('');
  }

  async expectFiltersCleared(): Promise<void> {
    await expect(this.idInput).toHaveValue('');
    await expect(this.phoneInput).toHaveValue('');
    await expect(this.commentInput).toHaveValue('');
  }

  // URL для ожидания API-ответа
  private readonly apiUrl = '/cabinet/v1/blacklist';

  private async clickAndWaitTableMayChange(button: Locator): Promise<void> {
    await expect(button).toBeVisible();
    await Promise.all([this.waitForTableReload(this.apiUrl), button.click()]);
  }

  async clickSearch(): Promise<void> {
    await this.clickAndWaitTableMayChange(this.searchButton);
  }

  async clickReset(): Promise<void> {
    await this.clickAndWaitTableMayChange(this.resetButton);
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

  // ====== TABLE HELPERS ======

  rowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  cellByIndex(rowIndex: number, cellIndex: number): Locator {
    return this.rowByIndex(rowIndex).locator('td').nth(cellIndex);
  }

  async getRowIdByIndex(rowIndex: number): Promise<string> {
    return this.getCellText(this.tableRows, rowIndex, this.idColumnIndex + 1);
  }

  async getRowPhoneByIndex(rowIndex: number): Promise<string> {
    return this.getCellText(this.tableRows, rowIndex, this.phoneColumnIndex + 1);
  }

  async getRowCommentByIndex(rowIndex: number): Promise<string> {
    return this.getCellText(this.tableRows, rowIndex, this.commentColumnIndex + 1);
  }

  async findRowIndexById(id: string | number): Promise<number> {
    const target = String(id);
    const count = await this.tableRows.count();
    for (let i = 0; i < count; i++) {
      const cellText = await this.getCellText(this.tableRows, i, this.idColumnIndex + 1);
      if (cellText === target) {
        return i;
      }
    }
    return -1;
  }

  async isRowWithIdPresent(id: string | number): Promise<boolean> {
    return (await this.findRowIndexById(id)) !== -1;
  }

  // ====== SELECTION ======

  async toggleSelectAll(): Promise<void> {
    await expect(this.headerCheckboxInput).toBeVisible();
    await this.headerCheckboxInput.click();
  }

  async toggleSelectRowByIndex(rowIndex: number): Promise<void> {
    const row = this.rowByIndex(rowIndex);
    const checkbox = row.locator('[data-test="black-list-table-row-checkbox-input"]');
    await expect(checkbox).toBeVisible();
    await checkbox.click();
  }

  // ====== ACTION BUTTONS / DELETE ======

  private async clickVisible(primary: Locator, fallback: Locator): Promise<void> {
    if (await primary.isVisible().catch(() => false)) {
      await primary.click();
      return;
    }
    await expect(fallback).toBeVisible();
    await fallback.click();
  }

  async clickCreate(): Promise<void> {
    await expect(this.createButton).toBeVisible();
    await this.createButton.click();
  }

  async clickExport(): Promise<void> {
    await expect(this.exportButton).toBeVisible();
    await this.exportButton.click();
  }

  async clickDeleteSelected(): Promise<void> {
    await this.clickVisible(this.deleteSelectedButton, this.mobileDeleteSelectedButton);
  }

  async clickDeleteAll(): Promise<void> {
    await this.clickVisible(this.deleteAllButton, this.mobileDeleteAllButton);
  }

  async confirmDeleteIfNeeded(): Promise<void> {
    if (await this.confirmDialogAcceptDeleteButton.isVisible().catch(() => false)) {
      await this.confirmDialogAcceptDeleteButton.click();
    }
  }

  // ====== ROW ACTION MENU / DELETE ======

  actionMenuRootById(id: string | number): Locator {
    return this.page.locator(`[data-test="black-list-table-action-menu-root-${id}"]`);
  }

  actionMenuListById(id: string | number): Locator {
    return this.page.locator(`[data-test="black-list-table-action-menu-list-${id}"]`);
  }

  async openRowActionMenuById(id: string | number): Promise<void> {
    const root = this.actionMenuRootById(id);
    await expect(root).toBeVisible();
    await root.click();
    await expect(this.actionMenuListById(id)).toBeVisible();
    this.lastOpenedActionMenuId = id;
  }

  async clickDeleteInRowActionMenu(): Promise<void> {
    if (this.lastOpenedActionMenuId !== undefined) {
      const list = this.actionMenuListById(this.lastOpenedActionMenuId);
      if (await list.isVisible().catch(() => false)) {
        const deleteBtn = list.locator('[data-test="black-list-table-action-menu-item-delete"]');
        await expect(deleteBtn).toBeVisible();
        await deleteBtn.click();
        this.lastOpenedActionMenuId = undefined;
        return;
      }
    }

    const fallbackDelete = this.page.locator(
      '[data-test="black-list-table-action-menu-item-delete"]'
    );
    await expect(fallbackDelete).toBeVisible();
    await fallbackDelete.click();
  }

  async deleteRowById(id: string | number): Promise<void> {
    await this.openRowActionMenuById(id);
    await this.clickDeleteInRowActionMenu();
    await this.confirmDeleteIfNeeded();
    await this.waitIdle();

    await expect.poll(async () => this.isRowWithIdPresent(id), { timeout: 10_000 }).toBeFalsy();
  }

  // ====== PAGINATION ======

  private async clickPaginatorButtonAndWait(button: Locator): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.idColumnIndex);
    await expect(button).toBeVisible();
    await button.click();
    await this.waitIdle();
    if (before.length > 0) {
      await this.waitForTableColumnValuesChange(this.tableRows, this.idColumnIndex, before).catch(
        () => undefined
      );
    }
  }

  async goToNextPage(): Promise<void> {
    await this.clickPaginatorButtonAndWait(this.paginatorNext);
  }

  async goToPrevPage(): Promise<void> {
    await this.clickPaginatorButtonAndWait(this.paginatorPrev);
  }

  async goToFirstPage(): Promise<void> {
    await this.clickPaginatorButtonAndWait(this.paginatorFirst);
  }

  async goToLastPage(): Promise<void> {
    await this.clickPaginatorButtonAndWait(this.paginatorLast);
  }

  async getActivePageNumber(): Promise<string> {
    await expect(this.paginatorActivePageButton).toBeVisible();
    return (await this.paginatorActivePageButton.innerText()).trim();
  }

  async expectActivePage(pageNumber: number | string): Promise<void> {
    await expect(this.paginatorActivePageButton.first()).toHaveText(String(pageNumber));
  }

  async goToPage(pageNumber: number): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.idColumnIndex);
    const button = this.paginatorPageButtons.filter({ hasText: String(pageNumber) }).first();
    await expect(button).toBeVisible();
    await button.click();
    await this.waitIdle();
    if (before.length > 0) {
      await this.waitForTableColumnValuesChange(this.tableRows, this.idColumnIndex, before).catch(
        () => undefined
      );
    }
  }

  async setRowsPerPage(value: string): Promise<void> {
    const label = this.rowsPerPageDropdown.locator('.p-select-label').first();
    await expect(label).toBeVisible();
    await label.click();
    await this.page.getByRole('option', { name: value }).click();
    await this.waitIdle();
    await expect(label).toHaveText(value);
  }

  // ====== SORTING ======

  private async clickSortAndWait(sortCell: Locator): Promise<void> {
    await expect(sortCell).toBeVisible();
    await Promise.all([this.waitForTableReload(this.apiUrl), sortCell.click()]);
  }

  async clickIdSort(): Promise<void> {
    await this.clickSortAndWait(this.idHeaderSortCell);
  }

  async clickPhoneSort(): Promise<void> {
    await this.clickSortAndWait(this.phoneHeaderSortCell);
  }

  async clickCommentSort(): Promise<void> {
    await this.clickSortAndWait(this.commentHeaderSortCell);
  }

  async clickCreatedAtSort(): Promise<void> {
    await this.clickSortAndWait(this.createdAtHeaderSortCell);
  }

  async expectSortedByIdAsc(): Promise<void> {
    await this.expectNumericColumnSorted(this.tableRows, this.idColumnIndex, 'asc');
  }

  async expectSortedByIdDesc(): Promise<void> {
    await this.expectNumericColumnSorted(this.tableRows, this.idColumnIndex, 'desc');
  }

  async expectSortedByPhoneAsc(): Promise<void> {
    await this.expectTextColumnSorted(this.tableRows, this.phoneColumnIndex, 'asc');
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    await this.expectTextColumnSorted(this.tableRows, this.phoneColumnIndex, 'desc');
  }

  async expectSortedByCommentAsc(): Promise<void> {
    await this.expectTextColumnSorted(this.tableRows, this.commentColumnIndex, 'asc');
  }

  async expectSortedByCommentDesc(): Promise<void> {
    await this.expectTextColumnSorted(this.tableRows, this.commentColumnIndex, 'desc');
  }

  private assertSortedNumericLocal(values: number[], direction: 'asc' | 'desc'): void {
    const sorted = [...values].sort((a, b) => a - b);
    if (direction === 'desc') sorted.reverse();
    expect(values).toEqual(sorted);
  }

  async expectSortedByCreatedAt(direction: 'asc' | 'desc'): Promise<void> {
    const raw = await this.getTableColumnValues(this.tableRows, this.createdAtColumnIndex);

    const parsed = raw.map((v) => Date.parse(v)).filter((n) => !Number.isNaN(n));

    // If most values parse as date -> validate numeric sort; else fallback to lexical.
    if (parsed.length >= Math.max(2, Math.floor(raw.length * 0.6))) {
      this.assertSortedNumericLocal(parsed, direction);
      return;
    }

    await this.expectTextColumnSorted(this.tableRows, this.createdAtColumnIndex, direction);
  }

  async expectSortedByCreatedAtAsc(): Promise<void> {
    await this.expectSortedByCreatedAt('asc');
  }

  async expectSortedByCreatedAtDesc(): Promise<void> {
    await this.expectSortedByCreatedAt('desc');
  }

  async enterNumber(number: string) {
    await this.page.locator('[data-test="input-number"] input').fill(number);
  }

  async enterComment(comment: string) {
    await this.page.locator('input[data-test="input-text"]').first().fill(comment);
  }

  async clickAdd() {
      await this.getByDataTest('black-list-phone-submit').click();
  }

  async verifyNumberInBlacklist(text: string): Promise<boolean> {
    await this.expectLoaded().catch(() => undefined);
    const locator = this.tableBody.getByText(text).first();

    const check = async (timeout: number) =>
      await expect(locator).toBeVisible({ timeout }).then(() => true).catch(() => false);

    if (await check(2000)) return true;

    await this.page.reload();
    await this.expectLoaded().catch(() => undefined);
    return await check(5000);
  }

  async addNumberToBlacklist(phone: string): Promise<void> {
      await this.clickCreate()
      await this.enterNumber(phone)
      await this.enterComment('test')
      await this.clickAdd()
  }

  async deletePhone(phone: string) {
    await test.step(`Delete phone - ${phone}`, async () => {
      const row = this.page.locator('tr', { hasText: phone });
      const deleteBtn = row.locator('[data-test="black-list-table-action-menu-item-delete"]');
      await expect(deleteBtn).toBeVisible();
      await expect(deleteBtn).toBeEnabled();
      await deleteBtn.click()
      const confirmBtn = this.page.locator('[aria-label="Delete"]');
      await confirmBtn.click()
    });
  }

  async clickOnPlusBtn(phone: string) {
    const row = this.page.locator('tr', { hasText: phone });
    const plusBtn = row.locator('button[aria-label="Actions"]');
    await plusBtn.click()
  }
}
