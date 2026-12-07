import { expect, Locator, Page, test } from '@playwright/test';

import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

type DatabaseRequestQuery = {
  page: string | null;
  rows: string | null;
  phoneMatchMode: string | null;
  phoneValue: string | null;
  primitivePhoneValue: string | null;
  primitiveCustom: string | null;
};

export class DatabasesPage extends BasePage {
  // ====== ROOTS ======
  readonly pageRoot: Locator;
  readonly filtersRoot: Locator;
  readonly primitiveFiltersRoot: Locator;

  // ====== ACTION BUTTONS ======
  readonly clearSelectedButton: Locator;
  readonly deleteAllButton: Locator;
  readonly clearAllButton: Locator;
  readonly createButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly filtersToggleButton: Locator;
  readonly filtersToggleIcon: Locator;

  // ====== FILTER FIELDS ======
  readonly phoneInput: Locator;

  // ====== MOBILE TOOLBAR ======
  readonly mobileToolbar: Locator;
  readonly mobileButtonsRoot: Locator;
  readonly mobileClearSelectedButton: Locator;
  readonly mobileClearAllButton: Locator;
  readonly mobileDeleteAllButton: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableContainer: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly emptyState: Locator;

  readonly headerCheckbox: Locator;
  readonly headerCheckboxInput: Locator;
  readonly headerCheckboxBox: Locator;

  readonly idHeader: Locator;
  readonly nameHeader: Locator;
  readonly birthdayHeader: Locator;
  readonly actionsHeader: Locator;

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

  // ====== ACTION MENU ======
  readonly actionMenuWrapper: Locator;
  readonly actionMenuItemView: Locator;
  readonly actionMenuItemEdit: Locator;
  readonly actionMenuItemExportCsv: Locator;
  readonly actionMenuItemExportXlsx: Locator;
  readonly actionMenuItemDelete: Locator;

  // ====== CONFIRM DIALOG ======
  readonly confirmClearAcceptButton: Locator;
  readonly confirmDeleteAcceptButton: Locator;
  readonly confirmTitle: Locator;

  // ====== NETWORK ======
  readonly getAllUrlPart = '/cabinet/v1/base/all';
  readonly clearSelectedUrlPart = '/cabinet/v1/base/clear-selected';
  readonly clearAllUrlPart = '/cabinet/v1/base/clear-all';
  private readonly baseDeleteAllUrlPart = '/cabinet/v1/base/all';

  private lastOpenedActionMenuId?: string | number;

