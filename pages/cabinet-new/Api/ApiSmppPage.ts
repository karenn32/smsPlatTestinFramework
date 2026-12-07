import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class ApiSmppPage extends BasePage {
  // ====== ROOTS ======
  readonly contentRoot: Locator;
  readonly pageRoot: Locator;

  // ====== CREDENTIAL FORM (Adding SMPP credential) ======
  readonly credentialFormCard: Locator;
  readonly credentialFormTitle: Locator;
  readonly credentialFormLoginInput: Locator;
  readonly credentialFormLoginInputText: Locator;
  readonly credentialFormLoginError: Locator;
  readonly credentialFormPasswordInput: Locator;
  readonly credentialFormPasswordInputText: Locator;
  readonly credentialFormPasswordError: Locator;
  readonly credentialFormSaveButton: Locator;

  // ====== ADD TO WHITELIST CARD ======
  readonly addToWhitelistCard: Locator;
  readonly addToWhitelistTitle: Locator;
  readonly addToWhitelistIpInput: Locator;
  readonly addToWhitelistIpInputText: Locator;
  readonly addToWhitelistIpError: Locator;
  readonly addToWhitelistSaveButton: Locator;

  // ====== ADDITIONAL INFO (BINDS TABLE) ======
  readonly additionalInfoCard: Locator;
  readonly additionalInfoTitle: Locator;
  readonly bindsTableRoot: Locator;
  readonly bindsTableBody: Locator;
  readonly bindsTableRows: Locator;

  // ====== CREDENTIALS TABLE ======
  readonly credentialsCard: Locator;
  readonly credentialsTitle: Locator;
  readonly credentialsTableRoot: Locator;
  readonly credentialsTableBody: Locator;
  readonly credentialsTableRows: Locator;
  readonly credentialsLoginSortIcon: Locator;
  readonly credentialsPasswordSortIcon: Locator;
  readonly credentialsSessionsSortIcon: Locator;

  // ====== IP WHITELIST TABLE ======
  readonly ipWhitelistCard: Locator;
  readonly ipWhitelistTitle: Locator;
  readonly ipWhitelistTableRoot: Locator;
  readonly ipWhitelistTableBody: Locator;
  readonly ipWhitelistTableRows: Locator;

  // ====== CONFIRM DELETE DIALOG ======
  readonly confirmDialog: Locator;
  readonly confirmDialogMessage: Locator;
  readonly confirmDialogDeleteButton: Locator;
  readonly confirmDialogCancelButton: Locator;

  // ====== CREDENTIALS TABLE COLUMN INDEXES ======
  private readonly credentialsTableColumns = {
    index: 0,
    login: 1,
    password: 2,
    sessions: 3,
    actions: 4,
  } as const;

  private readonly credentialsSortColumns = {
    login: 0,
    password: 1,
    sessions: 2,
  } as const;

  // ====== IP WHITELIST TABLE COLUMN INDEXES ======
  private readonly ipWhitelistTableColumns = {
    index: 0,
    ip: 1,
    location: 2,
    actions: 3,
  } as const;

  // ====== BINDS TABLE COLUMN INDEXES ======
  private readonly bindsTableColumns = {
    index: 0,
    domain: 1,
    ipv4: 2,
    port: 3,
  } as const;

  constructor(page: Page) {
    super(page);

    this.contentRoot = this.getByDataTest('content');
    this.pageRoot = this.getByDataTest('api-smpp-page');

    // Credential form
    this.credentialFormCard = this.pageRoot.locator('.p-card', {
      has: this.getByDataTest('api-smpp-credential-form-create-title'),
    });
    this.credentialFormTitle = this.getByDataTest('api-smpp-credential-form-create-title');
    this.credentialFormLoginInput = this.getByDataTest('api-smpp-credential-form-login-input');
    this.credentialFormLoginInputText = this.credentialFormLoginInput.locator(
      '[data-test="input-text"]'
    );
    this.credentialFormLoginError = this.credentialFormLoginInput.locator(
      '[data-test^="input-layout-error-message"]'
    );
    this.credentialFormPasswordInput = this.getByDataTest(
      'api-smpp-credential-form-password-input'
    );
    this.credentialFormPasswordInputText = this.credentialFormPasswordInput.locator(
      '[data-test="input-text"]'
    );
    this.credentialFormPasswordError = this.credentialFormPasswordInput.locator(
      '[data-test^="input-layout-error-message"]'
    );
    this.credentialFormSaveButton = this.getByDataTest('api-smpp-credential-form-save-button');

    // Add to whitelist card
    this.addToWhitelistCard = this.getByDataTest('api-smpp-add-to-whitelist-card');
    this.addToWhitelistTitle = this.getByDataTest('api-smpp-add-to-whitelist-card-title');
    this.addToWhitelistIpInput = this.getByDataTest('api-smpp-add-to-whitelist-ip-input');
    this.addToWhitelistIpInputText = this.addToWhitelistIpInput.locator('[data-test="input-text"]');
    this.addToWhitelistIpError = this.addToWhitelistIpInput.locator(
      '[data-test^="input-layout-error-message"]'
    );
    this.addToWhitelistSaveButton = this.getByDataTest('api-smpp-add-to-whitelist-save-button');

    // Additional info (binds table)
    this.additionalInfoCard = this.getByDataTest('api-smpp-additional-info-card');
    this.additionalInfoTitle = this.getByDataTest('api-smpp-additional-info-card-title');
    this.bindsTableRoot = this.getByDataTest('api-smpp-additional-info-card-binds-table');
    this.bindsTableBody = this.bindsTableRoot.locator('tbody');
    this.bindsTableRows = this.bindsTableBody.locator('tr');

    // Credentials table
    this.credentialsCard = this.getByDataTest('api-smpp-credentials-card');
    this.credentialsTitle = this.getByDataTest('api-smpp-credentials-card-title');
    this.credentialsTableRoot = this.getByDataTest(
      'api-smpp-credentials-card-credentials-table-root'
    );
    this.credentialsTableBody = this.getByDataTest(
      'api-smpp-credentials-card-credentials-table-tbody'
    );
    this.credentialsTableRows = this.credentialsTableBody.locator(
      'tr:not(.p-datatable-empty-message)'
    );
    this.credentialsLoginSortIcon = this.getByDataTest(
      'api-smpp-credentials-table-login-sort-icon'
    );
    this.credentialsPasswordSortIcon = this.getByDataTest(
      'api-smpp-credentials-table-password-sort-icon'
    );
    this.credentialsSessionsSortIcon = this.getByDataTest(
      'api-smpp-credentials-table-sessions-sort-icon'
    );

    // IP whitelist table
    this.ipWhitelistCard = this.getByDataTest('api-smpp-ip-whitelist-card');
    this.ipWhitelistTitle = this.getByDataTest('api-smpp-ip-whitelist-card-title');
    this.ipWhitelistTableRoot = this.getByDataTest(
      'api-smpp-ip-whitelist-card-whitelist-table-root'
    );
    this.ipWhitelistTableBody = this.getByDataTest(
      'api-smpp-ip-whitelist-card-whitelist-table-tbody'
    );
    this.ipWhitelistTableRows = this.ipWhitelistTableBody.locator(
      'tr:not(.p-datatable-empty-message)'
    );

    // Confirm delete dialog
    this.confirmDialog = this.page.locator('.p-confirmdialog');
    this.confirmDialogMessage = this.confirmDialog.locator('.p-confirmdialog-message');
    this.confirmDialogDeleteButton = this.confirmDialog.locator('.p-confirmdialog-accept-button');
    this.confirmDialogCancelButton = this.confirmDialog.locator('.p-confirmdialog-reject-button');
  }

  // ====== NAVIGATION ======

  async open() {
    await this.goto(`${webBaseUrl}/api/smpp`);
    await this.pageRoot.waitFor();
  }

  async expectLoaded() {
    await expect(this.contentRoot).toBeVisible();
    await expect(this.pageRoot).toBeVisible();
    await expect(this.credentialFormCard).toBeVisible();
    await expect(this.addToWhitelistCard).toBeVisible();
    await expect(this.additionalInfoCard).toBeVisible();
    await expect(this.credentialsCard).toBeVisible();
    await expect(this.ipWhitelistCard).toBeVisible();
  }

  // ====== CREDENTIAL FORM ======

  async setCredentialLogin(login: string) {
    await this.credentialFormLoginInputText.clear();
    await this.credentialFormLoginInputText.fill(login);
  }

  async setCredentialPassword(password: string) {
    await this.credentialFormPasswordInputText.clear();
    await this.credentialFormPasswordInputText.fill(password);
  }

  async clickCredentialFormSave() {
    await this.credentialFormSaveButton.click();
  }

  async createCredential(login: string, password: string) {
    await this.setCredentialLogin(login);
    await this.setCredentialPassword(password);
    await this.clickCredentialFormSave();
    await this.waitIdle();
  }

  async expectCredentialLoginError(text?: string) {
    await expect(this.credentialFormLoginError.first()).toBeVisible();
    if (text) {
      await expect(this.credentialFormLoginError.first()).toContainText(text);
    }
  }

  async expectCredentialPasswordError(text?: string) {
    await expect(this.credentialFormPasswordError.first()).toBeVisible();
    if (text) {
      await expect(this.credentialFormPasswordError.first()).toContainText(text);
    }
  }

  // ====== ADD TO WHITELIST ======

  async setWhitelistIp(ip: string) {
    await this.addToWhitelistIpInputText.clear();
    await this.addToWhitelistIpInputText.fill(ip);
  }

  async clickWhitelistSave() {
    await this.addToWhitelistSaveButton.click();
  }

  async addWhitelistIp(ip: string) {
    await this.setWhitelistIp(ip);
    await this.clickWhitelistSave();
    await this.waitIdle();
  }

  async expectWhitelistIpError(text?: string) {
    await expect(this.addToWhitelistIpError.first()).toBeVisible();
    if (text) {
      await expect(this.addToWhitelistIpError.first()).toContainText(text);
    }
  }

  // ====== BINDS TABLE ======

  async getBindsCount() {
    return this.bindsTableRows.count();
  }

  async getBindDomainText(rowIndex: number) {
    const row = this.bindsTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.bindsTableColumns.domain);
    return (await cell.innerText()).trim();
  }

  async getBindIpv4Text(rowIndex: number) {
    const row = this.bindsTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.bindsTableColumns.ipv4);
    return (await cell.innerText()).trim();
  }

  async getBindPortText(rowIndex: number) {
    const row = this.bindsTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.bindsTableColumns.port);
    return (await cell.innerText()).trim();
  }

  // ====== CREDENTIALS TABLE ======

  async getCredentialsCount() {
    return this.credentialsTableRows.count();
  }

  async getCredentialLoginText(rowIndex: number) {
    const row = this.credentialsTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.credentialsTableColumns.login);
    return (await cell.innerText()).trim();
  }

  async getCredentialPasswordText(rowIndex: number) {
    const row = this.credentialsTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.credentialsTableColumns.password);
    return (await cell.innerText()).trim();
  }

  async getCredentialSessionsText(rowIndex: number) {
    const row = this.credentialsTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.credentialsTableColumns.sessions);
    return (await cell.innerText()).trim();
  }

  async clickEditCredential(rowIndex: number) {
    const row = this.credentialsTableRows.nth(rowIndex);
    const actionMenuWrapper = row.locator(
      '[data-test="api-smpp-credentials-card-credentials-table-action-menu-wrapper"]'
    );
    const speedDialButton = actionMenuWrapper.locator('.p-speeddial-button').first();
    await speedDialButton.click();
    const editButton = actionMenuWrapper.locator(
      '[data-test="api-smpp-credentials-card-credentials-table-action-menu-item-edit"]'
    );
    await editButton.click();
  }

  // ====== CREDENTIALS SORTING ======

  async sortByLogin() {
    await this.getByDataTest('api-smpp-credentials-table-login-header-sort-cell').click();
    await this.waitIdle();
  }

  async sortByPassword() {
    await this.getByDataTest('api-smpp-credentials-table-password-header-sort-cell').click();
    await this.waitIdle();
  }

  async sortBySessions() {
    await this.getByDataTest('api-smpp-credentials-table-sessions-header-sort-cell').click();
    await this.waitIdle();
  }

  async expectSortedByLoginAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.credentialsTableRows,
            this.credentialsTableColumns.login
          );
          const normalized = values.map((v: string) => v.toLowerCase());
          const sorted = [...normalized].sort((a: string, b: string) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByLoginDesc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.credentialsTableRows,
            this.credentialsTableColumns.login
          );
          const normalized = values.map((v: string) => v.toLowerCase());
          const sorted = [...normalized].sort((a: string, b: string) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByPasswordAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.credentialsTableRows,
            this.credentialsTableColumns.password
          );
          const normalized = values.map((v: string) => v.toLowerCase());
          const sorted = [...normalized].sort((a: string, b: string) => a.localeCompare(b));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedByPasswordDesc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.credentialsTableRows,
            this.credentialsTableColumns.password
          );
          const normalized = values.map((v: string) => v.toLowerCase());
          const sorted = [...normalized].sort((a: string, b: string) => b.localeCompare(a));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedBySessionsAsc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.credentialsTableRows,
            this.credentialsTableColumns.sessions
          );
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => a - b);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectSortedBySessionsDesc() {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(
            this.credentialsTableRows,
            this.credentialsTableColumns.sessions
          );
          const nums = values.map(Number);
          const sorted = [...nums].sort((a, b) => b - a);
          return JSON.stringify(nums) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  // ====== IP WHITELIST TABLE ======

  async getIpWhitelistCount() {
    return this.ipWhitelistTableRows.count();
  }

  async getIpWhitelistCellText(rowIndex: number) {
    const row = this.ipWhitelistTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.ipWhitelistTableColumns.ip);
    return (await cell.innerText()).trim();
  }

  async getIpWhitelistLocationText(rowIndex: number) {
    const row = this.ipWhitelistTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.ipWhitelistTableColumns.location);
    return (await cell.innerText()).trim();
  }

  async clickDeleteIpWhitelist(rowIndex: number) {
    const row = this.ipWhitelistTableRows.nth(rowIndex);
    const actionMenuWrapper = row.locator(
      '[data-test="api-smpp-ip-whitelist-card-whitelist-table-action-menu-wrapper"]'
    );
    const speedDialButton = actionMenuWrapper.locator('.p-speeddial-button').first();
    await speedDialButton.click();
    const deleteButton = actionMenuWrapper.locator(
      '[data-test="api-smpp-ip-whitelist-card-whitelist-table-action-menu-item-delete"]'
    );
    await deleteButton.click();
    await this.confirmDelete();
  }

  // ====== CONFIRM DELETE DIALOG ======

  async confirmDelete() {
    await expect(this.confirmDialog).toBeVisible();
    await this.confirmDialogDeleteButton.click();
    await this.waitIdle();
  }

  async cancelDelete() {
    await expect(this.confirmDialog).toBeVisible();
    await this.confirmDialogCancelButton.click();
  }
}
