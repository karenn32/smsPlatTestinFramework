import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';

export class WhatsAppPhoneViewPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cardTitle: Locator;
  readonly viewTable: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.cardTitle = page.locator('.p-card-title', { hasText: 'Phone details' });
    this.viewTable = this.getByDataTest('view-table');
    this.backButton = page.getByRole('button', { name: 'Back', exact: true });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp phone view page loaded', async () => {
      await expect(this.pageTitle).toHaveText('View WhatsApp Business Phone');
      await expect(this.cardTitle).toBeVisible();
      await expect(this.viewTable).toBeVisible();
      await expect(this.backButton).toBeVisible();
    });
  }

  private async getValue(field: string): Promise<string> {
    const locator = this.getByDataTest(`view-table-value-${field}`);
    return (await locator.innerText()).trim();
  }

  async getId(): Promise<string> {
    return test.step('Get WhatsApp phone view ID', async () => this.getValue('id'));
  }

  async getMetaPhoneId(): Promise<string> {
    return test.step('Get WhatsApp phone view Meta Phone ID', async () =>
      this.getValue('id_meta_phone'));
  }

  async getName(): Promise<string> {
    return test.step('Get WhatsApp phone view name', async () => this.getValue('name'));
  }

  async getNumber(): Promise<string> {
    return test.step('Get WhatsApp phone view number', async () => this.getValue('number'));
  }

  async getPlatform(): Promise<string> {
    return test.step('Get WhatsApp phone view platform', async () => this.getValue('platform'));
  }

  async getVerificationStatus(): Promise<string> {
    return test.step('Get WhatsApp phone view verification status', async () =>
      this.getValue('code_verification_status'));
  }

  async getDestination(): Promise<string> {
    return test.step('Get WhatsApp phone view destination', async () =>
      this.getValue('destination'));
  }

  async clickBack() {
    await test.step('Click back on WhatsApp phone view page', async () => {
      await this.backButton.click();
    });
  }

  async expectMatchesListRow(expected: {
    id: string;
    metaPhoneId: string;
    name: string;
    number: string;
    platform: string;
    verificationStatus: string;
  }) {
    await test.step('Expect WhatsApp phone view matches list row', async () => {
      expect(await this.getId()).toBe(expected.id);
      expect(await this.getMetaPhoneId()).toBe(expected.metaPhoneId);
      expect(await this.getName()).toBe(expected.name);
      expect(await this.getNumber()).toBe(expected.number);
      expect(await this.getPlatform()).toBe(expected.platform);
      expect(await this.getVerificationStatus()).toBe(expected.verificationStatus.toUpperCase());
      expect(await this.getDestination()).not.toBe('');
    });
  }
}
