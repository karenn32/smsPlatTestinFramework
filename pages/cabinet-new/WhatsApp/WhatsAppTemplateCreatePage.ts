import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppTemplateCreatePage extends BasePage {
  readonly pageTitle: Locator;
  readonly pageRoot: Locator;
  readonly formCard: Locator;
  readonly previewCard: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly nameInput: Locator;
  readonly categorySelect: Locator;
  readonly languageSelect: Locator;
  readonly headerTypeSelect: Locator;
  readonly headerTextInput: Locator;
  readonly mainTextTextarea: Locator;
  readonly footerTextInput: Locator;
  readonly previewPhone: Locator;
  readonly previewPhoneNumber: Locator;
  readonly previewMessageHeader: Locator;
  readonly previewMessageBody: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.pageRoot = this.getByDataTest('whatsapp-create-page');
    this.formCard = this.getByDataTest('form-card');
    this.previewCard = this.getByDataTest('preview-card');
    this.saveButton = this.getByDataTest('button-save');
    this.cancelButton = this.getByDataTest('button-cancel');
    this.nameInput = this.page
      .locator('[data-test="col-name"] [data-test="input-layout-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Name' }),
      })
      .locator('[data-test="input-text"]');
    this.categorySelect = this.page.locator(
      '[data-test="col-category"] [data-test="select-input"]'
    );
    this.languageSelect = this.page.locator(
      '[data-test="col-language"] [data-test="select-input"]'
    );
    this.headerTypeSelect = this.page.locator(
      '[data-test="header-type-select"] [data-test="select-input"]'
    );
    this.headerTextInput = this.page.locator('#customHeaderText');
    this.mainTextTextarea = this.page.locator('#CustomMainText');
    this.footerTextInput = this.page
      .locator('[data-test="footer-input"] [data-test="input-layout-wrapper"]')
      .locator('[data-test="input-text"]');
    this.previewPhone = this.getByDataTest('whatsapp-dialog-phone');
    this.previewPhoneNumber = this.getByDataTest('whatsapp-dialog-phone-number');
    this.previewMessageHeader = this.getByDataTest('custom-message-header-text');
    this.previewMessageBody = this.getByDataTest('custom-message-text');
  }

  async open() {
    await test.step('Open create WhatsApp Template page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/template/create`);
    });
  }

  async expectLoaded() {
    await test.step('Expect create WhatsApp Template page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Create WhatsApp Template');
      await expect(this.pageRoot).toBeVisible();
      await expect(this.formCard).toBeVisible();
      await expect(this.previewCard).toBeVisible();
      await expect(this.nameInput).toBeVisible();
      await expect(this.categorySelect).toBeVisible();
      await expect(this.languageSelect).toBeVisible();
      await expect(this.headerTypeSelect).toBeVisible();
      await expect(this.headerTextInput).toBeVisible();
      await expect(this.mainTextTextarea).toBeVisible();
      await expect(this.footerTextInput).toBeVisible();
      await expect(this.saveButton).toBeVisible();
      await expect(this.cancelButton).toBeVisible();
      await expect(this.previewPhone).toBeVisible();
      await expect(this.previewPhoneNumber).toBeVisible();
    });
  }

  async expectOpenedFromList() {
    await test.step('Expect create WhatsApp Template page route', async () => {
      await this.expectUrlContains(/\/whatsapp\/template\/create\b/);
    });
  }

  async setName(value: string) {
    await test.step('Set WhatsApp template create name', async () => {
      await this.nameInput.fill(value);
    });
  }

  async setHeaderText(value: string) {
    await test.step('Set WhatsApp template create header text', async () => {
      await this.headerTextInput.fill(value);
    });
  }

  async setMainText(value: string) {
    await test.step('Set WhatsApp template create main text', async () => {
      await this.mainTextTextarea.fill(value);
    });
  }

  async setFooterText(value: string) {
    await test.step('Set WhatsApp template create footer text', async () => {
      await this.footerTextInput.fill(value);
    });
  }

  async getPreviewHeaderText(): Promise<string> {
    return test.step('Get WhatsApp template preview header text', async () => {
      return (await this.previewMessageHeader.innerText()).trim();
    });
  }

  async getPreviewBodyText(): Promise<string> {
    return test.step('Get WhatsApp template preview body text', async () => {
      return (await this.previewMessageBody.innerText()).trim();
    });
  }

  async expectPreviewMatchesEnteredText(headerText: string, bodyText: string) {
    await test.step('Expect WhatsApp template preview matches entered text', async () => {
      await expect(this.previewMessageHeader).toHaveText(headerText);
      await expect(this.previewMessageBody).toHaveText(bodyText);
    });
  }
}
