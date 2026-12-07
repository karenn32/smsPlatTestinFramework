import { expect, Locator, Page, test } from '@playwright/test';

import { BasePage } from '../../common/BasePage';

export class DatabasesViewPage extends BasePage {
  // ====== ROOTS ======
  readonly pageRoot: Locator;
  readonly filtersRoot: Locator;
  readonly pageTitle: Locator;

  // ====== FILTERS / TOOLBAR ======
  readonly panelWrapper: Locator;
  readonly addPhoneButton: Locator;
  readonly uploadNumbersButton: Locator;
  readonly settingsButton: Locator;
  readonly deleteSelectedButton: Locator;
  readonly exportButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly phoneFilterInput: Locator;

  // ====== MOBILE TOOLBAR ======
  readonly toolbarRoot: Locator;
  readonly mobileAddNumber: Locator;
  readonly mobileUploadNumbers: Locator;
  readonly mobileSettings: Locator;
  readonly mobileDeleteSelected: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableContainer: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  readonly headerCheckbox: Locator;
  readonly headerCheckboxInput: Locator;
  readonly headerCheckboxBox: Locator;

  readonly phoneHeader: Locator;
  readonly nameHeader: Locator;
  readonly surnameHeader: Locator;
  readonly dateBirthHeader: Locator;

  // ====== ACTION MENU ======
  readonly actionMenuWrapper: Locator;
  readonly actionMenuItemDelete: Locator;

  // ====== ADD PHONE DIALOG ======
  readonly addPhoneDialog: Locator;
  readonly addPhoneDialogPhoneInput: Locator;
  readonly addPhoneDialogCancelButton: Locator;
  readonly addPhoneDialogAddButton: Locator;
  readonly addPhoneDialogError: Locator;

  // ====== SORT ICONS ======
  readonly nameSortIcon: Locator;
  readonly surnameSortIcon: Locator;
  readonly dateBirthSortIcon: Locator;

  // ====== PAGINATION ======
  readonly paginatorRoot: Locator;
  readonly paginatorContent: Locator;
  readonly paginatorPages: Locator;
  readonly paginatorPageButton: Locator;
  readonly paginatorFirst: Locator;
  readonly paginatorPrev: Locator;
  readonly paginatorNext: Locator;
  readonly paginatorLast: Locator;
  readonly paginatorReport: Locator;
  readonly rowsPerPageDropdown: Locator;

  private readonly tableSortColumns = { name: 3, surname: 4, dateBirth: 6 } as const;

