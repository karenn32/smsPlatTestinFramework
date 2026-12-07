import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class SendersPage extends BasePage {
  readonly page: Page;

  // ====== ROOTS ======
  readonly pageRoot: Locator;
  readonly toolbarRoot: Locator;

  // ====== CREATE ======
  readonly senderInput: Locator;
  readonly senderInputError: Locator;
  readonly createButton: Locator;

  // ====== TABLE ======
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  // Header columns
  readonly idHeader: Locator;
  readonly senderHeader: Locator;
  readonly statusHeader: Locator;
  readonly actionsHeader: Locator;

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

  // ====== ACTION MENU (ROW) ======
  // last opened action menu id (set by openRowActionMenuById)
  private lastOpenedActionMenuId?: string | number;

  // ====== CONFIRM DIALOG ======
  readonly confirmDialogAcceptDeleteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.pageRoot = this.getByDataTest('senders-page');
    this.toolbarRoot = this.getByDataTest('senders-toolbar');

    this.senderInput = this.getByDataTest('senders-input').locator('[data-test="input-text"]');
    this.senderInputError = this.getByDataTest('senders-input').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.createButton = this.getByDataTest('senders-create-button');

    this.tableRoot = this.getByDataTest('senders-table-root');
    this.tableBody = this.getByDataTest('senders-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');

    this.idHeader = this.getByDataTest('senders-id-column');
    this.senderHeader = this.getByDataTest('senders-name-column');
    this.statusHeader = this.getByDataTest('senders-status-column');
    this.actionsHeader = this.getByDataTest('senders-table-actions-header-cell');

    this.paginatorRoot = this.getByDataTest('senders-table-paginator-root');
    this.paginatorPages = this.getByDataTest('senders-table-pages');
    this.paginatorPageButtons = this.getByDataTest('senders-table-page-button');
    this.paginatorFirst = this.getByDataTest('senders-table-first-page').first();
    this.paginatorPrev = this.getByDataTest('senders-table-prev-page').first();
    this.paginatorNext = this.getByDataTest('senders-table-next-page').first();
    this.paginatorLast = this.getByDataTest('senders-table-last-page').first();
    this.paginatorActivePageButton = this.paginatorRoot.locator(
      '[data-test="senders-table-page-button"][aria-current="page"]'
    ).first();
    this.paginatorReport = this.getByDataTest('senders-table-page-report');
    this.rowsPerPageDropdown = this.getByDataTest('senders-table-rows-per-page-dropdown');

    this.confirmDialogAcceptDeleteButton = page.locator('button.p-confirmdialog-accept-button', {
      hasText: 'Delete',
    });
  }

  // ====== NAVIGATION ======

  async open(): Promise<void> {
    await this.goto(`${webBaseUrl}/sms/senders`);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageRoot).toBeVisible();
    await expect(this.toolbarRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  // ====== CREATE ======

  async setSender(value: string): Promise<void> {
    await expect(this.senderInput).toBeVisible();
    await this.senderInput.fill(value);
  }

  async clearSender(): Promise<void> {
    await this.setSender('');
  }

  async clickCreate(): Promise<void> {
    await expect(this.createButton).toBeVisible();
    await this.createButton.click();
  }

  async getSenderValidationError(): Promise<string | undefined> {
    const visible = await this.senderInputError.isVisible().catch(() => false);
    if (!visible) return undefined;
    const text = (await this.senderInputError.innerText().catch(() => '')).trim();
    return text || 'Sender input validation error';
  }

  async expectSenderValidationError(expectedText: string): Promise<void> {
    await expect(this.senderInputError).toBeVisible();
    await expect(this.senderInputError).toHaveText(expectedText);
  }

  async isSenderPresent(sender: string): Promise<boolean> {
    const count = await this.tableRows.count();
    for (let i = 0; i < count; i++) {
      const senderCell = await this.getCellText(this.rowByIndex(i), i, 2);
      if (senderCell === sender) {
        return true;
      }
    }
    return false;
  }

  /**
   * Add (create) sender: type sender name and click Create.
   */
  async createSender(sender: string): Promise<void> {
    await this.setSender(sender);
    await this.clickCreate();
    await this.waitIdle();

    // Wait until sender appears OR validation error blocks creation.
    await expect
      .poll(
        async () => {
          const error = await this.getSenderValidationError();
          if (error) return `error:${error}`;
          const present = await this.isSenderPresent(sender);
          return present ? 'present' : 'pending';
        },
        { timeout: 10_000 }
      )
      .toBe('present');
  }

  /**
   * Alias for createSender (naming matches business meaning: add sender).
   */
  async addSender(sender: string): Promise<void> {
    await this.createSender(sender);
  }

  // ====== TABLE HELPERS ======

  rowByIndex(index: number): Locator {
    return this.tableRows.nth(index);
  }

  /**
   * 0: ID, 1: Sender, 2: Status, 3: Actions
   */
  cellByIndex(rowIndex: number, cellIndex: number): Locator {
    return this.rowByIndex(rowIndex).locator('td').nth(cellIndex);
  }

  async getCellText(
    rowLocator: Locator,
    rowIndex: number,
    colIndex1Based: number
  ): Promise<string> {
    return (
      await rowLocator
        .locator('td')
        .nth(colIndex1Based - 1)
        .innerText()
    ).trim();
  }

  async findRowIndexById(id: string | number): Promise<number> {
    const target = String(id);
    const count = await this.tableRows.count();
    for (let i = 0; i < count; i++) {
      const cellText = await this.getCellText(this.rowByIndex(i), i, 1);
      if (cellText === target) {
        return i;
      }
    }
    return -1;
  }

  async isRowWithIdPresent(id: string | number): Promise<boolean> {
    return (await this.findRowIndexById(id)) !== -1;
  }

  async getRowIdByIndex(rowIndex: number): Promise<string> {
    return this.getCellText(this.rowByIndex(rowIndex), rowIndex, 1);
  }

  async getRowIdBySender(sender: string): Promise<string> {
    const count = await this.tableRows.count();
    for (let i = 0; i < count; i++) {
      const senderCell = await this.getCellText(this.rowByIndex(i), i, 2);
      if (senderCell === sender) {
        return this.getCellText(this.rowByIndex(i), i, 1);
      }
    }
    throw new Error(`Sender row not found for sender="${sender}"`);
  }

  // ====== PAGINATION ======

  private async clickPaginatorButtonAndWait(button: Locator): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, 0);
    await expect(button).toBeVisible();
    await button.click();
    await this.waitIdle();
    if (before.length > 0) {
      await this.waitForTableColumnValuesChange(this.tableRows, 0, before).catch(() => undefined);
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
    await expect(this.paginatorActivePageButton).toHaveText(String(pageNumber));
  }

  async goToPage(pageNumber: number): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, 0);
    const button = this.paginatorPageButtons.filter({ hasText: String(pageNumber) }).first();
    await expect(button).toBeVisible();
    await button.click();
    await this.waitIdle();
    if (before.length > 0) {
      await this.waitForTableColumnValuesChange(this.tableRows, 0, before).catch(() => undefined);
    }
  }

  // ====== ROW ACTION MENU / DELETE ======

  actionMenuRootById(id: string | number): Locator {
    return this.page.locator(`[data-test="senders-table-action-menu-root-${id}"]`);
  }

  actionMenuListById(id: string | number): Locator {
    return this.page.locator(`[data-test="senders-table-action-menu-list-${id}"]`);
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
      if (await list.isVisible()) {
        const deleteBtn = list.locator('[data-test="senders-table-action-menu-item-delete"]');
        await expect(deleteBtn).toBeVisible();
        await deleteBtn.click();
        this.lastOpenedActionMenuId = undefined;
        return;
      }
    }

    const fallbackDelete = this.getByDataTest('senders-table-action-menu-item-delete');
    await expect(fallbackDelete).toBeVisible();
    await fallbackDelete.click();
  }

  async confirmDeleteIfNeeded(): Promise<void> {
    if (await this.confirmDialogAcceptDeleteButton.isVisible().catch(() => false)) {
      await this.confirmDialogAcceptDeleteButton.click();
    }
  }

  async deleteSenderById(id: string | number): Promise<void> {
    await this.openRowActionMenuById(id);
    await this.clickDeleteInRowActionMenu();
    await this.confirmDeleteIfNeeded();
    await this.waitIdle();

    await expect.poll(async () => this.isRowWithIdPresent(id), { timeout: 10_000 }).toBeFalsy();
  }

  async deleteSenderByName(sender: string): Promise<void> {
    const id = await this.getRowIdBySender(sender);
    await this.deleteSenderById(id);
  }

  async verifySenderApproved(newSender: string) {
    const row = this.page.locator('tr', { hasText: newSender });
    const approvedLabel = row.locator('td', { hasText: 'Approved' });
    await expect(approvedLabel).toBeVisible({timeout:15000})
  }

  async clickOnPlusBtn(newSender: string) {
    const row = this.page.locator('tr', { hasText: newSender });
    const plusBtn = row.locator('button[aria-label="Actions"]');
    await plusBtn.click()
  }

  async deleteSender(newSender: string) {
    await test.step(`Delete sender - ${newSender}`, async () => {
      const row = this.page.locator('tr', { hasText: newSender });
      const deleteBtn = row.locator('[data-test="senders-table-action-menu-item-delete"]');
      await expect(deleteBtn).toBeVisible();
      await expect(deleteBtn).toBeEnabled();
      await deleteBtn.click()
      const confirmBtn = this.page.locator('[aria-label="Delete"]');
      await confirmBtn.click()
    });
  }
}
