import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

type WhatsAppCampaignRowSummary = {
  deliveryName: string;
  category: string;
  whatsappPhone: string;
  templateName: string;
  status: string;
  messagesCount: string;
  messagesSent: string;
  messagesBlocked: string;
  sendTime: string;
};

export class WhatsAppCampaignsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  readonly deliveryNameHeader: Locator;
  readonly categoryHeader: Locator;
  readonly flashAlertMessage: Locator;
  readonly confirmDeleteButton: Locator;
  private readonly tableColumns = {
    deliveryName: 1,
    category: 2,
    whatsappPhone: 3,
    templateName: 4,
    messagesCount: 6,
    messagesSent: 7,
    messagesBlocked: 8,
    sendTime: 9,
  } as const;
  private readonly tableSortColumns = {
    deliveryName: 0,
    category: 1,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.tableRoot = this.getByDataTest('whatsapp-campaigns-table-root');
    this.tableBody = this.getByDataTest('whatsapp-campaigns-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest('whatsapp-campaigns-table-page-report').first();
    this.deliveryNameHeader = this.getByDataTest(
      'whatsapp-campaigns-table-delivery-name-header-sort-cell'
    );
    this.categoryHeader = this.getByDataTest('whatsapp-campaigns-table-category-header-sort-cell');
    this.flashAlertMessage = this.getByDataTest('flash-alert-message');
    this.confirmDeleteButton = page.locator('button.p-confirmdialog-accept-button', {
      hasText: 'Delete',
    });
  }

  async open() {
    await test.step('Open WhatsApp Campaigns page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/traffic/whatsapp-campaigns`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Campaigns page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Campaigns');
      await expect(this.helpButton).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp campaigns rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp campaigns page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowDeliveryName(): Promise<string> {
    return test.step('Get first WhatsApp campaign delivery name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.deliveryName);
    });
  }

  async getFirstRowCategory(): Promise<string> {
    return test.step('Get first WhatsApp campaign category', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.category);
    });
  }

  async getFirstRowWhatsappPhone(): Promise<string> {
    return test.step('Get first WhatsApp campaign phone', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.whatsappPhone);
    });
  }

  async getFirstRowTemplateName(): Promise<string> {
    return test.step('Get first WhatsApp campaign template name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.templateName);
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first WhatsApp campaign status', async () => {
      return (
        await this.tableRows
          .first()
          .locator('[data-test="whatsapp-campaigns-table-status-badge"]')
          .innerText()
      ).trim();
    });
  }

  async getFirstRowMessagesCount(): Promise<string> {
    return test.step('Get first WhatsApp campaign messages count', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.messagesCount);
    });
  }

  async getFirstRowMessagesSent(): Promise<string> {
    return test.step('Get first WhatsApp campaign messages sent', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.messagesSent);
    });
  }

  async getFirstRowMessagesBlocked(): Promise<string> {
    return test.step('Get first WhatsApp campaign messages blocked', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.messagesBlocked);
    });
  }

  async getFirstRowSendTime(): Promise<string> {
    return test.step('Get first WhatsApp campaign send time', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.sendTime);
    });
  }

  async getFirstRowSummary(): Promise<WhatsAppCampaignRowSummary> {
    return test.step('Get first WhatsApp campaign row summary', async () => {
      return {
        deliveryName: await this.getFirstRowDeliveryName(),
        category: await this.getFirstRowCategory(),
        whatsappPhone: await this.getFirstRowWhatsappPhone(),
        templateName: await this.getFirstRowTemplateName(),
        status: await this.getFirstRowStatus(),
        messagesCount: await this.getFirstRowMessagesCount(),
        messagesSent: await this.getFirstRowMessagesSent(),
        messagesBlocked: await this.getFirstRowMessagesBlocked(),
        sendTime: await this.getFirstRowSendTime(),
      };
    });
  }

  async sortByDeliveryName() {
    await test.step('Sort WhatsApp campaigns by delivery name', async () => {
      await this.deliveryNameHeader.click();
      await this.waitIdle();
    });
  }

  async sortByCategory() {
    await test.step('Sort WhatsApp campaigns by category', async () => {
      await this.categoryHeader.click();
      await this.waitIdle();
    });
  }

  async openDeletableRowActionMenu() {
    await test.step('Open a deletable WhatsApp campaign action menu', async () => {
      const rowsCount = await this.tableRows.count();
      const deleteButton = this.page.locator(
        '[data-test="whatsapp-campaigns-table-action-menu-item-delete"]:visible'
      );

      for (let rowIndex = 0; rowIndex < rowsCount; rowIndex++) {
        const actionButton = this.tableRows
          .nth(rowIndex)
          .locator('[data-test^="whatsapp-campaigns-table-action-menu-root-"]');
        await actionButton.click();

        if (await deleteButton.isVisible()) return;

        await actionButton.click();
      }

      throw new Error('No deletable WhatsApp campaign row was found');
    });
  }

  async deleteFirstRow() {
    await test.step('Delete first WhatsApp campaign row', async () => {
      await this.openDeletableRowActionMenu();
      await this.page
        .locator('[data-test="whatsapp-campaigns-table-action-menu-item-delete"]:visible')
        .click();
      await expect(this.confirmDeleteButton).toBeVisible();
      await this.confirmDeleteButton.click();
      await expect(this.flashAlertMessage).toHaveText('Successfully deleted');
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp campaigns summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const firstRow = await this.getFirstRowSummary();
      expect(firstRow.deliveryName).not.toBe('');
      expect(firstRow.category).not.toBe('');
      expect(firstRow.whatsappPhone).not.toBe('');
      expect(firstRow.templateName).not.toBe('');
      expect(firstRow.status).not.toBe('');
      expect(firstRow.messagesCount).toMatch(/^\d+$/);
      expect(firstRow.messagesSent).toMatch(/^\d+$/);
      expect(firstRow.messagesBlocked).toMatch(/^\d+$/);
      expect(firstRow.sendTime).toMatch(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}\s+-\s+\d{2}:\d{2}$/);
    });
  }

  async expectSortedByDeliveryNameAsc() {
    await test.step('Expect WhatsApp campaigns delivery name sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.deliveryName
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByDeliveryNameDesc() {
    await test.step('Expect WhatsApp campaigns delivery name sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.deliveryName
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByCategoryAsc() {
    await test.step('Expect WhatsApp campaigns category sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.category
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByCategoryDesc() {
    await test.step('Expect WhatsApp campaigns category sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(
            this.tableRows,
            this.tableSortColumns.category
          );
          const normalized = values.map((value) => value.toLowerCase());
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectDeleteToastVisible() {
    await test.step('Expect WhatsApp campaigns delete success toast visible', async () => {
      await expect(this.flashAlertMessage).toHaveText('Successfully deleted');
    });
  }
}

export type { WhatsAppCampaignRowSummary };
