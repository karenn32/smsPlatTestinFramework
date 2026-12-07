import { test } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';
import { AdminLoginPage } from '../../../pages/admin/auth/AdminLoginPage';

test.describe('Admin / Auth / Login', () => {
  let loginPage: AdminLoginPage;
  let validLogin: string;
  let validPassword: string;

  test.beforeEach(async ({ page }) => {
    loginPage = new AdminLoginPage(page);
    validLogin = process.env.ADMIN_APP_LOGIN!;
    validPassword = process.env.ADMIN_APP_PASSWORD!;
    await loginPage.open();
  });

  test('GATUM-16 Valid Login', async () => {
    qase.id(16);

    const dashboardPage = await loginPage.login(validLogin, validPassword);

    await dashboardPage.expectLoaded();
    await dashboardPage.expectUserNameEquals(validLogin);
    await dashboardPage.expectHasDefaultRoles();
    await loginPage.expectUrlNotContains(/\/site\/login/i);
  });

  test('GATUM-17 Invalid Username, Valid Password', async () => {
    qase.id(17);
    const invalidUsername = `wrong_${Date.now()}`;

    await loginPage.login(invalidUsername, validPassword);
    await loginPage.expectAuthError();
  });

  test('GATUM-18 Valid Username, Invalid Password', async () => {
    qase.id(18);
    const invalidPassword = `wrong_${Date.now()}`;

    await loginPage.login(validLogin, invalidPassword);
    await loginPage.expectAuthError();
  });

  test('GATUM-19 Empty Username', async () => {
    qase.id(19);

    await loginPage.login('', validPassword);
    await loginPage.expectAuthError();
  });

  test('GATUM-20 Empty Password @admin', async () => {
    qase.id(20);

    await loginPage.login(validLogin, '');
    await loginPage.expectAuthError();
  });

  test('GATUM-21 Empty Username and Password', async () => {
    qase.id(21);

    await loginPage.login('', '');
    await loginPage.expectAuthError();
  });

  test('GATUM-23 SQL Injection Attempt', async () => {
    qase.id(23);
    const payload = `' OR '1'='1' -- `;

    await loginPage.login(payload, validPassword);
    await loginPage.expectAuthError();
  });

  test('GATUM-24 Password Field Masking', async () => {
    qase.id(24);

    const typeAttr = await loginPage.getPasswordType();
    if (typeAttr !== 'password') {
      throw new Error(`Password input type expected "password", got "${typeAttr}"`);
    }
  });

  test.skip('GATUM-29 Whitespace Handling', async () => {
    qase.id(29);
    const paddedLogin = `  ${validLogin}  `;

    const dashboard = await loginPage.login(paddedLogin, validPassword);

    await dashboard.expectLoaded();
    await dashboard.expectUserNameEquals(validLogin);
  });

  test('GATUM-30 Sign in with doubleclick', async () => {
    qase.id(30);

    const dashboard = await loginPage.loginWithDoubleClick(validLogin, validPassword);

    await dashboard.expectLoaded();
    await dashboard.expectUserNameEquals(validLogin);
  });
});