  constructor(page: Page) {
    super(page);

    this.pageRoot = this.getByDataTest('databases-page');
    this.filtersRoot = this.getByDataTest('databases-filters');
    this.primitiveFiltersRoot = this.getByDataTest('groups-primitive-filters');

    this.clearSelectedButton = this.getByDataTest('databases-clear-selected');
    this.deleteAllButton = this.getByDataTest('action-button-deleteAll');
    this.clearAllButton = this.getByDataTest('databases-mobile-clear-all');
    this.createButton = this.filtersRoot.locator('[data-test="primitive-filters-create-btn"]');
    this.searchButton = this.filtersRoot.locator('[data-test="primitive-filters-search-btn"]');
    this.resetButton = this.filtersRoot.locator('[data-test="primitive-filters-reset-btn"]');
    this.filtersToggleButton = this.filtersRoot.locator('.p-panel-toggle-button');
    this.filtersToggleIcon = this.filtersRoot.locator(
      '[data-test="primitive-filters-toggle-icon"]'
    );

    this.phoneInput = this.filtersRoot.locator('[data-test="groups-filters-phone-input"]');

    this.mobileToolbar = this.getByDataTest('databases-toolbar');
    this.mobileButtonsRoot = this.mobileToolbar.locator('[data-test="databases-buttons"]');
    this.mobileClearSelectedButton = this.getByDataTest('databases-clear-selected');
    this.mobileClearAllButton = this.getByDataTest('databases-mobile-clear-all');
    this.mobileDeleteAllButton = this.getByDataTest('databases-mobile-delete-all');

    this.tableRoot = this.getByDataTest('databases-table-root');
    this.tableContainer = this.tableRoot.locator('.p-datatable-table-container');
    this.tableBody = this.getByDataTest('databases-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.emptyState = this.getByDataTest('databases-table-empty');

    this.headerCheckbox = this.getByDataTest('databases-table-header-checkbox');
    this.headerCheckboxInput = this.getByDataTest('databases-table-header-checkbox-input');
    this.headerCheckboxBox = this.getByDataTest('databases-table-header-checkbox-box');

    this.idHeader = this.getByDataTest('databases-id-column');
    this.nameHeader = this.getByDataTest('databases-name-column');
    this.birthdayHeader = this.getByDataTest('databases-birthday-column');
    this.actionsHeader = this.getByDataTest('databases-table-actions-header-cell');

    this.paginatorRoot = this.getByDataTest('databases-table-paginator-root');
    this.paginatorContent = this.getByDataTest('databases-table-paginator-content');
    this.paginatorPages = this.getByDataTest('databases-table-pages');
    this.paginatorPageButton = this.getByDataTest('databases-table-page-button');
    this.paginatorFirst = this.getByDataTest('databases-table-first-page').first();
    this.paginatorPrev = this.getByDataTest('databases-table-prev-page').first();
    this.paginatorNext = this.getByDataTest('databases-table-next-page').first();
    this.paginatorLast = this.getByDataTest('databases-table-last-page').first();
    this.paginatorReport = this.getByDataTest('databases-table-page-report');
    this.rowsPerPageDropdown = this.getByDataTest('databases-table-rows-per-page-dropdown');

    this.actionMenuWrapper = this.getByDataTest('databases-table-action-menu-wrapper');
    this.actionMenuItemView = this.getByDataTest('databases-table-action-menu-item-view');
    this.actionMenuItemEdit = this.getByDataTest('databases-table-action-menu-item-edit');
    this.actionMenuItemExportCsv = this.getByDataTest(
      'databases-table-action-menu-item-export-csv'
    );
    this.actionMenuItemExportXlsx = this.getByDataTest(
      'databases-table-action-menu-item-export-xlsx'
    );
    this.actionMenuItemDelete = this.getByDataTest('databases-table-action-menu-item-delete');

    this.confirmClearAcceptButton = page.locator('button.p-confirmdialog-accept-button', {
      hasText: 'Clear',
    });
    this.confirmDeleteAcceptButton = page.locator('button.p-confirmdialog-accept-button', {
      hasText: 'Delete',
    });
    this.confirmTitle = page.locator('.p-confirmdialog-message');
  }

  private async waitForTableReloadAfterFilters(): Promise<void> {
    await this.waitForTableReload(this.getAllUrlPart);
  }

  private async waitForDeleteAllResponse(): Promise<void> {
    await this.waitForTableReload(this.baseDeleteAllUrlPart);
  }

  private async clickRowActionMenuItem(itemLocator: Locator, label: string): Promise<void> {
    await test.step(`Click ${label} in database action menu`, async () => {
      if (this.lastOpenedActionMenuId !== undefined) {
        const list = this.actionMenuListById(this.lastOpenedActionMenuId);
        if (await list.isVisible()) {
          const item = list.locator(itemLocator);
          await expect(item).toBeVisible();
          await item.click();
          this.lastOpenedActionMenuId = undefined;
          return;
        }
      }

      await expect(itemLocator).toBeVisible();
      await itemLocator.click();
    });
  }

  async waitGetAllRequest(action: () => Promise<void>): Promise<DatabaseRequestQuery> {
    return test.step('Wait for databases table request', async () => {
      const reqPromise = this.page.waitForRequest(
        (r) => r.url().includes(this.getAllUrlPart) && r.method() === 'GET'
      );
      await action();
      const req = await reqPromise;
      const url = new URL(req.url());

      return {
        page: url.searchParams.get('pagination[page]'),
        rows: url.searchParams.get('pagination[rows]'),
        phoneMatchMode: url.searchParams.get('filters[phone][matchMode]'),
        phoneValue: url.searchParams.get('filters[phone][value]'),
        primitivePhoneValue: url.searchParams.get('filters[primitiveFilters][phone][value]'),
        primitiveCustom: url.searchParams.get('filters[primitiveFilters][phone][custom]'),
      };
    });
  }

  async waitForAllBasesReload(): Promise<void> {
    await test.step('Wait for databases table reload', async () => {
      await this.waitForTableReload(this.getAllUrlPart);
    });
  }

  // ====== NAVIGATION ======

  async open(): Promise<void> {
    await test.step('Open SMS databases page', async () => {
      await this.page.goto(`${webBaseUrl}/sms/groups`);
    });
  }

  async expectLoaded(): Promise<void> {
    await test.step('Verify SMS databases page is loaded', async () => {
      await expect(this.pageRoot).toBeVisible();
      await expect(this.filtersRoot).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
    });
  }

  async reloadAndExpectLoaded(): Promise<void> {
    await test.step('Reload SMS databases page', async () => {
      await this.page.reload();
      await this.expectLoaded();
    });
  }

  // ====== STATE CHECKS ======

  async expectEmptyState(text = 'No records here yet'): Promise<void> {
    await test.step(`Verify databases empty state: ${text}`, async () => {
      await expect(this.emptyState).toBeVisible();
      await expect(this.emptyState).toHaveText(text);
    });
  }

  async expectRowWithTextVisible(text: string): Promise<void> {
    await test.step(`Verify database row with text "${text}" is visible`, async () => {
      const row = this.tableRows.locator('td').filter({ hasText: text }).first();
      await expect(row).toBeVisible();
    });
  }

  async expectPhoneInputValue(value: string): Promise<void> {
    await test.step(`Verify phone filter value is "${value}"`, async () => {
      await expect(this.phoneInput).toHaveValue(value);
    });
  }

  async expectFirstRowVisible(): Promise<void> {
    await test.step('Verify first database row is visible', async () => {
      await expect(this.tableRows.first()).toBeVisible();
    });
  }

  async expectPaginatorHasMultiplePages(): Promise<void> {
    await test.step('Verify databases paginator has multiple pages', async () => {
      await expect
        .poll(() => this.paginatorPageButton.count(), { timeout: 10_000 })
        .toBeGreaterThan(1);
    });
  }

  async expectConfirmTitleContains(text: string): Promise<void> {
    await test.step(`Verify confirm dialog contains "${text}"`, async () => {
      await expect(this.confirmTitle).toContainText(text);
    });
  }

  async expectOnGroupsPage(): Promise<void> {
    await test.step('Verify current page is databases list', async () => {
      await expect(this.page).toHaveURL(/\/sms\/groups/);
    });
  }

  async expectOnGroupViewPage(id: number): Promise<void> {
    await test.step(`Verify current page is database ${id} view`, async () => {
      await expect(this.page).toHaveURL(new RegExp(`/sms/groups/view/${id}`));
    });
  }

  async expectOnGroupEditPage(id: number): Promise<void> {
    await test.step(`Verify current page is database ${id} edit`, async () => {
      await expect(this.page).toHaveURL(new RegExp(`/sms/groups/edit/${id}`));
    });
  }

  async expectResetPayloadCleared(payload: {
    phoneValue: string | null;
    primitivePhoneValue: string | null;
    primitiveCustom: string | null;
  }): Promise<void> {
    await test.step('Verify reset request payload is cleared', async () => {
      expect(payload.phoneValue).toBeNull();
      expect(payload.primitivePhoneValue).toBeNull();
      expect(payload.primitiveCustom).toBe('true');
    });
  }

  async expectIdsContain(ids: number[] | undefined, id: number): Promise<void> {
    await test.step(`Verify request payload contains database ID ${id}`, async () => {
      expect(ids ?? []).toContain(id);
    });
  }

  async expectCsvContentValid(content: string): Promise<void> {
    await test.step('Verify CSV download content is valid', async () => {
      expect(content.trim().length).toBeGreaterThan(0);
      expect(content).toContain(',');
    });
  }

  async expectXlsxBufferValid(buf: Buffer): Promise<void> {
    await test.step('Verify XLSX download content is valid', async () => {
      expect(buf.length).toBeGreaterThan(0);
      expect(buf[0]).toBe(0x50);
      expect(buf[1]).toBe(0x4b);
      expect(buf[2]).toBe(0x03);
      expect(buf[3]).toBe(0x04);
    });
  }

  async expectDatabaseRemovedByName(
    models: unknown[] | undefined,
    dbName: string
  ): Promise<void> {
    await test.step(`Verify database "${dbName}" is removed`, async () => {
      const exists = (models ?? []).some((m) => {
        const model = m as { name_base?: string; name?: string };
        const name = String(model.name_base ?? model.name ?? '');
        return name.includes(dbName);
      });
      expect(exists).toBeFalsy();
    });
  }

  // ====== DATA ACCESS ======

  async getFirstRowId(): Promise<number> {
    return test.step('Get first database row ID', async () => {
      await this.expectFirstRowVisible();
      const idText = (await this.tableRows.first().locator('td').nth(1).innerText()).trim();
      const id = Number(idText);
      expect(Number.isFinite(id)).toBeTruthy();
      return id;
    });
  }

  async getRowCount(): Promise<number> {
    return test.step('Get databases row count', async () => this.tableRows.count());
  }

  rowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  cellByIndex(rowIndex: number, cellIndex: number): Locator {
    return this.rowByIndex(rowIndex).locator('td').nth(cellIndex);
  }

  rowCheckbox(rowIndex: number): Locator {
    return this.rowByIndex(rowIndex)
      .locator('[data-test="databases-table-row-checkbox-input"]')
      .first();
  }

  actionMenuRootById(id: string | number): Locator {
    return this.page.locator(`[data-test="databases-table-action-menu-root-${id}"]`);
  }

  actionMenuListById(id: string | number): Locator {
    return this.page.locator(`[data-test="databases-table-action-menu-list-${id}"]`);
  }

  // ====== FILTERS ======

  async setPhone(value: string): Promise<void> {
    await test.step(`Fill phone filter: ${value}`, async () => {
      await this.phoneInput.fill(value);
    });
  }

  async clearPhone(): Promise<void> {
    await test.step('Clear phone filter', async () => {
      await this.phoneInput.fill('');
    });
  }

  async searchByPhone(value: string): Promise<void> {
    await test.step(`Search databases by phone: ${value}`, async () => {
      await this.setPhone(value);
      await this.clickSearchAndWaitReload();
    });
  }

  async clickSearchAndWaitReload(): Promise<void> {
    await test.step('Click database search and wait for table reload', async () => {
      await Promise.all([this.waitForTableReloadAfterFilters(), this.searchButton.click()]);
    });
  }

  async clickResetAndWaitReload(): Promise<void> {
    await test.step('Click database reset and wait for table reload', async () => {
      await Promise.all([this.waitForTableReloadAfterFilters(), this.resetButton.click()]);
    });
  }

  async expandFiltersPanel(): Promise<void> {
    await test.step('Expand databases filters panel', async () => {
      const expanded = await this.filtersToggleButton.getAttribute('aria-expanded');
      if (expanded !== 'true') {
        await this.filtersToggleButton.click();
        await expect(this.primitiveFiltersRoot).toBeVisible();
      }
    });
  }

  async collapseFiltersPanel(): Promise<void> {
    await test.step('Collapse databases filters panel', async () => {
      const expanded = await this.filtersToggleButton.getAttribute('aria-expanded');
      if (expanded === 'true') {
        await this.filtersToggleButton.click();
        await expect(this.primitiveFiltersRoot).toBeHidden();
      }
    });
  }

  // ====== TABLE ACTIONS ======

  async selectRow(rowIndex: number): Promise<void> {
    await test.step(`Select database row ${rowIndex}`, async () => {
      const cb = this.rowCheckbox(rowIndex);
      await expect(cb).toBeVisible();
      await cb.check({ force: true });
    });
  }

  async selectRowByIndex(index: number): Promise<void> {
    await this.selectRow(index);
  }

  async selectAllRows(): Promise<void> {
    await test.step('Select all database rows', async () => {
      await expect(this.headerCheckboxInput).toBeVisible();
      await this.headerCheckboxInput.check({ force: true });
    });
  }

  async clickClearSelected(): Promise<void> {
    await test.step('Click clear selected databases', async () => {
      await this.clearSelectedButton.click();
    });
  }

  async clickClearAll(): Promise<void> {
    await test.step('Click clear all databases', async () => {
      await expect(this.clearAllButton).toBeVisible();
      await expect(this.clearAllButton).toBeEnabled();
      await this.clearAllButton.click();
    });
  }

  async confirmDelete(): Promise<void> {
    await test.step('Confirm database delete dialog', async () => {
      await expect(this.confirmDeleteAcceptButton).toBeVisible();
      await this.confirmDeleteAcceptButton.click();
    });
  }

  async confirmClear(): Promise<void> {
    await test.step('Confirm database clear dialog', async () => {
      await expect(this.confirmClearAcceptButton).toBeVisible();
      await this.confirmClearAcceptButton.click();
    });
  }

  async confirmClearAll(): Promise<void> {
    await this.confirmClear();
  }

  async clickDeleteAllAndConfirmAndWait(): Promise<void> {
    await test.step('Delete all databases and confirm', async () => {
      await this.deleteAllButton.click();
      await this.confirmDelete();
    });
  }

  async clickMobileDeleteAllAndConfirmAndWait(): Promise<void> {
    await test.step('Delete all databases from mobile toolbar and confirm', async () => {
      await Promise.all([
        this.waitForDeleteAllResponse(),
        (async () => {
          await this.mobileDeleteAllButton.click();
          await this.confirmDelete();
        })(),
      ]);
    });
  }

  async openRowActionMenuById(id: string | number): Promise<void> {
    await test.step(`Open database ${id} action menu`, async () => {
      const root = this.actionMenuRootById(id);
      await expect(root).toBeVisible();
      await root.click();
      await expect(this.actionMenuListById(id)).toBeVisible();
      this.lastOpenedActionMenuId = id;
    });
  }

  async clickViewInRowActionMenu(): Promise<void> {
    await this.clickRowActionMenuItem(this.actionMenuItemView, 'View');
  }

  async clickEditInRowActionMenu(): Promise<void> {
    await this.clickRowActionMenuItem(this.actionMenuItemEdit, 'Edit');
  }

  async clickDeleteInRowActionMenu(): Promise<void> {
    await this.clickRowActionMenuItem(this.actionMenuItemDelete, 'Delete');
  }

  async clickExportCsvInRowActionMenu(): Promise<void> {
    await this.clickRowActionMenuItem(this.actionMenuItemExportCsv, 'Export CSV');
  }

  async clickExportXlsxInRowActionMenu(): Promise<void> {
    await this.clickRowActionMenuItem(this.actionMenuItemExportXlsx, 'Export XLSX');
  }

  async clickCreate(): Promise<void> {
    await test.step('Click create database', async () => {
      await this.createButton.click();
    });
  }

  async clickPaginatorNext(): Promise<void> {
    await test.step('Click databases paginator next', async () => {
      await this.paginatorNext.click();
    });
  }

  // ====== LEGACY HELPERS USED BY SMOKE FLOWS ======

  async fillDBname(name: string): Promise<void> {
    await test.step(`Fill database name: ${name}`, async () => {
      await this.page.locator('input[data-test="input-text"]').first().fill(name);
      await this.page.waitForTimeout(1000)
    });
  }

  async clickSave(): Promise<void> {
    await test.step('Click database save', async () => {
      await this.page.locator('button[data-test="group-form-save-button"]').click();
    });
  }

  async clickOnPlusButtonForFirstDB(){
    await test.step('Click actions button for first database', async () => {
      const btn = this.page.locator('button[aria-label="Actions"]').first();
      await expect(this.tableRows.first()).toBeVisible({ timeout: 10_000 });
      await expect(btn).toBeVisible({ timeout: 10_000 });
      await expect(btn).toBeEnabled({ timeout: 5_000 });
      await btn.click();
    });
  }

  async clickOnViewBtn(): Promise<void> {
    await test.step('Click first database view action', async () => {
      const btn = this.page
        .locator('button[data-test="databases-table-action-menu-item-view"]')
        .first();
      await expect(btn).toBeVisible({ timeout: 10_000 });
      await expect(btn).toBeEnabled({ timeout: 5_000 });
      await btn.click();
    });
  }

  async clickAddNumberBtn(): Promise<void> {
    await test.step('Click add number to database', async () => {
      await this.page.locator('button[data-test="add-phone-to-base-open-button"]').first().click();
    });
  }

  async enterNumber(number: string){
    await test.step(`Enter database phone number: ${number}`, async () => {
      await this.page.locator('input[data-test="input-text"]').first().fill(number);
    });
  }

  async clickAdd(): Promise<void> {
    await test.step('Click add phone to database', async () => {
      await this.getByDataTest('add-phone-to-base-submit').click();
    });
  }

  async openCustomerDataAccordion(name: string): Promise<void> {
    await test.step(`Open customer data accordion: ${name}`, async () => {
      await this.getByDataTest(`add-phone-to-base-${name}-header`).click();
    });
  }

  async fillCustomerDataField(fieldName: string, value: string): Promise<void> {
    await test.step(`Fill customer data field ${fieldName}`, async () => {
      const field = this.page.locator(`[data-test="add-phone-to-base-${fieldName}"]`).locator('input');
      await expect(field).toBeVisible({ timeout: 10_000 });
      await field.fill(value);
    });
  }

  async selectGender(value: string): Promise<void> {
    await test.step(`Select gender: ${value}`, async () => {
      const dropdown = this.page.locator('[data-test="add-phone-to-base-gender-select"]');
      await dropdown.click();
      await this.page.locator(`[aria-label="${value}"]`).click();
    });
  }
}
