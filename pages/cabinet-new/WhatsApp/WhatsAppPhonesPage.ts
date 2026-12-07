import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

type WhatsAppPhoneRowSummary = {
  id: string;
  metaPhoneId: string;
  name: string;
  number: string;
  platform: string;
  verificationStatus: string;
};

export class WhatsAppPhonesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly managerPhonesButton: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorRoot: Locator;
  readonly paginatorReport: Locator;
  readonly pageButtons: Locator;
  private readonly tableColumns = {
    id: 1,
    metaPhoneId: 2,
    name: 3,
    number: 4,
    platform: 5,
    verificationStatus: 6,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.managerPhonesButton = this.page.getByRole('button', {
      name: 'Phones On WhatsApp Manager',
      exact: true,
    });
    this.tableRoot = this.getByDataTest('whatsapp-phones-table-root');
    this.tableBody = this.getByDataTest('whatsapp-phones-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorRoot = this.getByDataTest('whatsapp-phones-table-paginator-root').first();
    this.paginatorReport = this.getByDataTest('whatsapp-phones-table-page-report').first();
    this.pageButtons = this.getByDataTest('whatsapp-phones-table-page-button').first();
  }

  async open() {
    await test.step('Open WhatsApp Business Phones page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/settings/phone`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Business Phones page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Business Phones');
      await expect(this.managerPhonesButton).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp phones page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowId(): Promise<string> {
    return test.step('Get first WhatsApp phone row ID', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.id);
    });
  }

  async getFirstRowMetaPhoneId(): Promise<string> {
    return test.step('Get first WhatsApp phone row Meta ID', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.metaPhoneId);
    });
  }

  async getFirstRowName(): Promise<string> {
    return test.step('Get first WhatsApp phone row name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.name);
    });
  }

  async getFirstRowNumber(): Promise<string> {
    return test.step('Get first WhatsApp phone row number', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.number);
    });
  }

  async getFirstRowPlatform(): Promise<string> {
    return test.step('Get first WhatsApp phone row platform', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.platform);
    });
  }

  async getFirstRowVerificationStatus(): Promise<string> {
    return test.step('Get first WhatsApp phone row verification status', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.verificationStatus);
    });
  }

  async getFirstRowSummary(): Promise<WhatsAppPhoneRowSummary> {
    return test.step('Get first WhatsApp phone row summary', async () => {
      return {
        id: await this.getFirstRowId(),
        metaPhoneId: await this.getFirstRowMetaPhoneId(),
        name: await this.getFirstRowName(),
        number: await this.getFirstRowNumber(),
        platform: await this.getFirstRowPlatform(),
        verificationStatus: await this.getFirstRowVerificationStatus(),
      };
    });
  }

  async openFirstRowActionMenu() {
    await test.step('Open first WhatsApp phone action menu', async () => {
      const button = this.page
        .locator('[data-test^="whatsapp-phones-table-action-menu-root-"]')
        .first();
      await expect(button).toBeVisible();
      await button.click();
      await expect(
        this.getByDataTest('whatsapp-phones-table-action-menu-item-view').first()
      ).toBeVisible();
    });
  }

  async clickViewInFirstRowActionMenu() {
    await test.step('Click view in first WhatsApp phone action menu', async () => {
      await this.getByDataTest('whatsapp-phones-table-action-menu-item-view').first().click();
    });
  }

  async openFirstPhoneView() {
    await test.step('Open first WhatsApp Business Phone view page', async () => {
      await this.openFirstRowActionMenu();
      await this.clickViewInFirstRowActionMenu();
    });
  }

  async openManagerPhones() {
    await test.step('Open WhatsApp Phones On WhatsApp Manager page', async () => {
      await this.managerPhonesButton.click();
    });
  }

  async expectListSummary() {
    await test.step('Expect WhatsApp phones list summary', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.managerPhonesButton).toBeVisible();
      await expect(this.tableRows).toHaveCount(1);
      expect(await this.getPageReport()).toMatch(/Showing\s+1-1\s+of\s+1/);
      expect(await this.getFirstRowId()).not.toBe('');
      expect(await this.getFirstRowMetaPhoneId()).not.toBe('');
      expect(await this.getFirstRowName()).not.toBe('');
      expect(await this.getFirstRowNumber()).not.toBe('');
      expect(await this.getFirstRowPlatform()).not.toBe('');
      expect(await this.getFirstRowVerificationStatus()).not.toBe('');
    });
  }
}

export type { WhatsAppPhoneRowSummary };
