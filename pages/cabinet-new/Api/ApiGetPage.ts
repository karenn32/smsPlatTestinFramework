import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class ApiGetPage extends BasePage {
  // ====== ROOTS ======
  readonly contentRoot: Locator;
  readonly pageRoot: Locator;

  // ====== DLR SENDING TO WEBHOOK ======
  readonly dlrSendingBlock: Locator;
  readonly dlrSendingCard: Locator;
  readonly dlrSendingTitle: Locator;
  readonly dlrSendingInput: Locator;
  readonly dlrSendingInputText: Locator;
  readonly dlrSendingErrorMessage: Locator;
  readonly dlrSendingConfirmationCheckbox: Locator;
  readonly dlrSendingSaveButton: Locator;
  readonly dlrSendingCheckResponseButton: Locator;

  // ====== INCOMING SMS SENDING TO WEBHOOK ======
  readonly incomingSmsSendingBlock: Locator;
  readonly incomingSmsSendingTitle: Locator;
  readonly incomingSmsSendingInput: Locator;
  readonly incomingSmsSendingInputText: Locator;
  readonly incomingSmsSendingErrorMessage: Locator;
  readonly incomingSmsSendingSaveButton: Locator;
  readonly incomingSmsSendingCheckResponseButton: Locator;

  // ====== API TOKENS TABLE ======
  readonly tokensBlock: Locator;
  readonly tokensTitle: Locator;
  readonly tokensTableRoot: Locator;
  readonly tokensTableBody: Locator;
  readonly tokensTableRows: Locator;
  readonly tokensPageReport: Locator;
  readonly generateTokenButton: Locator;

  // ====== URL EXAMPLE ======
  readonly urlExampleBlock: Locator;
  readonly urlExampleTitle: Locator;
  readonly urlExampleContent: Locator;
  readonly urlExampleBaseUrl: Locator;
  readonly urlExampleTokenBadge: Locator;

  // ====== API IP TABLE ======
  readonly ipBlock: Locator;
  readonly ipTitle: Locator;
  readonly ipTableRoot: Locator;
  readonly ipTableBody: Locator;
  readonly ipTableRows: Locator;
  readonly ipSortIcon: Locator;
  readonly ipPageReport: Locator;
  readonly addIpButton: Locator;

  // ====== ADD IP DIALOG ======
  readonly addIpDialog: Locator;
  readonly addIpDialogInput: Locator;
  readonly addIpDialogAddButton: Locator;
  readonly addIpDialogLabel: Locator;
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
  private readonly ipTableSortColumns = { ip: 0 } as const;

  constructor(page: Page) {
    super(page);

    this.contentRoot = this.getByDataTest('content');
    this.pageRoot = this.getByDataTest('api-get-page');

    // DLR sending to webhook
    this.dlrSendingBlock = this.getByDataTest('api-get-dlr-sending-block');
    this.dlrSendingCard = this.getByDataTest('api-get-dlr-sending-card');
    this.dlrSendingTitle = this.getByDataTest('api-get-dlr-sending-title');
    this.dlrSendingInput = this.getByDataTest('api-get-dlr-sending-input');
    this.dlrSendingInputText = this.dlrSendingInput.locator('[data-test="input-text"]');
    this.dlrSendingErrorMessage = this.dlrSendingInput.locator(
      '[data-test^="input-layout-error-message"]'
    );
    this.dlrSendingConfirmationCheckbox = this.dlrSendingBlock.locator(
      '[data-test="with-confirmation-checkbox"]'
    );
    this.dlrSendingSaveButton = this.getByDataTest('api-get-dlr-sending-save-button');
    this.dlrSendingCheckResponseButton = this.getByDataTest(
      'api-get-dlr-sending-check-response-button'
    );

    // Incoming SMS sending to webhook
    this.incomingSmsSendingBlock = this.getByDataTest('api-get-incoming-sms-sending-block');
    this.incomingSmsSendingTitle = this.getByDataTest('api-get-incoming-sms-sending-title');
    this.incomingSmsSendingInput = this.getByDataTest('api-get-incoming-sms-sending-input');
    this.incomingSmsSendingInputText = this.incomingSmsSendingInput.locator(
      '[data-test="input-text"]'
    );
    this.incomingSmsSendingErrorMessage = this.incomingSmsSendingInput.locator(
      '[data-test^="input-layout-error-message"]'
    );
    this.incomingSmsSendingSaveButton = this.getByDataTest(
      'api-get-incoming-sms-sending-save-button'
    );
    this.incomingSmsSendingCheckResponseButton = this.getByDataTest(
      'api-get-incoming-sms-sending-check-response-button'
    );

    // API tokens table
    this.tokensBlock = this.getByDataTest('api-get-tokens-block');
    this.tokensTitle = this.getByDataTest('api-get-tokens-block-title');
    this.tokensTableRoot = this.getByDataTest('api-get-tokens-block-table-root');
    this.tokensTableBody = this.getByDataTest('api-get-tokens-block-table-tbody');
    this.tokensTableRows = this.tokensTableBody.locator('tr:not(.p-datatable-empty-message)');
    this.tokensPageReport = this.getByDataTest('api-get-tokens-block-table-page-report');
    this.generateTokenButton = this.getByDataTest('api-get-tokens-block-generate-token-button');

    // URL example
    this.urlExampleBlock = this.getByDataTest('api-get-url-example');
    this.urlExampleTitle = this.getByDataTest('api-get-url-example-title');
    this.urlExampleContent = this.getByDataTest('api-get-url-example-content');
    this.urlExampleBaseUrl = this.getByDataTest('api-get-url-example-base-url');
    this.urlExampleTokenBadge = this.getByDataTest('api-get-url-example-token-badge');

    // API IP table
    this.ipBlock = this.getByDataTest('api-get-ip-block');
    this.ipTitle = this.getByDataTest('api-get-ip-block-title');
    this.ipTableRoot = this.getByDataTest('api-get-ip-block-table-root');
    this.ipTableBody = this.getByDataTest('api-get-ip-block-table-tbody');
    this.ipTableRows = this.ipTableBody.locator('tr:not(.p-datatable-empty-message)');
    this.ipSortIcon = this.getByDataTest('api-get-ip-block-table-ip-sort-icon');
    this.ipPageReport = this.getByDataTest('api-get-ip-block-table-page-report');
    this.addIpButton = this.getByDataTest('api-get-ip-block-add-ip-button');

    // Add IP dialog
    this.addIpDialog = this.getByDataTest('api-get-ip-block-add-ip-dialog');
    this.addIpDialogInput = this.addIpDialog.locator('[data-test="input-text"]');
    this.addIpDialogAddButton = this.addIpDialog.locator(
      '[data-test="api-get-ip-block-add-ip-button"]'
    );
    this.addIpDialogLabel = this.addIpDialog.locator('[data-test="input-layout-label"]');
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
    await this.goto(`${webBaseUrl}/api/get`);
    await this.pageRoot.waitFor();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.contentRoot).toBeVisible();
    await expect(this.pageRoot).toBeVisible();
    await expect(this.dlrSendingBlock).toBeVisible();
    await expect(this.incomingSmsSendingBlock).toBeVisible();
    await expect(this.tokensBlock).toBeVisible();
    await expect(this.ipBlock).toBeVisible();
  }

  // ====== DLR SENDING ======

  async getDlrSendingInputValue(): Promise<string> {
    return this.dlrSendingInputText.inputValue();
  }

  async setDlrSendingUrl(url: string): Promise<void> {
    await this.dlrSendingInputText.clear();
    await this.dlrSendingInputText.fill(url);
  }

  async clickDlrSendingSave(): Promise<void> {
    await this.dlrSendingSaveButton.click();
  }

  async clickDlrSendingCheckResponse(): Promise<void> {
    await this.dlrSendingCheckResponseButton.click();
  }

  async toggleDlrConfirmationCheckbox(): Promise<void> {
    await this.dlrSendingConfirmationCheckbox.locator('[data-test="checkbox-input"]').click();
  }

  async expectDlrSendingError(text?: string): Promise<void> {
    await expect(this.dlrSendingErrorMessage.first()).toBeVisible();
    if (text) {
      await expect(this.dlrSendingErrorMessage.first()).toContainText(text);
    }
  }

  async expectNoDlrSendingError(): Promise<void> {
    await expect(this.dlrSendingErrorMessage).toHaveCount(0);
  }

  // ====== INCOMING SMS SENDING ======

  async getIncomingSmsSendingInputValue(): Promise<string> {
    return this.incomingSmsSendingInputText.inputValue();
  }

  async setIncomingSmsSendingUrl(url: string): Promise<void> {
    await this.incomingSmsSendingInputText.clear();
    await this.incomingSmsSendingInputText.fill(url);
  }

  async clickIncomingSmsSendingSave(): Promise<void> {
    await this.incomingSmsSendingSaveButton.click();
  }

  async clickIncomingSmsSendingCheckResponse(): Promise<void> {
    await this.incomingSmsSendingCheckResponseButton.click();
  }

  async expectIncomingSmsSendingError(text?: string): Promise<void> {
    await expect(this.incomingSmsSendingErrorMessage.first()).toBeVisible();
    if (text) {
      await expect(this.incomingSmsSendingErrorMessage.first()).toContainText(text);
    }
  }

  async expectNoIncomingSmsSendingError(): Promise<void> {
    await expect(this.incomingSmsSendingErrorMessage).toHaveCount(0);
  }

  // ====== TOKENS TABLE ======

  async getTokensCount(): Promise<number> {
    return this.tokensTableRows.count();
  }

  async getTokenCellText(rowIndex: number): Promise<string> {
    const row = this.tokensTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.tokensTableColumns.token);
    return (await cell.innerText()).trim();
  }

  async clickGenerateToken(): Promise<void> {
    await this.generateTokenButton.click();
    await this.waitIdle();
  }

  async clickDeleteToken(rowIndex: number): Promise<void> {
    const row = this.tokensTableRows.nth(rowIndex);
    const actionMenuWrapper = row.locator(
      '[data-test="api-get-tokens-block-table-action-menu-wrapper"]'
    );
    const speedDialButton = actionMenuWrapper.locator('.p-speeddial-button').first();
    await speedDialButton.click();
    const deleteButton = actionMenuWrapper.locator(
      '[data-test="api-get-tokens-block-table-action-menu-item-delete"]'
    );
    await deleteButton.click();
    await this.confirmDelete();
  }

  async expectTokensTableHasRows(): Promise<void> {
    await expect(this.tokensTableRows.first()).toBeVisible();
  }

  async getTokensPageReportText(): Promise<string> {
    return (await this.tokensPageReport.innerText()).trim();
  }

  // ====== IP TABLE ======

  async getIpCount(): Promise<number> {
    return this.ipTableRows.count();
  }

  async getIpCellText(rowIndex: number): Promise<string> {
    const row = this.ipTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.ipTableColumns.ip);
    return (await cell.innerText()).trim();
  }

  async getLocationCellText(rowIndex: number): Promise<string> {
    const row = this.ipTableRows.nth(rowIndex);
    const cell = row.locator('td').nth(this.ipTableColumns.location);
    return (await cell.innerText()).trim();
  }

  async sortByIp(): Promise<void> {
    await this.getByDataTest('api-get-ip-block-table-ip-header-sort-cell').click();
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
      '[data-test="api-get-ip-block-table-action-menu-wrapper"]'
    );
    const speedDialButton = actionMenuWrapper.locator('.p-speeddial-button').first();
    await speedDialButton.click();
    const deleteButton = actionMenuWrapper.locator(
      '[data-test="api-get-ip-block-table-action-menu-item-delete"]'
    );
    await deleteButton.click();
    await this.confirmDelete();
  }

  async clickAddIp(): Promise<void> {
    await this.addIpButton.click();
    await expect(this.addIpDialog).toBeVisible();
  }

  async getIpPageReportText(): Promise<string> {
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

  async expectAddIpDialogVisible(): Promise<void> {
    await expect(this.addIpDialog).toBeVisible();
  }

  async expectAddIpDialogHidden(): Promise<void> {
    await expect(this.addIpDialog).toBeHidden();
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

  async expectConfirmDialogVisible(): Promise<void> {
    await expect(this.confirmDialog).toBeVisible();
    await expect(this.confirmDialogMessage).toContainText('Do you want to delete this record?');
  }

  // ====== URL EXAMPLE ======

  async getUrlExampleTokenText(): Promise<string> {
    return (await this.urlExampleTokenBadge.innerText()).trim();
  }

  async getUrlExampleBaseUrl(): Promise<string> {
    return (await this.urlExampleBaseUrl.innerText()).trim();
  }
}
