import { Locator, expect, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { DashboardPage } from '../DashboardPage';
import { adminBaseUrl} from '../../../config';

export class AdminLoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly alertDanger: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#loginform-username');
    this.password = page.locator('#loginform-password');
    this.submit = page.locator('#submitBtn');
    this.alertDanger = page.locator('div.alert.alert-danger.alert-dismissable');
  }
  // Credentials
  readonly validLogin = process.env.ADMIN_APP_LOGIN!;
  readonly validPassword = process.env.ADMIN_APP_PASSWORD!;

  async open() {
    await this.goto(`${adminBaseUrl}/site/login`);
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.submit).toBeVisible();
  }

  async openStrate() {
    await test.step(`Admin Log In page open`, async () => {
      await this.page.goto(`${adminBaseUrl}/site/login`);
    });
  }

  async fillUsername(value: string) {
    await this.username.fill(value);
  }

  async fillPassword(value: string) {
    await this.password.fill(value);
  }

  async submitForm(): Promise<void> {
    await Promise.all([this.page.waitForLoadState('networkidle'), this.submit.click()]);
  }

  async doubleClickSubmit(): Promise<void> {
    await Promise.all([this.page.waitForLoadState('networkidle'), this.submit.dblclick()]);
  }

  async login(username?: string, password?: string){
    return await test.step(`Admin Log In as ${username}`, async () => {
      const login = username ?? this.validLogin;
      const pass = password ?? this.validPassword;
      await this.fillUsername(login);
      await this.fillPassword(pass);
      await this.submitForm();
      return new DashboardPage(this.page);
    });
  }

  async loginWithDoubleClick(login: string, pass: string): Promise<DashboardPage> {
    await this.fillUsername(login);
    await this.fillPassword(pass);
    await this.doubleClickSubmit();
    return new DashboardPage(this.page);
  }

  async expectAuthError() {
    await expect(this.alertDanger).toBeVisible();
    await expect(this.alertDanger).toContainText('Incorrect username or password.');
    await this.expectUrlContains(/\/site\/login/i);
  }

  async getPasswordType(): Promise<string | null> {
    return await this.password.getAttribute('type');
  }
}
