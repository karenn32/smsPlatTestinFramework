import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';

export class WhatsAppManagerPhonesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  private readonly tableColumns = {
    id: 1,
    verifiedName: 2,
    displayPhoneNumber: 3,
    platformType: 4,
    verificationStatus: 5,
    existInDb: 6,
    isEquals: 7,
  } as const;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.tableRoot = this.getByDataTest('whatsapp-manager-phones-table-root');
    this.tableBody = this.getByDataTest('whatsapp-manager-phones-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest('whatsapp-manager-phones-table-page-report').first();
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Phones On WhatsApp Manager page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Phones On WhatsApp Manager');
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp manager phones page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowId(): Promise<string> {
    return test.step('Get first manager phone row ID', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.id);
    });
  }

  async getFirstRowVerifiedName(): Promise<string> {
    return test.step('Get first manager phone verified name', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.verifiedName);
    });
  }

  async getFirstRowDisplayPhoneNumber(): Promise<string> {
    return test.step('Get first manager phone display number', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.displayPhoneNumber);
    });
  }

  async getFirstRowPlatformType(): Promise<string> {
    return test.step('Get first manager phone platform type', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.platformType);
    });
  }

  async getFirstRowVerificationStatus(): Promise<string> {
    return test.step('Get first manager phone verification status', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.verificationStatus);
    });
  }

  async getFirstRowExistInDb(): Promise<string> {
    return test.step('Get first manager phone exist in DB badge', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.existInDb);
    });
  }

  async getFirstRowIsEquals(): Promise<string> {
    return test.step('Get first manager phone is equals badge', async () => {
      return this.getCellText(this.tableRows, 0, this.tableColumns.isEquals);
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp manager phones summary displayed', async () => {
      expect(await this.getPageReport()).toMatch(/Showing\s+1-2\s+of\s+2/);
      expect(await this.getFirstRowId()).not.toBe('');
      expect(await this.getFirstRowVerifiedName()).not.toBe('');
      expect(await this.getFirstRowDisplayPhoneNumber()).not.toBe('');
      expect(await this.getFirstRowPlatformType()).not.toBe('');
      expect(await this.getFirstRowVerificationStatus()).not.toBe('');
      expect(await this.getFirstRowExistInDb()).toMatch(/Yes|No/);
      expect(await this.getFirstRowIsEquals()).toMatch(/Yes|No/);
    });
  }
}
