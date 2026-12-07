import { qase } from 'playwright-qase-reporter';
import { test, expect } from '../../../fixtures/time-fixture';
import { LoginPage } from '../../../pages/cabinet-new/auth/LoginPage';

test.describe('Auth / Login @auth @login', () => {
  let loginPage: LoginPage;
  let validLogin: string;
  let validPassword: string;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    validLogin = process.env.CABINET_APP_LOGIN!;
    validPassword = process.env.CABINET_APP_PASSWORD!;
    await loginPage.open();
  });

  test('GATUM-71 Valid Login @login', async () => {
    qase.id(71);

    const homePage = await loginPage.login(validLogin, validPassword);

    await homePage.expectLoaded();
    await homePage.expectUserLoginEquals(validLogin);
  });

  test('GATUM-72 Invalid Username, Valid Password @login', async () => {
    qase.id(72);
    const invalidUsername = `wrong_${Date.now()}`;

    await loginPage.login(invalidUsername, validPassword);
    await loginPage.expectError(LoginPage.ERR.INCORRECT);
  });

  test('GATUM-73 Valid Username, Invalid Password @login', async () => {
    qase.id(73);
    const invalidPassword = `wrong_${Date.now()}`;

    await loginPage.login(validLogin, invalidPassword);
    await loginPage.expectError(LoginPage.ERR.INCORRECT);
  });

  test('GATUM-74 Empty Username @login', async () => {
    qase.id(74);

    await loginPage.login('', validPassword);
    await loginPage.expectBlankFieldErrors({ username: true });
  });

  test('GATUM-75 Empty Password @login', async () => {
    qase.id(75);

    await loginPage.login(validLogin, '');
    await loginPage.expectBlankFieldErrors({ password: true });
  });

  test('GATUM-76 Empty Username and Password @login', async () => {
    qase.id(76);

    await loginPage.login('', '');
    await loginPage.expectBlankFieldErrors({ password: true });
  });

  test('GATUM-77 SQL Injection Attempt @login', async () => {
    qase.id(77);
    const payload = `' OR '1'='1' -- `;

    await loginPage.login(payload, validPassword);
    await loginPage.expectError(LoginPage.ERR.INCORRECT);
  });

  test('GATUM-78 Password Field Masking @login', async () => {
    qase.id(78);

    const typeAttr = await loginPage.getPasswordType();
    expect(typeAttr).toBe('password');
  });

  test('GATUM-83 Whitespace Handling @login', async () => {
    qase.id(83);
    const paddedLogin = `  ${validLogin}  `;
    const homePage = await loginPage.login(paddedLogin, validPassword);

    await homePage.expectLoaded();
    await homePage.expectUserLoginEquals(validLogin);
  });

  test('GATUM-84 Sign in with doubleclick @login', async () => {
    qase.id(84);

    const home = await loginPage.loginWithDoubleClick(validLogin, validPassword);

    await home.expectLoaded();
    await home.expectUserLoginEquals(validLogin);
  });

  test.skip('GATUM-80 Remember Me Functionality @login', async ({ page, timeTravel }) => {
    qase.id(80);

    await loginPage.setRemember(true);

    const home = await loginPage.login(validLogin, validPassword);
    await home.expectLoaded();
    await home.expectUserLoginEquals(validLogin);
    await expect(page).toHaveURL(/\/home\b/);

    const before = await page.evaluate(() => {
      const raw = localStorage.getItem('authStore');
      return raw ? JSON.parse(raw) : null;
    });
    expect(before?.csrfToken).toBeTruthy();

    await timeTravel(61);

    await home.expectLoaded();
    await home.expectUserLoginEquals(validLogin);
    await expect(page).toHaveURL(/\/home\b/);

    const after = await page.evaluate(() => {
      const raw = localStorage.getItem('authStore');
      return raw ? JSON.parse(raw) : null;
    });
    expect(after?.csrfToken).toBeTruthy();
  });

  test.skip('GATUM-93 Remember Me Disabled @login', async ({ page, timeTravel }) => {
    qase.id(93);

    // 1) Явно выключаем remember
    await loginPage.setRemember(false);

    // 2) Логинимся и убеждаемся, что вошли
    const home = await loginPage.login(validLogin, validPassword);
    await home.expectLoaded();
    await home.expectUserLoginEquals(validLogin);
    await expect(page).toHaveURL(/\/home\b/);

    // 3) Перематываем время на +61 минуту
    await timeTravel(61);

    // 4) Ждём разлогин: либо редирект на /auth/login, либо исчезновение токена + форма логина
    try {
      // если приложение редиректит — этого достаточно
      await page.waitForURL(/\/auth\/login\b/, { timeout: 10_000 });
    } catch {
      // иначе проверяем localStorage и наличие формы логина
      const token = await page.evaluate(() => {
        const raw = localStorage.getItem('authStore');
        if (!raw) return null;
        try {
          return (JSON.parse(raw) || {}).csrfToken;
        } catch {
          return null;
        }
      });
      expect(token, 'csrfToken should expire after ~1h when remember is OFF').toBeFalsy();

      // форма логина видна
      const lp = new LoginPage(page);
      await expect(lp.username).toBeVisible({ timeout: 10_000 });
      await expect(lp.password).toBeVisible({ timeout: 10_000 });
    }
  });
});
