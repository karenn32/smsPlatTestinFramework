import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class CreateSubAccountPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;

  // ====== FORM ======
  readonly formCard: Locator;

  // ====== INPUTS ======
  readonly loginInput: Locator;
  readonly passwordInput: Locator;
  readonly nameInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly companyInput: Locator;

  // ====== VALIDATION ERRORS ======
  readonly loginError: Locator;
  readonly passwordError: Locator;
  readonly nameError: Locator;
  readonly phoneError: Locator;
  readonly emailError: Locator;

  // ====== ACTIONS ======
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  // ====== FOOTER ======
  readonly footer: Locator;
  readonly version: Locator;

  constructor(page: Page) {
    super(page);

    this.layoutMain = this.getByDataTest('layout-main');
    this.generalData = this.getByDataTest('general-data');
    this.contentRoot = this.getByDataTest('content');

    this.breadcrumbs = this.getByDataTest('breadcrumbs');
    this.titleSection = this.getByDataTest('title-section');
    this.pageTitle = this.getByDataTest('page-title');

    this.formCard = this.getByDataTest('subaccount-form-card');

    this.loginInput = this.getByDataTest('input-login').locator('[data-test="input-text"]');
    this.passwordInput = this.getByDataTest('input-password').locator('[data-test="input-text"]');
    this.nameInput = this.getByDataTest('input-name').locator('[data-test="input-text"]');
    this.phoneInput = this.getByDataTest('input-phone').locator('[data-test="input-text"]');
    this.emailInput = this.getByDataTest('input-email').locator('[data-test="input-text"]');
    this.companyInput = this.getByDataTest('input-company').locator('[data-test="input-text"]');

    this.loginError = this.getByDataTest('input-login').locator(
      '[data-test="input-layout-error-message"]'
    );
    this.passwordError = this.getByDataTest('input-password').locator(
      '[data-test="input-layout-error-message"]'
    );
    this.nameError = this.getByDataTest('input-name').locator(
      '[data-test="input-layout-error-message"]'
    );
    this.phoneError = this.getByDataTest('input-phone').locator(
      '[data-test="input-layout-error-message"]'
    );
    this.emailError = this.getByDataTest('input-email').locator(
      '[data-test="input-layout-error-message"]'
    );

    this.saveButton = this.getByDataTest('button-save');
    this.cancelButton = this.getByDataTest('button-cancel');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/setting/sub-account/create`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/sub-account\/create\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toBeVisible();
    await expect(this.formCard).toBeVisible();
    await expect(this.loginInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.nameInput).toBeVisible();
    await expect(this.phoneInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.companyInput).toBeVisible();
    await expect(this.saveButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  async fillLogin(value: string) {
    await this.loginInput.fill(value);
  }

  async fillPassword(value: string) {
    await this.passwordInput.fill(value);
  }

  async fillName(value: string) {
    await this.nameInput.fill(value);
  }

  async fillPhone(value: string) {
    await this.phoneInput.fill(value);
  }

  async fillEmail(value: string) {
    await this.emailInput.fill(value);
  }

  async fillCompany(value: string) {
    await this.companyInput.fill(value);
  }

  async clickSave() {
    await this.saveButton.click();
    await this.waitIdle();
  }

  async clickCancel() {
    await this.cancelButton.click();
    await this.page.waitForURL(/\/setting\/sub-account\b/, { timeout: 15_000 });
  }

  async expectLoginErrorText(text: string) {
    await expect(this.loginError).toHaveText(text);
  }

  async expectPasswordErrorText(text: string) {
    await expect(this.passwordError).toHaveText(text);
  }

  async expectNameErrorText(text: string) {
    await expect(this.nameError).toHaveText(text);
  }

  async expectPhoneErrorText(text: string) {
    await expect(this.phoneError).toHaveText(text);
  }

  async expectEmailErrorText(text: string) {
    await expect(this.emailError).toHaveText(text);
  }

  async expectLoginErrorHidden() {
    await expect(this.loginError).toHaveCount(0);
  }

  async expectPasswordErrorHidden() {
    await expect(this.passwordError).toHaveCount(0);
  }
}
