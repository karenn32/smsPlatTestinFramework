import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class ChangePasswordPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;

  // ====== FORM ROOT ======
  readonly editProfileCard: Locator;
  readonly formTitle: Locator;
  readonly formTitleIcon: Locator;

  // ====== TIMEZONE ======
  readonly timezoneFloatLabel: Locator;
  readonly timezoneSelect: Locator;
  readonly timezoneInput: Locator;
  readonly timezoneLabel: Locator;

  // ====== INPUTS ======
  readonly companyNameInput: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly billingEmailInput: Locator;
  readonly smallBalanceInput: Locator;
  readonly puEmailInput: Locator;

  // ====== VALIDATION ERRORS ======
  readonly nameError: Locator;
  readonly emailError: Locator;
  readonly phoneError: Locator;
  readonly smallBalanceError: Locator;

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

    this.editProfileCard = this.getByDataTest('edit-profile-page-card');
    this.formTitle = this.getByDataTest('title');
    this.formTitleIcon = this.getByDataTest('title-icon');

    this.timezoneFloatLabel = this.getByDataTest('timezone-float-label');
    this.timezoneSelect = this.getByDataTest('timezone-select');
    this.timezoneInput = this.getByDataTest('timezone-input');
    this.timezoneLabel = this.getByDataTest('timezone-label');

    this.companyNameInput = this.getByDataTest('company-name-input');
    this.nameInput = this.getByDataTest('name-input');
    this.emailInput = this.getByDataTest('email-input');
    this.phoneInput = this.getByDataTest('phone-input');
    this.billingEmailInput = this.getByDataTest('billing-email-input');
    this.smallBalanceInput = this.getByDataTest('small-balance-input');
    this.puEmailInput = this.getByDataTest('pu-email-input');

    this.nameError = this.getByDataTest('name-error');
    this.emailError = this.getByDataTest('email-error');
    this.phoneError = this.getByDataTest('phone-error');
    this.smallBalanceError = this.getByDataTest('small-balance-error');

    this.saveButton = this.getByDataTest('button-save');
    this.cancelButton = this.getByDataTest('button-cancel');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/setting/profile/change-password`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/profile\/change-password\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toBeVisible();
    await expect(this.editProfileCard).toBeVisible();
    await expect(this.timezoneSelect).toBeVisible();
    await expect(this.companyNameInput).toBeVisible();
    await expect(this.nameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.phoneInput).toBeVisible();
    await expect(this.billingEmailInput).toBeVisible();
    await expect(this.smallBalanceInput).toBeVisible();
    await expect(this.puEmailInput).toBeVisible();
    await expect(this.saveButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  async selectTimezone(optionText: string) {
    await this.timezoneInput.click();
    const option = this.page.locator('[role="option"]', { hasText: optionText }).first();
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  async fillCompanyName(value: string) {
    await this.companyNameInput.fill(value);
  }

  async fillName(value: string) {
    await this.nameInput.fill(value);
  }

  async fillEmail(value: string) {
    await this.emailInput.fill(value);
  }

  async fillPhone(value: string) {
    await this.phoneInput.fill(value);
  }

  async fillBillingEmail(value: string) {
    await this.billingEmailInput.fill(value);
  }

  async fillSmallBalance(value: string) {
    await this.smallBalanceInput.fill(value);
  }

  async fillPriceUpdatesEmail(value: string) {
    await this.puEmailInput.fill(value);
  }

  async getCompanyName() {
    return this.companyNameInput.inputValue();
  }

  async getName() {
    return this.nameInput.inputValue();
  }

  async getEmail() {
    return this.emailInput.inputValue();
  }

  async getPhone() {
    return this.phoneInput.inputValue();
  }

  async getBillingEmail() {
    return this.billingEmailInput.inputValue();
  }

  async getSmallBalance() {
    return this.smallBalanceInput.inputValue();
  }

  async getPriceUpdatesEmail() {
    return this.puEmailInput.inputValue();
  }

  async expectNameErrorText(text: string) {
    await expect(this.nameError).toHaveText(text);
  }

  async expectEmailErrorText(text: string) {
    await expect(this.emailError).toHaveText(text);
  }

  async expectPhoneErrorText(text: string) {
    await expect(this.phoneError).toHaveText(text);
  }

  async expectSmallBalanceErrorText(text: string) {
    await expect(this.smallBalanceError).toHaveText(text);
  }

  async clickSave() {
    await this.saveButton.click();
    await this.waitIdle();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }
}
