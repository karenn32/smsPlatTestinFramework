import { expect, test, type FrameLocator, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class EmailTemplateFormPage extends BasePage {
  readonly pageTitle: Locator;
  readonly formRoot: Locator;
  readonly nameInput: Locator;
  readonly titleInput: Locator;
  readonly nameError: Locator;
  readonly titleError: Locator;
  readonly editorFrame: FrameLocator;
  readonly addVariableButton: Locator;
  readonly variableRow: Locator;
  readonly variableAliasInput: Locator;
  readonly variableDefaultInput: Locator;
  readonly variableTag: Locator;
  readonly cancelButton: Locator;
  readonly submitButton: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.formRoot = this.getByDataTest('email-template-create-form');
    this.nameInput = this.getByDataTest('email-template-form-name-input').locator(
      '[data-test="input-text"]'
    );
    this.titleInput = this.getByDataTest('email-template-form-title-input').locator(
      '[data-test="input-text"]'
    );
    this.nameError = this.getByDataTest('email-template-form-name-input').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.titleError = this.getByDataTest('email-template-form-title-input').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.editorFrame = page.frameLocator('[data-test="unlayer-editor"] iframe');
    this.addVariableButton = this.getByDataTest('email-template-variables-add-button');
    this.variableRow = this.getByDataTest('email-template-variable-row-0');
    this.variableAliasInput = this.getByDataTest('email-template-variable-name-0').locator(
      '[data-test="input-text"]'
    );
    this.variableDefaultInput = this.getByDataTest('email-template-variable-default-0').locator(
      '[data-test="input-text"]'
    );
    this.variableTag = this.getByDataTest('email-template-variable-chip-0');
    this.cancelButton = this.getByDataTest('email-template-form-cancel-button');
    this.submitButton = this.getByDataTest('email-template-form-submit-button');
    this.toastMessage = this.getByDataTest('flash-alert-0');
  }

  async open() {
    await test.step('Open Create Email Template page', async () => {
      await this.goto(`${webBaseUrl}/email/email-templates/create`);
    });
  }

  async expectLoaded() {
    await this.expectCreateLoaded();
  }

  async expectCreateLoaded() {
    await test.step('Expect Create Email Template page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Create Email Template');
      await expect(this.nameInput).toBeVisible();
      await expect(this.titleInput).toBeVisible();
      await expect(this.addVariableButton).toBeVisible();
      await expect(this.cancelButton).toBeVisible();
      await expect(this.submitButton).toBeVisible();
    });
  }

  async expectEditLoaded() {
    await test.step('Expect Edit Email Template page loaded', async () => {
      await expect(this.pageTitle).toHaveText('Edit Email Template');
      await expect(this.nameInput).toBeVisible();
      await expect(this.titleInput).toBeVisible();
      await expect(this.submitButton).toHaveText('Save');
    });
  }

  async setName(value: string) {
    await test.step(`Set email template name: ${value}`, async () => {
      await this.nameInput.fill(value);
      await expect(this.nameInput).toHaveValue(value);
    });
  }

  async setTitle(value: string) {
    await test.step(`Set email template title: ${value}`, async () => {
      await this.titleInput.fill(value);
      await expect(this.titleInput).toHaveValue(value);
    });
  }

  async expectValues(name: string, title: string) {
    await test.step('Expect email template form values', async () => {
      await expect(this.nameInput).toHaveValue(name);
      await expect(this.titleInput).toHaveValue(title);
    });
  }

  async configureDefaultButton(url: string, text = 'VERIFY YOUR EMAIL') {
    await test.step('Configure email template editor button', async () => {
      const buttonText = this.editorFrame.getByRole('link', {
        name: 'VERIFY YOUR EMAIL',
        exact: true,
      });
      await expect(buttonText).toBeVisible({ timeout: 20_000 });
      await buttonText.dispatchEvent('click');

      const urlInput = this.editorFrame.getByLabel('URL', { exact: true });
      await expect(urlInput).toBeVisible();
      await urlInput.fill(url);
      await expect(urlInput).toHaveValue(url);
      await urlInput.press('Tab');
      await expect(this.editorFrame.getByText('VERIFY YOUR EMAIL', { exact: true })).toBeVisible();

      if (text !== 'VERIFY YOUR EMAIL') {
        const editable = this.editorFrame.locator('[contenteditable="true"]', {
          hasText: 'VERIFY YOUR EMAIL',
        });
        await expect(editable).toBeVisible();
        await editable.fill(text);
        await expect(this.editorFrame.getByText(text, { exact: true })).toBeVisible();
      }
    });
  }

  async addVariable(alias: string, defaultValue: string) {
    await test.step(`Add email template variable: ${alias}`, async () => {
      await this.addVariableButton.click();
      await expect(this.variableRow).toBeVisible();
      await this.variableAliasInput.fill(alias);
      await this.variableDefaultInput.fill(defaultValue);
      await expect(this.variableAliasInput).toHaveValue(alias);
      await expect(this.variableDefaultInput).toHaveValue(defaultValue);
    });
  }

  async expectVariableTag(expected: string) {
    await test.step(`Expect email template variable tag: ${expected}`, async () => {
      await expect(this.variableTag).toHaveText(expected);
    });
  }

  async expectSubmitDisabled() {
    await test.step('Expect email template submit disabled', async () => {
      await expect(this.submitButton).toBeDisabled();
    });
  }

  async clickSubmit() {
    await test.step('Submit email template form', async () => {
      await expect(this.submitButton).toBeEnabled();
      await this.submitButton.click();
    });
  }

  async submitAndExpectList() {
    await test.step('Save email template and return to list', async () => {
      await this.clickSubmit();
      await expect(this.page).toHaveURL(/\/email\/email-templates$/);
    });
  }

  async cancelAndExpectList() {
    await test.step('Cancel email template form', async () => {
      await this.cancelButton.click();
      await expect(this.page).toHaveURL(/\/email\/email-templates$/);
    });
  }

  async expectNameRequiredError() {
    await test.step('Expect email template name required error', async () => {
      await expect(this.nameError).toHaveText('The name field is required.');
    });
  }

  async expectTitleErrorAbsent() {
    await test.step('Expect email template title error absent', async () => {
      await expect(this.titleError).toHaveCount(0);
    });
  }
}
