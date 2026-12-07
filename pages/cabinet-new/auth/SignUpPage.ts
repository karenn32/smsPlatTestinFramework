import { Locator, expect, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { LoginPage } from './LoginPage';
import { webBaseUrl } from '../../../config';

export class SignUpPage extends BasePage {
  static readonly ERR = {
    USERNAME_BLANK: 'Username is required',
    USERNAME_INVALID: 'Username may only contain Latin letters, numbers, hyphens, underscores and dots',
    EMAIL_BLANK: 'Email is required',
    EMAIL_INVALID: 'Email is invalid.',
    PASSWORD_BLANK: 'Password is required',
    REPEAT_PASSWORD_BLANK: 'Repeat password is required',
    PASSWORD_MISMATCH: 'Passwords do not match',
    NAME_BLANK: 'Name is required',
  } as const;

  readonly username: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly repeatPassword: Locator;
  readonly name: Locator;
  readonly company: Locator;
  readonly phone: Locator;
  readonly teams: Locator;
  readonly policyAgree: Locator;
  readonly submitBtn: Locator;
  readonly passwordToggle: Locator;
  readonly repeatPasswordToggle: Locator;
  readonly termsLink: Locator;
  readonly loginRedirect: Locator;

  readonly errorUsernameLine: Locator;
  readonly errorEmailLine: Locator;
  readonly errorPasswordLine: Locator;
  readonly errorRepeatPasswordLine: Locator;
  readonly errorNameLine: Locator;

  constructor(page: Page) {
    super(page);
    this.username = this.getByDataTest('username-field');
    this.email = this.getByDataTest('email-field');
    this.password = this.getByDataTest('password-field');
    this.repeatPassword = this.getByDataTest('repeat-password-field');
    this.name = this.getByDataTest('name-field');
    this.company = this.getByDataTest('company-field');
    this.phone = this.page.locator('.vti__phone');
    this.teams = this.getByDataTest('teams-field');
    this.policyAgree = this.getByDataTest('checkbox-field');
    this.submitBtn = this.getByDataTest('register-button');
    this.passwordToggle = this.getByDataTest('password-toggle');
    this.repeatPasswordToggle = this.getByDataTest('repeat-password-toggle');
    this.termsLink = this.getByDataTest('terms-link');
    this.loginRedirect = this.getByDataTest('login-text');
    this.loginRedirect = this.page.getByText('Log in').first();

    this.errorUsernameLine = this.getByDataTest('username-input').locator('span.text-red-500');
    this.errorEmailLine = this.getByDataTest('email-input').locator('span.text-red-500');
    this.errorPasswordLine = this.getByDataTest('password-input').locator('span.text-red-500');
    this.errorRepeatPasswordLine = this.getByDataTest('repeat-password-input').locator('span.text-red-500');
    this.errorNameLine = this.getByDataTest('name-field').locator('span.text-red-500');
  }

  async open() {
    await this.goto(`${webBaseUrl}/auth/register`);
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.submitBtn).toBeVisible();
    await expect(this.submitBtn).toBeEnabled({ timeout: 15_000 });
  }

  async expectLoaded() {
    await expect(this.username).toBeVisible();
    await expect(this.email).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.repeatPassword).toBeVisible();
    await expect(this.name).toBeVisible();
    await expect(this.submitBtn).toBeVisible();
    await this.expectUrlContains(/\/auth\/register/i);
  }

  async submit() {
    // await this.submitBtn.click();
    await this.submitBtn.dblclick();
  }

  async fillForm(fields: {
    username?: string;
    email?: string;
    password?: string;
    repeatPassword?: string;
    name?: string;
    company?: string;
    phone?: string;
    teams?: string;
  }) {
    if (fields.username !== undefined) await this.username.fill(fields.username);
    if (fields.email !== undefined) await this.email.fill(fields.email);
    if (fields.password !== undefined) await this.password.fill(fields.password);
    if (fields.repeatPassword !== undefined) await this.repeatPassword.fill(fields.repeatPassword);
    if (fields.name !== undefined) await this.name.fill(fields.name);
    if (fields.company !== undefined) await this.company.fill(fields.company);
    if (fields.phone !== undefined) await this.phone.fill(fields.phone);
    if (fields.teams !== undefined) await this.teams.fill(fields.teams);
  }

  async signUp(userName: string, password: string){
    await this.fillForm({
      username: userName,
      email: `serhii.nesterov@sempico.solutions`,
      password,
      repeatPassword: password,
      name: 'Test User',
      company: 'My Company',
      phone: '1234567890',
    });
    await this.policyAgree.check();
    await this.submit();
    return new LoginPage(this.page);
  }

  async expectBlankFieldErrors(options: {
    username?: boolean;
    email?: boolean;
    password?: boolean;
    repeatPassword?: boolean;
    name?: boolean;
  }) {
    if (options.username) {
      await expect(this.errorUsernameLine.filter({ hasText: SignUpPage.ERR.USERNAME_BLANK })).toBeVisible();
    }
    if (options.email) {
      await expect(this.errorEmailLine.filter({ hasText: SignUpPage.ERR.EMAIL_BLANK })).toBeVisible();
    }
    if (options.password) {
      await expect(this.errorPasswordLine.filter({ hasText: SignUpPage.ERR.PASSWORD_BLANK })).toBeVisible();
    }
    if (options.repeatPassword) {
      await expect(this.errorRepeatPasswordLine.filter({ hasText: SignUpPage.ERR.REPEAT_PASSWORD_BLANK })).toBeVisible();
    }
    if (options.name) {
      await expect(this.page.getByText('Name is required').nth(1)).toBeVisible();
    }
    await this.expectUrlContains(/\/auth\/register/i);
  }

  async expectInvalidFieldErrors(options: {
    username?: boolean;
    passwordMismatch?: boolean;
  }) {
    if (options.username) {
      await expect(this.errorUsernameLine.filter({ hasText: SignUpPage.ERR.USERNAME_INVALID })).toBeVisible();
    }
    if (options.passwordMismatch) {
      await expect(this.errorRepeatPasswordLine.filter({ hasText: SignUpPage.ERR.PASSWORD_MISMATCH })).toBeVisible();
    }
    await this.expectUrlContains(/\/auth\/register/i);
  }

  async getPasswordType(): Promise<string | null> {
    return this.password.getAttribute('type');
  }

  async getRepeatPasswordType(): Promise<string | null> {
    return this.repeatPassword.getAttribute('type');
  }
}
