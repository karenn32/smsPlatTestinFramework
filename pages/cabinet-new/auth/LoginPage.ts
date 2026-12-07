import { Locator, expect, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { HomePage } from '../HomePage';
import { webBaseUrl } from '../../../config';

export class LoginPage extends BasePage {
  // ---- error messages ----
  static readonly ERR = {
    INCORRECT: 'Invalid credentials.',
    INVALID_USERNAME: 'Username is invalid.',
    USERNAME_BLANK: 'Username is required',
    PASSWORD_BLANK: 'Password is required',
  } as const;

  // ---- credentials ----
  readonly validLogin = process.env.CABINET_APP_LOGIN!;
  private readonly validPassword = process.env.CABINET_APP_PASSWORD!;

  readonly username: Locator;
  readonly password: Locator;
  readonly submitBtn: Locator;
  readonly remember: Locator;
  readonly errorUsernameLine: Locator;
  readonly errorPasswordLine: Locator;

  constructor(page: Page) {
    super(page);
    this.username = this.getByDataTest('username-field');
    this.password = this.getByDataTest('password-field');
    this.submitBtn = this.getByDataTest('login-button');
    this.remember = this.getByDataTest('checkbox-field');
    this.errorUsernameLine = this.getByDataTest('username-input').locator('span.text-red-500');
    this.errorPasswordLine = this.getByDataTest('password-input').locator('span.text-red-500');
  }

//   await test.step(`Create page entry with slug: ${slug}`, async () => {
// });

  async open() {
    await test.step(`Cabinet Log In page open`, async () => {
      await this.goto(`${webBaseUrl}/auth/login`);
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.waitForLoadState('networkidle');
      await this.verifyIsOpen()
    });
  }

  async verifyIsOpen() {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.submitBtn).toBeVisible();
    await expect(this.submitBtn).toBeEnabled({ timeout: 15_000 });
  }

  private async fillCredentials(login: string, pass: string) {
    await this.username.fill(login);
    await this.password.fill(pass);
  }

  private async submitWith({ doubleClick = false }: { doubleClick?: boolean } = {}) {
    await Promise.all([doubleClick ? this.submitBtn.dblclick() : this.submitBtn.click()]);
  }

  async login(username?: string, password?: string): Promise<HomePage> {
    return await test.step(`Log in`, async () => {
      const login = username ?? this.validLogin;
      const pass = password ?? this.validPassword;

      await this.page.waitForURL(/\/login\b/, { timeout: 30_000 });
      await expect(this.username).toBeEnabled()
      await expect(this.password).toBeEnabled()

      await this.fillCredentials(login, pass);
      await this.submitWith();
      const home = new HomePage(this.page);
      return home;
    });
  }

  async loginWithDoubleClick(username: string, password: string): Promise<HomePage> {
    await this.fillCredentials(username, password);
    await this.submitWith({ doubleClick: true });
    const home = new HomePage(this.page);
    await home.expectLoaded();
    return home;
  }

  async expectError(message: keyof typeof LoginPage.ERR | string) {
    const expected =
      typeof message === 'string' && message in LoginPage.ERR
        ? LoginPage.ERR[message as keyof typeof LoginPage.ERR]
        : typeof message === 'string'
        ? message
        : LoginPage.ERR[message];

    await expect(this.errorUsernameLine).toBeVisible();
    await this.expectUrlContains(/\/auth\/login(\/.*)?/i);
  }

  async expectBlankFieldErrors(options: { username?: boolean; password?: boolean }) {
    if (options.username) {
      await expect(
        this.errorUsernameLine.filter({ hasText: LoginPage.ERR.USERNAME_BLANK })
      ).toBeVisible();
    }
    if (options.password) {
      await expect(
        this.errorPasswordLine.filter({ hasText: LoginPage.ERR.PASSWORD_BLANK })
      ).toBeVisible();
    }
    await this.expectUrlContains(/\/auth\/login/i);
  }

  async getPasswordType(): Promise<string | null> {
    return this.password.getAttribute('type');
  }

  async setRemember(on: boolean) {
    if (on) await this.remember.check();
    else await this.remember.uncheck();
    await expect(this.remember).toBeChecked({ checked: on });
  }
}
