import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class SubAccountsPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;
  readonly helpPopoverButton: Locator;

  // ====== FILTERS PANEL ======
  readonly filtersPanel: Locator;
  readonly createButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // ====== FILTER INPUTS ======
  readonly filterLogin: Locator;
  readonly filterName: Locator;
  readonly filterPhone: Locator;
  readonly filterEmail: Locator;
  readonly filterCompany: Locator;
  readonly filterRegistered: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // ====== TABLE SORT HEADERS ======
  readonly loginSortHeader: Locator;

  // ====== PAGINATION ======
  readonly pageReport: Locator;

  // ====== DELETE CONFIRMATION MODAL ======
  readonly deleteConfirmDialog: Locator;
  readonly confirmDeleteButton: Locator;
  readonly cancelDeleteButton: Locator;

  // ====== FOOTER ======
  readonly footer: Locator;
  readonly version: Locator;

  // ====== COLUMN INDEXES (0-based, used with td.nth()) ======
  private readonly tableColumns = {
    login: 0,
    name: 1,
    company: 2,
    email: 3,
    phone: 4,
    registered: 5,
  } as const;

  private readonly tableSortColumns = { login: 0 } as const;

  constructor(page: Page) {
    super(page);

    this.layoutMain = this.getByDataTest('layout-main');
    this.generalData = this.getByDataTest('general-data');
    this.contentRoot = this.getByDataTest('content');

    this.breadcrumbs = this.getByDataTest('breadcrumbs');
    this.titleSection = this.getByDataTest('title-section');
    this.pageTitle = this.getByDataTest('page-title');
    this.helpPopoverButton = this.getByDataTest('page-help-popover-button');

    this.filtersPanel = this.getByDataTest('sub-account-primitive-filters');
    this.createButton = this.getByDataTest('primitive-filters-create-btn');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');

    this.filterLogin = this.getByDataTest('filter-login');
    this.filterName = this.getByDataTest('filter-name');
    this.filterPhone = this.getByDataTest('filter-phone');
    this.filterEmail = this.getByDataTest('filter-e_mail');
    this.filterCompany = this.getByDataTest('filter-company_name');
    this.filterRegistered = this.getByDataTest('filter-date_registration');

    this.tableRoot = this.getByDataTest('sub-account-history-table-root');
    this.tableBody = this.getByDataTest('sub-account-history-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.loginSortHeader = this.getByDataTest('sub-account-history-table-login-header-cell');

    this.pageReport = this.getByDataTest('sub-account-history-table-page-report').first();

    this.deleteConfirmDialog = this.page.locator('.p-confirmdialog');
    this.confirmDeleteButton = this.deleteConfirmDialog.locator('.p-confirmdialog-accept-button');
    this.cancelDeleteButton = this.deleteConfirmDialog.locator('.p-confirmdialog-reject-button');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/setting/sub-account`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/sub-account\b(?!\/create|\/update)/, {
      timeout: 30_000,
    });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
    await expect(this.createButton).toBeVisible();
  }

  // ====== SORTING ======

  private async waitForSubAccountTableReload(timeout = 10_000): Promise<void> {
    const respPromise = this.page
      .waitForResponse(
        (r) =>
          r.url().includes('/sub-account') &&
          r.request().method() !== 'OPTIONS' &&
          ['GET', 'POST'].includes(r.request().method()),
        { timeout }
      )
      .catch(() => null);

    const resp = await respPromise;
    if (!resp) return;
    if (!resp.ok()) {
      throw new Error(
        `Sub-account table reload failed: ${resp.status()} ${resp.statusText()} | ${resp.url()}`
      );
    }
    await this.page.waitForTimeout(50);
  }

  async sortByLogin() {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.login);
    await Promise.all([
      this.waitForSubAccountTableReload(10_000).catch(() => undefined),
      this.loginSortHeader.click(),
    ]);
    if (before.length > 1) {
      await this.waitForTableColumnValuesChange(
        this.tableRows,
        this.tableSortColumns.login,
        before
      ).catch(() => undefined);
    }
  }

  async expectSortedByLoginAsc() {
    await this.waitIdle();
    const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.login);
    const normalized = values.map((v) => v.toLowerCase());
    const sorted = [...normalized].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    expect(normalized).toEqual(sorted);
  }

  async expectSortedByLoginDesc() {
    await this.waitIdle();
    const values = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.login);
    const normalized = values.map((v) => v.toLowerCase());
    const sorted = [...normalized].sort((a, b) => (a > b ? -1 : a < b ? 1 : 0));
    expect(normalized).toEqual(sorted);
  }

  // ====== FILTERING ======

  async setLoginFilter(value: string) {
    await this.filterLogin.fill(value);
  }

  async setNameFilter(value: string) {
    await this.filterName.fill(value);
  }

  async setEmailFilter(value: string) {
    await this.filterEmail.fill(value);
  }

  async clickSearch() {
    await this.searchButton.click();
    await this.waitIdle();
  }

  async clickReset() {
    await this.resetButton.click();
    await this.waitIdle();
  }

  async clickCreate() {
    await this.createButton.click();
  }

  // ====== DATA ACCESS ======

  async getFirstRowLogin(): Promise<string> {
    return (
      await this.tableRows.first().locator('td').nth(this.tableColumns.login).innerText()
    ).trim();
  }

  async getFirstRowName(): Promise<string> {
    return (
      await this.tableRows.first().locator('td').nth(this.tableColumns.name).innerText()
    ).trim();
  }

  async getFirstRowEmail(): Promise<string> {
    return (
      await this.tableRows.first().locator('td').nth(this.tableColumns.email).innerText()
    ).trim();
  }

  // ====== ACTION MENU ======

  async openActionMenu(id: number) {
    const dialBtn = this.page.locator(
      `[data-test="sub-account-history-table-action-menu-root-${id}"]`
    );
    await dialBtn.click();
    const list = this.page.locator(
      `[data-test="sub-account-history-table-action-menu-list-${id}"]`
    );
    await list.waitFor({ state: 'visible' });
  }

  async clickEditAction(id: number) {
    await this.openActionMenu(id);
    const list = this.page.locator(
      `[data-test="sub-account-history-table-action-menu-list-${id}"]`
    );
    await list.locator('[data-test="sub-account-history-table-action-menu-item-edit"]').click();
  }

  async clickDeleteAction(id: number) {
    await this.openActionMenu(id);
    const list = this.page.locator(
      `[data-test="sub-account-history-table-action-menu-list-${id}"]`
    );
    await list.locator('[data-test="sub-account-history-table-action-menu-item-delete"]').click();
  }

  async confirmDelete() {
    await this.deleteConfirmDialog.waitFor({ state: 'visible' });
    await this.confirmDeleteButton.click();
    await this.waitIdle();
  }

  async cancelDelete() {
    await this.deleteConfirmDialog.waitFor({ state: 'visible' });
    await this.cancelDeleteButton.click();
  }

  // ====== STATE CHECKS ======

  async expectHasRows() {
    await expect(this.tableRows).not.toHaveCount(0);
  }

  async openActionMenuByName(name: string) {
    const row = this.page.locator('tr', { hasText: name });
    await row.locator('button[aria-label="Actions"]').click();
  }

  async clickOnManageByName(name: string) {
    const row = this.page.locator('tr', { hasText: name });
    await row.locator('li').nth(2).click();
  }

  async checkAccessByName(name: string): Promise<void> {
    const labelByText = this.page.locator('label', { hasText: new RegExp(`^${name}$`) });
    try {
      await labelByText.check({timeout: 1500});
    } catch {
      await this.page.locator(`label[for="${name}"]`).check();
    }
  }

  async uncheckAccessByName(name: string) {
    const labelByText = this.page.locator('label', { hasText: new RegExp(`^${name}$`) });
    try {
      await labelByText.uncheck({timeout: 1500});
    } catch {
      await this.page.locator(`label[for="${name}"]`).uncheck();
    }
  }

  async clickSaveSettingsBtn() {
    const saveBtn = this.getByDataTest('save-buton');
    await saveBtn.click();
    await this.page.waitForTimeout(3000);
  }
  async clickCancelBtn() {
    const saveBtn = this.getByDataTest('cancel-buton');
    await saveBtn.click();
    await this.page.waitForTimeout(3000);
  }

  async fillUseName(value: string) {
    await this.page.locator('input[placeholder="Enter username"]').fill(value)
  }

  async fillPassword(value: string) {
    await this.page.locator('input[placeholder="Enter password"]').fill(value)
  }

  async fillFullName(value: string) {
    await this.page.locator('input[placeholder="Enter full name"]').fill(value)
  }

  async fillPhone(value: string) {
    await this.page.locator('input[placeholder="Enter phone"]').fill(value)
  }

  async fillEmail(value: string) {
    await this.page.locator('input[placeholder="Enter email"]').fill(value)
  }

  async clickSaveSubaccountBtn() {
    await this.page.locator('button[data-test="button-save"]').click()
  }

  async clickDeleteSubaccountByName(name: string) {
    const row = this.page.locator('tr', { hasText: name });
    await row.locator('li').nth(1).click();
  }

  async clickConfirmDeleteBtn() {
    await this.page.locator('button[aria-label="Delete"]').click()
  }

  async verifyCanManageSMScheckedOnly() {
    await expect(this.page.locator('input[id="can_send_bulk"]')).toBeChecked();
    await expect(this.page.locator('input[checked]')).toHaveCount(1);
  }
}
