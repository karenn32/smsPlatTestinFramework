import { test, expect } from '../../../fixtures/time-fixture';
import { SignUpPage } from '../../../pages/cabinet-new/auth/SignUpPage';
import { AdminLoginPage } from '../../../pages/admin/auth/AdminLoginPage';

test.describe('Auth / Sign Up @signup', () => {
  let signUpPage: SignUpPage;

  test.beforeEach(async ({ page }) => {
    signUpPage = new SignUpPage(page);
    await signUpPage.open();
  });

  test('Verify sign up page is loaded', async () => {
    await signUpPage.expectLoaded();
  });

  // test.describe('Validation - blank fields', () => {
    test('Verify all required fields show error on empty submit', async () => {
      await signUpPage.submit();

      await signUpPage.expectBlankFieldErrors({
        username: true,
        email: true,
        password: true,
        repeatPassword: true,
        name: true,
      });
    });

    test('Verify blank username shows required error', async () => {
      await signUpPage.submit();

      await signUpPage.expectBlankFieldErrors({ username: true });
    });

    test('Verify blank email shows required error', async () => {
      await signUpPage.submit();

      await signUpPage.expectBlankFieldErrors({ email: true });
    });

    test('Verify blank password shows required error', async () => {
      await signUpPage.submit();

      await signUpPage.expectBlankFieldErrors({ password: true });
    });

    test('Verify blank repeat password shows required error', async () => {
      await signUpPage.submit();

      await signUpPage.expectBlankFieldErrors({ repeatPassword: true });
    });

    test('Verify blank name shows required error', async () => {
      await signUpPage.submit();

      await signUpPage.expectBlankFieldErrors({ name: true });
    });
  // });

  // test.describe('Validation - invalid values', () => {
    test('Verify invalid username format shows error', async () => {
      await signUpPage.fillForm({ username: 'bad user!@#' });
      await signUpPage.submit();

      await signUpPage.expectInvalidFieldErrors({ username: true });
    });

    test('Verify mismatched passwords shows error', async () => {
      await signUpPage.fillForm({
        password: 'Password123!',
        repeatPassword: 'Different123!',
      });
      await signUpPage.submit();

      await signUpPage.expectInvalidFieldErrors({ passwordMismatch: true });
    });
  // });

  // test.describe('Password visibility toggle', () => {
    test('Verify password field is masked by default', async () => {
      expect(await signUpPage.getPasswordType()).toBe('password');
    });

    test('Verify password toggle reveals password', async () => {
      await signUpPage.passwordToggle.click();

      expect(await signUpPage.getPasswordType()).toBe('text');
    });

    test('Verify repeat password field is masked by default', async () => {
      expect(await signUpPage.getRepeatPasswordType()).toBe('password');
    });

    test('Verify repeat password toggle reveals password', async () => {
      await signUpPage.repeatPasswordToggle.click();

      expect(await signUpPage.getRepeatPasswordType()).toBe('text');
    });
  // });

  // test.describe('Navigation links', () => {
    test('Verify login redirect link navigates to login page', async () => {
      await signUpPage.loginRedirect.click();
      await signUpPage.expectUrlContains(/\/login\b/);
    });

    test('Verify terms link is present', async () => {
      await expect(signUpPage.termsLink).toBeVisible();
    });
  // });

  test('Verify successful sign up redirects to login page @smoke', async ({page}) => {
    const userName = `testuser${Date.now()}`;
    const password = 'Password123!';

    const loginPage = await signUpPage.signUp(userName, password);
    const homePage = await loginPage.login(userName, password);
    await homePage.expectLoaded();

    await homePage.expectUserLoginEquals(userName);

    const adminLoginPage = new AdminLoginPage(page);
    await adminLoginPage.openStrate();
    const dashboardPage = await adminLoginPage.login();
    await dashboardPage.searchUser(userName)
    const clientPage = await dashboardPage.openUserDetails(userName)
    await clientPage.clickOnDeleteBtn()
  });
});

