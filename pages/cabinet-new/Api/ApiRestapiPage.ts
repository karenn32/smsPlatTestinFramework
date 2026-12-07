import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class ApiRestapiPage extends BasePage {
  // ====== ROOTS ======
  readonly contentRoot: Locator;
  readonly pageRoot: Locator;

  // ====== DLR SENDING TO WEBHOOK ======
  readonly dlrCard: Locator;
  readonly dlrTitle: Locator;
  readonly dlrInput: Locator;
  readonly dlrInputText: Locator;
  readonly dlrErrorMessage: Locator;
  readonly dlrConfirmationCheckbox: Locator;
  readonly dlrSaveButton: Locator;

  // ====== INCOMING SMS SENDING TO WEBHOOK ======
  readonly incomingCard: Locator;
  readonly incomingTitle: Locator;
  readonly incomingInput: Locator;
  readonly incomingInputText: Locator;
  readonly incomingErrorMessage: Locator;
  readonly incomingConfirmationCheckbox: Locator;
  readonly incomingSaveButton: Locator;
  readonly incomingCheckResponseButton: Locator;

  // ====== RESTAPI TOKENS TABLE ======
  readonly tokensBlock: Locator;
  readonly tokensTitle: Locator;
  readonly tokensDocsLink: Locator;
  readonly tokensTableRoot: Locator;
  readonly tokensTableBody: Locator;
  readonly tokensTableRows: Locator;
  readonly tokensPageReport: Locator;
  readonly generateTokenButton: Locator;

  // ====== EXAMPLE BLOCK ======
  readonly exampleBlock: Locator;
  readonly exampleTitle: Locator;
  readonly exampleUrl: Locator;
  readonly exampleUrlCopyButton: Locator;
  readonly exampleHeader: Locator;
  readonly exampleTokenBadge: Locator;
  readonly exampleBody: Locator;

  // ====== RESTAPI IP TABLE ======
  readonly ipBlock: Locator;
  readonly ipTitle: Locator;
  readonly ipTableRoot: Locator;
  readonly ipTableBody: Locator;
  readonly ipTableRows: Locator;
  readonly ipPageReport: Locator;
  readonly addIpButton: Locator;

  // ====== ADD IP DIALOG ======
  readonly addIpDialog: Locator;
  readonly addIpDialogInput: Locator;
  readonly addIpDialogAddButton: Locator;
  readonly addIpDialogErrorMessage: Locator;

  // ====== CONFIRM DELETE DIALOG ======
  readonly confirmDialog: Locator;
  readonly confirmDialogMessage: Locator;
  readonly confirmDialogDeleteButton: Locator;
  readonly confirmDialogCancelButton: Locator;

  // ====== TOKENS TABLE COLUMN INDEXES ======
  private readonly tokensTableColumns = { index: 0, token: 1, actions: 2 } as const;

  // ====== IP TABLE COLUMN INDEXES ======
  private readonly ipTableColumns = { index: 0, ip: 1, location: 2, actions: 3 } as const;

  constructor(page: Page) {
    super(page);

    this.contentRoot = this.getByDataTest('content');
    this.pageRoot = this.getByDataTest('api-restapi-page');

    // DLR sending to webhook (scoped to card — shared data-test names)
    this.dlrCard = this.getByDataTest('api-restapi-dlr-url-field');
    this.dlrTitle = this.dlrCard.locator('[data-test="api-restapi-url-field-title"]');
    this.dlrInput = this.dlrCard.locator('[data-test="api-restapi-url-field-input"]');
    this.dlrInputText = this.dlrInput.locator('[data-test="input-text"]');
    this.dlrErrorMessage = this.dlrInput.locator('[data-test^="input-layout-error-message"]');
    this.dlrConfirmationCheckbox = this.dlrCard.locator('[data-test="with-confirmation-checkbox"]');
    this.dlrSaveButton = this.dlrCard.locator('[data-test="api-restapi-url-save-button"]');

    // Incoming SMS sending to webhook (scoped to card)
    this.incomingCard = this.getByDataTest('api-restapi-incoming-url-field');
    this.incomingTitle = this.incomingCard.locator('[data-test="api-restapi-url-field-title"]');
    this.incomingInput = this.incomingCard.locator('[data-test="api-restapi-url-field-input"]');
    this.incomingInputText = this.incomingInput.locator('[data-test="input-text"]');
    this.incomingErrorMessage = this.incomingInput.locator(
      '[data-test^="input-layout-error-message"]'
    );
    this.incomingConfirmationCheckbox = this.incomingCard.locator(
      '[data-test="with-confirmation-checkbox"]'
    );
    this.incomingSaveButton = this.incomingCard.locator(
      '[data-test="api-restapi-url-save-button"]'
    );
    this.incomingCheckResponseButton = this.incomingCard.locator(
      '[data-test="api-restapi-url-check-response-button"]'
    );

    // RESTAPI tokens table
    this.tokensBlock = this.getByDataTest('api-restapi-tokens-block');
    this.tokensTitle = this.getByDataTest('api-restapi-tokens-block-title-text');
    this.tokensDocsLink = this.getByDataTest('api-restapi-tokens-block-docs-link');
    this.tokensTableRoot = this.getByDataTest('api-restapi-tokens-block-table-root');
    this.tokensTableBody = this.getByDataTest('api-restapi-tokens-block-table-tbody');
    this.tokensTableRows = this.tokensTableBody.locator('tr:not(.p-datatable-empty-message)');
    this.tokensPageReport = this.getByDataTest('api-restapi-tokens-block-table-page-report');
    this.generateTokenButton = this.getByDataTest('api-restapi-tokens-block-generate-token-button');

    // Example block
    this.exampleBlock = this.getByDataTest('api-restapi-example-block');
    this.exampleTitle = this.getByDataTest('api-restapi-example-block-title');
    this.exampleUrl = this.getByDataTest('api-restapi-example-block-url-value');
    this.exampleUrlCopyButton = this.getByDataTest('api-restapi-example-block-url-copy-button');
    this.exampleHeader = this.getByDataTest('api-restapi-example-block-header');
    this.exampleTokenBadge = this.exampleBlock.locator('[data-test="token-label"]');
    this.exampleBody = this.getByDataTest('api-restapi-example-block-body-example');

    // RESTAPI IP table
    this.ipBlock = this.getByDataTest('api-restapi-ip-block');
    this.ipTitle = this.getByDataTest('api-restapi-ip-block-title');
    this.ipTableRoot = this.getByDataTest('api-restapi-ip-block-table-root');
    this.ipTableBody = this.getByDataTest('api-restapi-ip-block-table-tbody');
    this.ipTableRows = this.ipTableBody.locator('tr:not(.p-datatable-empty-message)');
    this.ipPageReport = this.getByDataTest('api-restapi-ip-block-table-page-report');
    this.addIpButton = this.getByDataTest('api-restapi-ip-block-add-ip-button');

    // Add IP dialog
    this.addIpDialog = this.getByDataTest('api-restapi-ip-block-add-ip-dialog');
    this.addIpDialogInput = this.addIpDialog.locator('[data-test="input-text"]');
    this.addIpDialogAddButton = this.addIpDialog.locator(
      '[data-test="api-restapi-ip-block-add-ip-dialog-form-submit-button"]'
    );
    this.addIpDialogErrorMessage = this.addIpDialog.locator(
      '[data-test^="input-layout-error-message"]'
    );

    // Confirm delete dialog
    this.confirmDialog = this.page.locator('.p-confirmdialog');
    this.confirmDialogMessage = this.confirmDialog.locator('.p-confirmdialog-message');
    this.confirmDialogDeleteButton = this.confirmDialog.locator('.p-confirmdialog-accept-button');
    this.confirmDialogCancelButton = this.confirmDialog.locator('.p-confirmdialog-reject-button');
  }

  // ====== NAVIGATION ======

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/api/restapi`);
    await this.pageRoot.waitFor();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.contentRoot).toBeVisible();
    await expect(this.pageRoot).toBeVisible();
    await expect(this.dlrCard).toBeVisible();
    await expect(this.incomingCard).toBeVisible();
    await expect(this.tokensBlock).toBeVisible();
    await expect(this.exampleBlock).toBeVisible();
    await expect(this.ipBlock).toBeVisible();
  }

  // ====== DLR SENDING ======

  async getDlrInputValue() {
    return this.dlrInputText.inputValue();
  }

  async expectDlrSaveDisabled() {
    await expect(this.dlrSaveButton).toBeDisabled();
  }

  async expectDlrSaveEnabled() {
    await expect(this.dlrSaveButton).toBeEnabled();
  }

  async setDlrUrl(url: string): Promise<void> {
    await this.dlrInputText.clear();
    await this.dlrInputText.fill(url);
  }

  async clickDlrSave(): Promise<void> {
    await this.dlrSaveButton.click();
  }

  async toggleDlrConfirmationCheckbox(): Promise<void> {
    await this.dlrConfirmationCheckbox.locator('[data-test="checkbox-input"]').click();
  }

  async expectDlrError(text?: string): Promise<void> {
    await expect(this.dlrErrorMessage.first()).toBeVisible();
    if (text) {
      await expect(this.dlrErrorMessage.first()).toContainText(text);
    }
  }

  async expectNoDlrError(): Promise<void> {
    await expect(this.dlrErrorMessage).toHaveCount(0);
  }

  // ====== INCOMING SMS SENDING ======

  async getIncomingInputValue() {
    return this.incomingInputText.inputValue();
  }

  async expectIncomingSaveDisabled() {
    await expect(this.incomingSaveButton).toBeDisabled();
  }

  async expectIncomingSaveEnabled() {
    await expect(this.incomingSaveButton).toBeEnabled();
  }

  async setIncomingUrl(url: string): Promise<void> {
    await this.incomingInputText.clear();
    await this.incomingInputText.fill(url);
  }

  async clickIncomingSave(): Promise<void> {
    await this.incomingSaveButton.click();
  }

  async clickIncomingCheckResponse(): Promise<void> {
    await this.incomingCheckResponseButton.click();
  }

  async toggleIncomingConfirmationCheckbox(): Promise<void> {
    await this.incomingConfirmationCheckbox.locator('[data-test="checkbox-input"]').click();
  }

  async expectIncomingError(text?: string): Promise<void> {
    await expect(this.incomingErrorMessage.first()).toBeVisible();
    if (text) {
      await expect(this.incomingErrorMessage.first()).toContainText(text);
    }
  }

  async expectNoIncomingError(): Promise<void> {
    await expect(this.incomingErrorMessage).toHaveCount(0);
  }

  // ====== TOKENS TABLE ======

  async getTokensCount() {
    return this.tokensTableRows.count();
  }

  async getTokenCellText(rowIndex: number) {
    const row = this.tokensTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.tokensTableColumns.token);
    return (await cell.innerText()).trim();
  }

  parsePageReportTotal(report: string) {
    const match = report.match(/of\s+(\d+)/);
    return match ? Number(match[1]) : -1;
  }

  async clickGenerateToken(): Promise<void> {
    await this.generateTokenButton.click();
    await this.waitIdle();
  }

  async clickDeleteToken(rowIndex: number): Promise<void> {
    const row = this.tokensTableRows.nth(rowIndex);
    const actionMenuWrapper = row.locator(
      '[data-test="api-restapi-tokens-block-table-action-menu-wrapper"]'
    );
    const speedDialButton = actionMenuWrapper.locator('.p-speeddial-button').first();
    await speedDialButton.click();
    const deleteButton = actionMenuWrapper.locator(
      '[data-test="api-restapi-tokens-block-table-action-menu-item-delete"]'
    );
    await deleteButton.click();
    await this.confirmDelete();
  }

  async expectTokensTableHasRows(): Promise<void> {
    await expect(this.tokensTableRows.first()).toBeVisible();
  }

  async getTokensPageReportText() {
    return (await this.tokensPageReport.innerText()).trim();
  }

  // ====== IP TABLE ======

  async getIpCount() {
    return this.ipTableRows.count();
  }

  async getIpCellText(rowIndex: number) {
    const row = this.ipTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.ipTableColumns.ip);
    return (await cell.innerText()).trim();
  }

  async getLocationCellText(rowIndex: number) {
    const row = this.ipTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.ipTableColumns.location);
    return (await cell.innerText()).trim();
  }

  async sortByIp(): Promise<void> {
    await this.getByDataTest('api-restapi-ip-block-table-ip-header-sort-cell').click();
    await this.waitIdle();
  }

  async expectIpSortedAsc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.ipTableRows, this.ipTableColumns.ip);
          const sorted = [...values].sort((a: string, b: string) => a.localeCompare(b));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async expectIpSortedDesc(): Promise<void> {
    await expect
      .poll(
        async () => {
          const values = await this.getTableColumnValues(this.ipTableRows, this.ipTableColumns.ip);
          const sorted = [...values].sort((a: string, b: string) => b.localeCompare(a));
          return JSON.stringify(values) === JSON.stringify(sorted);
        },
        { timeout: 10_000 }
      )
      .toBeTruthy();
  }

  async clickDeleteIp(rowIndex: number): Promise<void> {
    const row = this.ipTableRows.nth(rowIndex);
    const actionMenuWrapper = row.locator(
      '[data-test="api-restapi-ip-block-table-action-menu-wrapper"]'
    );
    const speedDialButton = actionMenuWrapper.locator('.p-speeddial-button').first();
    await speedDialButton.click();
    const deleteButton = actionMenuWrapper.locator(
      '[data-test="api-restapi-ip-block-table-action-menu-item-delete"]'
    );
    await deleteButton.click();
    await this.confirmDelete();
  }

  async clickAddIp(): Promise<void> {
    await this.addIpButton.click();
    await expect(this.addIpDialog).toBeVisible();
  }

  async getIpPageReportText() {
    return (await this.ipPageReport.innerText()).trim();
  }

  async expectIpTableHasRows(): Promise<void> {
    await expect(this.ipTableRows.first()).toBeVisible();
  }

  // ====== ADD IP DIALOG ======

  async fillAddIpDialog(ip: string): Promise<void> {
    await this.addIpDialogInput.clear();
    await this.addIpDialogInput.fill(ip);
  }

  async submitAddIpDialog(): Promise<void> {
    await this.addIpDialogAddButton.click();
  }

  async addIp(ip: string): Promise<void> {
    await this.clickAddIp();
    await this.fillAddIpDialog(ip);
    await this.submitAddIpDialog();
    await this.waitIdle();
  }

  async expectAddIpDialogError(text?: string): Promise<void> {
    await expect(this.addIpDialogErrorMessage.first()).toBeVisible();
    if (text) {
      await expect(this.addIpDialogErrorMessage.first()).toContainText(text);
    }
  }

  // ====== CONFIRM DELETE DIALOG ======

  async confirmDelete(): Promise<void> {
    await expect(this.confirmDialog).toBeVisible();
    await this.confirmDialogDeleteButton.click();
    await this.waitIdle();
  }

  async cancelDelete(): Promise<void> {
    await expect(this.confirmDialog).toBeVisible();
    await this.confirmDialogCancelButton.click();
  }

  // ====== EXAMPLE BLOCK ======

  async getExampleTokenText() {
    return (await this.exampleTokenBadge.innerText()).trim();
  }

  async getExampleUrlText() {
    return (await this.exampleUrl.innerText()).trim();
  }
}
