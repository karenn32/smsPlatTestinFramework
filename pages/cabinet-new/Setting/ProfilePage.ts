import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class ProfilePage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;
  readonly helpPopover: Locator;
  readonly helpPopoverButton: Locator;

  // ====== CARD ======
  readonly profileCard: Locator;
  readonly profileTable: Locator;
  readonly profileTableBody: Locator;

  // ====== ROW LABELS ======
  readonly firstAndLastNameLabel: Locator;
  readonly timezoneLabel: Locator;
  readonly mobilePhoneLabel: Locator;
  readonly emailNotificationsLabel: Locator;
  readonly emailPriceUpdatesLabel: Locator;
  readonly emailBillingLabel: Locator;
  readonly companyLabel: Locator;
  readonly twoFALabel: Locator;

  // ====== PROFILE VALUES ======
  readonly firstAndLastNameValue: Locator;
  readonly timezoneValue: Locator;
  readonly mobilePhoneValue: Locator;
  readonly emailNotificationsValue: Locator;
  readonly emailPriceUpdatesValue: Locator;
  readonly emailBillingValue: Locator;
  readonly companyValue: Locator;

  // ====== ACTIONS ======
  readonly enable2FAButton: Locator;
  readonly editButton: Locator;
  readonly changePasswordButton: Locator;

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
    this.helpPopover = this.getByDataTest('page-help-popover-profile');
    this.helpPopoverButton = this.getByDataTest('page-help-popover-button');

    this.profileCard = this.getByDataTest('profile-page-card');
    this.profileTable = this.getByDataTest('profile-page-table');
    this.profileTableBody = this.getByDataTest('view-table-body');

    this.firstAndLastNameLabel = this.getByDataTest('view-table-label-name');
    this.timezoneLabel = this.getByDataTest('view-table-label-timezone');
    this.mobilePhoneLabel = this.getByDataTest('view-table-label-phone');
    this.emailNotificationsLabel = this.getByDataTest('view-table-label-e_mail');
    this.emailPriceUpdatesLabel = this.getByDataTest('view-table-label-e_mail_pu');
    this.emailBillingLabel = this.getByDataTest('view-table-label-e_mail_billing');
    this.companyLabel = this.getByDataTest('view-table-label-company_name');
    this.twoFALabel = this.getByDataTest('view-table-label-two_factor_auth');

    this.firstAndLastNameValue = this.getByDataTest('view-table-value-name');
    this.timezoneValue = this.getByDataTest('view-table-value-timezone');
    this.mobilePhoneValue = this.getByDataTest('view-table-value-phone');
    this.emailNotificationsValue = this.getByDataTest('view-table-value-e_mail');
    this.emailPriceUpdatesValue = this.getByDataTest('view-table-value-e_mail_pu');
    this.emailBillingValue = this.getByDataTest('view-table-value-e_mail_billing');
    this.companyValue = this.getByDataTest('view-table-value-company_name');

    this.enable2FAButton = this.getByDataTest('enable-2fa-button');
    this.editButton = this.getByDataTest('edit-button');
    this.changePasswordButton = this.getByDataTest('change-password-button');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/setting/profile`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/profile\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Profile');
    await expect(this.profileCard).toBeVisible();
    await expect(this.profileTable).toBeVisible();
    await expect(this.editButton).toBeVisible();
    await expect(this.changePasswordButton).toBeVisible();
  }

  async expectLoadedSubaccount() {
    await this.page.waitForURL(/\/setting\/profile\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Profile');
    await expect(this.profileCard).toBeVisible();
    await expect(this.profileTable).toBeVisible();
    await expect(this.editButton).not.toBeVisible();
    await expect(this.changePasswordButton).toBeVisible();
  }

  async expectLoadedForSubaccount() {
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Profile');
    await expect(this.profileCard).toBeVisible();
  }

  async expectProfileFieldsVisible() {
    await expect(this.firstAndLastNameValue).toBeVisible();
    await expect(this.timezoneValue).toBeVisible();
    await expect(this.mobilePhoneValue).toBeVisible();
    await expect(this.emailNotificationsValue).toBeVisible();
    await expect(this.emailPriceUpdatesValue).toBeVisible();
    await expect(this.emailBillingValue).toBeVisible();
    await expect(this.companyValue).toBeVisible();
  }

  async getFullName() {
    return (await this.firstAndLastNameValue.innerText()).trim();
  }

  async getTimezone() {
    return (await this.timezoneValue.innerText()).trim();
  }

  async getMobilePhone() {
    return (await this.mobilePhoneValue.innerText()).trim();
  }

  async getEmailForNotifications() {
    return (await this.emailNotificationsValue.innerText()).trim();
  }

  async getEmailForPriceUpdates() {
    return (await this.emailPriceUpdatesValue.innerText()).trim();
  }

  async getEmailForBilling() {
    return (await this.emailBillingValue.innerText()).trim();
  }

  async getCompany() {
    return (await this.companyValue.innerText()).trim();
  }

  async expectTableLabels() {
    await expect(this.firstAndLastNameLabel).toHaveText('Full Name');
    await expect(this.timezoneLabel).toHaveText('Timezone');
    await expect(this.mobilePhoneLabel).toHaveText('Mobile phone');
    await expect(this.emailNotificationsLabel).toHaveText('Email for notifications');
    await expect(this.emailPriceUpdatesLabel).toHaveText('Email for price updates');
    await expect(this.emailBillingLabel).toHaveText('Email for billing');
    await expect(this.companyLabel).toHaveText('Company');
    await expect(this.twoFALabel).toHaveText('2FA');
  }

  async clickEnable2FA() {
    await this.enable2FAButton.click();
  }

  async clickEdit() {
    await this.editButton.click();
  }

  async clickChangePassword() {
    await this.changePasswordButton.click();
  }
}