  constructor(page: Page) {
    super(page);

    this.pageRoot = this.getByDataTest('base-details-container');
    this.filtersRoot = this.pageRoot.locator('[data-test="base-details-filters"]');
    this.pageTitle = this.getByDataTest('page-title');
    this.panelWrapper = this.filtersRoot.locator('[data-test="panel-wrapper"]');
    this.addPhoneButton = this.filtersRoot.locator('[data-test="add-phone-to-base-open-button"]');
    this.uploadNumbersButton = this.filtersRoot.locator(
      '[data-test="phone-list-upload-numbers-button"]'
    );
    this.settingsButton = this.filtersRoot.locator('[data-test="base-details-settings"]');
    this.deleteSelectedButton = this.filtersRoot.locator(
      '[data-test="action-button-deleteSelected"]'
    );
    this.exportButton = this.filtersRoot.locator('[data-test="phone-list-filters-export-button"]');
    this.searchButton = this.filtersRoot.locator('[data-test="primitive-filters-search-btn"]');
    this.resetButton = this.filtersRoot.locator('[data-test="primitive-filters-reset-btn"]');
    this.phoneFilterInput = this.filtersRoot.locator(
      '[data-test="phone-list-filters-phone-input"]'
    );

    this.toolbarRoot = this.getByDataTest('base-details-toolbar');
    this.mobileAddNumber = this.toolbarRoot.locator('[data-test="base-details-add-number"]');
    this.mobileUploadNumbers = this.toolbarRoot.locator(
      '[data-test="base-details-upload-numbers"]'
    );
    this.mobileSettings = this.toolbarRoot.locator('[data-test="base-details-settings"]');
    this.mobileDeleteSelected = this.toolbarRoot.locator(
      '[data-test="base-details-delete-selected"]'
    );

    this.tableRoot = this.getByDataTest('base-details-table-root');
    this.tableContainer = this.tableRoot.locator('.p-datatable-table-container');
    this.tableBody = this.getByDataTest('base-details-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.headerCheckbox = this.getByDataTest('base-details-table-header-checkbox');
    this.headerCheckboxInput = this.getByDataTest('base-details-table-header-checkbox-input');
    this.headerCheckboxBox = this.getByDataTest('base-details-table-header-checkbox-box');

    this.phoneHeader = this.getByDataTest('base-phones-table-phone-header-cell');
    this.nameHeader = this.getByDataTest('base-phones-table-name-header-sort-cell');
    this.surnameHeader = this.getByDataTest('base-phones-table-surname-header-sort-cell');
    this.dateBirthHeader = this.getByDataTest('base-phones-table-date-birth-header-sort-cell');

    this.actionMenuWrapper = this.getByDataTest('base-details-table-action-menu-wrapper');
    this.actionMenuItemDelete = this.getByDataTest('base-details-table-action-menu-item-delete');

    this.addPhoneDialog = this.getByDataTest('add-phone-to-base-dialog');
    this.addPhoneDialogPhoneInput = this.addPhoneDialog.locator(
      '[data-test="add-phone-to-base-phone-input"] [data-test="input-text"]'
    );
    this.addPhoneDialogCancelButton = this.addPhoneDialog.locator(
      '[data-test="add-phone-to-base-cancel"]'
    );
    this.addPhoneDialogAddButton = this.addPhoneDialog.locator(
      '[data-test="add-phone-to-base-submit"]'
    );
    this.addPhoneDialogError = this.addPhoneDialog.locator(
      '[data-test="input-layout-error-message-0"]'
    );

    this.nameSortIcon = this.getByDataTest('base-phones-table-name-sort-icon');
    this.surnameSortIcon = this.getByDataTest('base-phones-table-surname-sort-icon');
    this.dateBirthSortIcon = this.getByDataTest('base-phones-table-date-birth-sort-icon');

    this.paginatorRoot = this.getByDataTest('base-details-table-paginator-root');
    this.paginatorContent = this.getByDataTest('base-details-table-paginator-content');
    this.paginatorPages = this.getByDataTest('base-details-table-pages');
    this.paginatorPageButton = this.getByDataTest('base-details-table-page-button');
    this.paginatorFirst = this.getByDataTest('base-details-table-first-page');
    this.paginatorPrev = this.getByDataTest('base-details-table-prev-page');
    this.paginatorNext = this.getByDataTest('base-details-table-next-page');
    this.paginatorLast = this.getByDataTest('base-details-table-last-page');
    this.paginatorReport = this.getByDataTest('base-details-table-page-report');
    this.rowsPerPageDropdown = this.getByDataTest('base-details-table-rows-per-page-dropdown');
  }

  async expectLoaded() {
    await test.step('Verify database view page is loaded', async () => {
      await expect(this.pageRoot).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
    });
  }

  async reloadAndExpectLoaded() {
    await test.step('Reload database view page', async () => {
      await this.page.reload();
      await this.expectLoaded();
    });
  }

  async openAddPhoneDialog() {
    await test.step('Open add phone dialog', async () => {
      await this.addPhoneButton.click();
      await expect(this.addPhoneDialog).toBeVisible();
    });
  }

  async fillPhoneInAddDialog(phone: string) {
    await test.step(`Fill phone in add dialog: ${phone}`, async () => {
      await expect(this.addPhoneDialogPhoneInput).toBeVisible();
      await this.addPhoneDialogPhoneInput.fill(phone);
    });
  }

  async clickAddInAddDialog() {
    await test.step('Click add phone in dialog', async () => {
      await expect(this.addPhoneDialogAddButton).toBeVisible();
      await this.addPhoneDialogAddButton.click();
      await expect(this.addPhoneDialog).toBeHidden();
    });
  }

  async clickAddPhoneInDialog() {
    await test.step('Click add phone in dialog', async () => {
      await this.addPhoneDialogAddButton.click();
    });
  }

  async expectAddDialogErrorVisible() {
    await test.step('Verify add phone dialog error is visible', async () => {
      await expect(this.addPhoneDialogError).toBeVisible();
    });
  }

  async clickCancelInAddDialog() {
    await test.step('Cancel add phone dialog', async () => {
      await expect(this.addPhoneDialogCancelButton).toBeVisible();
      await this.addPhoneDialogCancelButton.click();
      await expect(this.addPhoneDialog).toBeHidden();
    });
  }

  async addPhoneToBase(phone: string) {
    await test.step(`Add phone to database: ${phone}`, async () => {
      await this.openAddPhoneDialog();
      await this.fillPhoneInAddDialog(phone);
      await this.clickAddInAddDialog();
    });
  }

  async expectRowWithTextVisible(text: string) {
    await test.step(`Verify database phone row with text "${text}" is visible`, async () => {
      const row = this.tableRows.locator('td').filter({ hasText: text }).first();
      await expect(row).toBeVisible();
    });
  }

  async expectNoRowsWithText(text: string) {
    await test.step(`Verify no database phone rows contain "${text}"`, async () => {
      await expect(this.tableRows.locator('td').filter({ hasText: text })).toHaveCount(0);
    });
  }

  async expectFirstRowVisible() {
    await test.step('Verify first database phone row is visible', async () => {
      await expect(this.tableRows.first()).toBeVisible();
    });
  }

  async expectPageTitle(name: string) {
    await test.step(`Verify database view title for "${name}"`, async () => {
      await expect(this.pageTitle).toHaveText(`View database ${name}`);
    });
  }

  async expectPhoneValidationError(text: string) {
    await test.step(`Verify phone validation error: ${text}`, async () => {
      await this.expectAddDialogErrorVisible();
      await expect(this.addPhoneDialogError).toHaveText(text);
    });
  }

  rowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  rowCheckboxByIndex(index: number): Locator {
    return this.rowByIndex(index).locator('[data-test="base-details-table-row-checkbox-input"]');
  }

  actionMenuRootById(id: string | number): Locator {
    return this.page.locator(`[data-test="base-details-table-action-menu-root-${id}"]`);
  }

  actionMenuListById(id: string | number): Locator {
    return this.page.locator(`[data-test="base-details-table-action-menu-list-${id}"]`);
  }

  async openRowActionMenuById(id: string | number) {
    await test.step(`Open database phone ${id} action menu`, async () => {
      const root = this.actionMenuRootById(id);
      await expect(root).toBeVisible();
      await root.click();
      await expect(this.actionMenuListById(id)).toBeVisible();
    });
  }

  async setPhoneFilter(phone: string) {
    await test.step(`Fill database view phone filter: ${phone}`, async () => {
      await this.phoneFilterInput.fill(phone);
    });
  }

  async searchByPhone(phone: string) {
    await test.step(`Search database view by phone: ${phone}`, async () => {
      await this.setPhoneFilter(phone);
      await this.clickSearch();
    });
  }

  async sortByName() {
    await test.step('Sort database phones by name', async () => {
      await this.nameHeader.click();
      await this.waitIdle();
    });
  }

  async sortBySurname() {
    await test.step('Sort database phones by surname', async () => {
      await this.surnameHeader.click();
      await this.waitIdle();
    });
  }

  async sortByDateBirth() {
    await test.step('Sort database phones by birth date', async () => {
      await this.dateBirthHeader.click();
      await this.waitIdle();
    });
  }

  async expectSortedByNameAsc() {
    await this.expectTextColumnEventuallySorted(this.tableSortColumns.name, 'asc', 'name');
  }

  async expectSortedByNameDesc() {
    await this.expectTextColumnEventuallySorted(this.tableSortColumns.name, 'desc', 'name');
  }

  async expectSortedBySurnameAsc() {
    await this.expectTextColumnEventuallySorted(this.tableSortColumns.surname, 'asc', 'surname');
  }

  async expectSortedBySurnameDesc() {
    await this.expectTextColumnEventuallySorted(this.tableSortColumns.surname, 'desc', 'surname');
  }

  async expectSortedByDateBirthAsc() {
    await this.expectTextColumnEventuallySorted(this.tableSortColumns.dateBirth, 'asc', 'birth date');
  }

  async expectSortedByDateBirthDesc() {
    await this.expectTextColumnEventuallySorted(this.tableSortColumns.dateBirth, 'desc', 'birth date');
  }

  async selectRowByIndex(index: number) {
    await test.step(`Select database phone row ${index}`, async () => {
      await this.rowCheckboxByIndex(index).check({ force: true });
    });
  }

  async clickDeleteSelected() {
    await test.step('Click delete selected database phones', async () => {
      await this.deleteSelectedButton.click();
    });
  }

  async confirmDeleteInDialog() {
    await test.step('Confirm database phone delete dialog', async () => {
      await this.page.locator('button.p-confirmdialog-accept-button', { hasText: 'Delete' }).click();
    });
  }

  async clickSearch() {
    await test.step('Click database view search', async () => {
      await this.searchButton.click();
      await this.waitIdle();
    });
  }

  private async expectTextColumnEventuallySorted(
    columnIndex: number,
    direction: 'asc' | 'desc',
    label: string
  ) {
    await test.step(`Verify database phones sorted by ${label} ${direction}`, async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, columnIndex);
          const normalized = values.map((value: string) => value.toLowerCase());
          const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
          if (direction === 'desc') sorted.reverse();
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        }, { timeout: 10_000 })
        .toBeTruthy();
    });
  }
}
