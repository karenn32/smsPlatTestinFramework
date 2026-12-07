import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class TemplateCreatePage extends BasePage {
  readonly nameInput: Locator;
  readonly messageTextarea: Locator;

  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  readonly variablesHeader: Locator;
  readonly variablesContent: Locator;

  readonly encodingBadge: Locator;
  readonly smsPartsBadge: Locator;
  readonly charsUsedBadge: Locator;
  readonly charsInSmsBadge: Locator;

  readonly nameError: Locator;
  readonly messageError: Locator;

  constructor(page: Page) {
    super(page);

    this.nameInput = this.getByDataTest('template-form-name-input').locator(
      '[data-test="input-text"]'
    );
    this.messageTextarea = this.getByDataTest('template-form-message-textarea').locator(
      '[data-test="textarea-input"]'
    );

    this.saveButton = this.getByDataTest('template-form-save-button');
    this.cancelButton = this.getByDataTest('template-form-cancel-button');

    this.variablesHeader = this.getByDataTest('accordion-header-variables');
    this.variablesContent = this.getByDataTest('accordion-content-variables');

    this.encodingBadge = this.getByDataTest('template-form-encoding-badge');
    this.smsPartsBadge = this.getByDataTest('template-form-sms-parts-badge');
    this.charsUsedBadge = this.getByDataTest('template-form-chars-used-badge');
    this.charsInSmsBadge = this.getByDataTest('template-form-chars-in-sms-badge');

    this.nameError = this.getByDataTest('template-form-name-input').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.messageError = this.getByDataTest('template-form-message-textarea').locator(
      '[data-test="input-layout-error-message-0"]'
    );
  }

  async open() {
    await this.page.goto(`${webBaseUrl}/sms/template/create`);
  }

  async expectLoaded() {
    await expect(this.nameInput).toBeVisible();
    await expect(this.messageTextarea).toBeVisible();
    await expect(this.saveButton).toBeVisible();
  }

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async fillMessage(message: string) {
    await this.messageTextarea.fill(message);
  }

  async appendToMessage(text: string) {
    await this.messageTextarea.press('End');
    await this.messageTextarea.type(text);
  }

  async getMessageValue(): Promise<string> {
    return this.messageTextarea.inputValue();
  }

  async clickSave() {
    await this.saveButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async createTemplate(name: string, message: string) {
    await this.fillName(name);
    await this.fillMessage(message);
    await this.clickSave();
  }

  // ========= VARIABLES (как в Compose) =========

  async expandVariablesAccordion() {
    await this.variablesHeader.waitFor({ state: 'visible' });

    const expanded = await this.variablesHeader.getAttribute('aria-expanded');
    if (expanded !== 'true') {
      await this.variablesHeader.scrollIntoViewIfNeeded();
      await this.variablesHeader.click();
      await expect(this.variablesContent).toBeVisible();
      await expect(this.variablesContent).toHaveAttribute('data-p-active', 'true');
    }
  }

  async selectVariablesByNames(names: string[]) {
    await this.expandVariablesAccordion();
    const container = this.page.locator('[data-test="accordion-content-variables"]');

    for (const name of names) {
      const variableButton = container.locator('[data-test="accordion-button-variable"]', {
        hasText: name,
      });
      await expect(variableButton).toBeVisible();
      await variableButton.click();
    }
  }

  // ========= ERROR HELPERS =========

  async expectNameError(message: string) {
    await expect(this.nameError).toBeVisible();
    await expect(this.nameError).toHaveText(message);
  }

  async expectMessageError(message: string) {
    await expect(this.messageError).toBeVisible();
    await expect(this.messageError).toHaveText(message);
  }

  async expectNoNameError() {
    await expect(this.nameError).toHaveCount(0);
  }

  async expectNoMessageError() {
    await expect(this.messageError).toHaveCount(0);
  }
}
