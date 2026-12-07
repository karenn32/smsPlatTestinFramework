import { test, expect } from '../../../fixtures/marketplace-fixtures';
import { request } from '@playwright/test';
import { getBearerToken } from '../../../src/api/client';
import { getApplicationList, deleteInstalled } from '../../../src/api/marketplace';
import { loginViaApiAndSetCookies } from '../../../fixtures/utils/auth';
import { env } from '../../../fixtures/utils/env';
import { AllApplicationsPage } from '../../../pages/cabinet-new/Setting/AllApplicationsPage';
import { CreateInstalledAppPage } from '../../../pages/cabinet-new/Setting/CreateInstalledAppPage';
import { InstalledAppsPage } from '../../../pages/cabinet-new/Setting/InstalledAppsPage';
import { ViewInstalledAppPage } from '../../../pages/cabinet-new/Setting/ViewInstalledAppPage';
import { EditInstalledAppPage } from '../../../pages/cabinet-new/Setting/EditInstalledAppPage';

test.describe.serial('Setting / Marketplace @settings @marketplace', () => {
  let targetAppId: number;
  let installedId = 0;
  let option1Value: string;

  test.beforeAll(async ({ cabinetRequest, cabinetToken }) => {
    const apps = await getApplicationList(cabinetRequest, cabinetToken);
    const target = apps.models.find((a) => !a.is_installed);
    if (!target) throw new Error('No non-installed apps available for testing');
    targetAppId = target.id_app;
  });

  test.afterAll(async () => {
    if (!installedId) return;
    const token = await getBearerToken(env('CABINET_APP_LOGIN'), env('CABINET_APP_PASSWORD'));
    const ctx = await request.newContext();
    try {
      await deleteInstalled(ctx, token, installedId);
    } catch {
      // already deleted by the delete test
    } finally {
      await ctx.dispose();
    }
  });

  test.describe('Install', () => {
    test('Save without status shows validation error', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const allAppsPage = new AllApplicationsPage(page);
      const createPage = new CreateInstalledAppPage(page);

      await allAppsPage.open();
      await allAppsPage.expectLoaded();
      await allAppsPage.clickInstallForApp(targetAppId);
      await createPage.expectLoaded();

      await createPage.clickSave();

      await expect(page.getByText('The status field is required.')).toBeVisible({ timeout: 5_000 });
    });

    test('Cancel navigates back to All Applications list', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const allAppsPage = new AllApplicationsPage(page);
      const createPage = new CreateInstalledAppPage(page);

      await allAppsPage.open();
      await allAppsPage.expectLoaded();
      await allAppsPage.clickInstallForApp(targetAppId);
      await createPage.expectLoaded();

      await createPage.clickCancel();

      await page.waitForURL(/\/setting\/market-place\/applications\b/, { timeout: 15_000 });
    });

    test('Install app with Enable status and Option 1 filled', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const allAppsPage = new AllApplicationsPage(page);
      const createPage = new CreateInstalledAppPage(page);
      const installedAppsPage = new InstalledAppsPage(page);

      option1Value = `e2e_${Date.now()}`;

      await allAppsPage.open();
      await allAppsPage.expectLoaded();
      await allAppsPage.clickInstallForApp(targetAppId);
      await createPage.expectLoaded();

      await createPage.selectStatus('Enable');
      await createPage.fillOption(1, option1Value);
      await createPage.clickSave();

      await page.waitForURL(/\/setting\/market-place\/installed\b/, { timeout: 30_000 });
      await installedAppsPage.expectLoaded();

      installedId = await installedAppsPage.getInstalledIdByOption1(option1Value);
    });
  });

  test.describe('View', () => {
    test('View page shows correct data after install', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const viewPage = new ViewInstalledAppPage(page);

      await viewPage.open(installedId);
      await viewPage.expectLoaded();

      await expect(viewPage.statusValue).toBeVisible();
      await expect(viewPage.createdAtValue).toBeVisible();
      await expect(viewPage.editButton).toBeVisible();
      await expect(viewPage.deleteButton).toBeVisible();

      expect(await viewPage.getStatus()).toBe('Enable');
      expect((await viewPage.option1Value.innerText()).trim()).toBe(option1Value);
    });

    test('Edit button navigates to edit form', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const viewPage = new ViewInstalledAppPage(page);

      await viewPage.open(installedId);
      await viewPage.expectLoaded();
      await viewPage.clickEdit();

      await expect(page).toHaveURL(
        new RegExp(`/setting/market-place/installed/edit/${installedId}`)
      );
    });
  });

  test.describe('Edit', () => {
    test('Category and App selects are read-only on edit form', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const editPage = new EditInstalledAppPage(page);

      await editPage.open(installedId);
      await editPage.expectLoaded();

      await expect(editPage.categorySelect).toHaveClass(/p-disabled/);
      await expect(editPage.appSelect).toHaveClass(/p-disabled/);
    });

    test('Changing status to Disable saves and shows on view page', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const editPage = new EditInstalledAppPage(page);
      const viewPage = new ViewInstalledAppPage(page);

      await editPage.open(installedId);
      await editPage.expectLoaded();

      await editPage.selectStatus('Disable');
      await editPage.clickSave();

      await page.waitForURL(/\/setting\/market-place\/installed\b/, { timeout: 30_000 });

      await viewPage.open(installedId);
      await viewPage.expectLoaded();
      expect(await viewPage.getStatus()).toBe('Disable');
    });

    test('Changing status back to Enable saves and shows on view page', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const editPage = new EditInstalledAppPage(page);
      const viewPage = new ViewInstalledAppPage(page);

      await editPage.open(installedId);
      await editPage.expectLoaded();

      await editPage.selectStatus('Enable');
      await editPage.clickSave();

      await page.waitForURL(/\/setting\/market-place\/installed\b/, { timeout: 30_000 });

      await viewPage.open(installedId);
      await viewPage.expectLoaded();
      expect(await viewPage.getStatus()).toBe('Enable');
    });

    test('Updating Option 1 saves and shows on view page', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const editPage = new EditInstalledAppPage(page);
      const viewPage = new ViewInstalledAppPage(page);

      await editPage.open(installedId);
      await editPage.expectLoaded();

      const updatedValue = `e2e_edited_${Date.now()}`;
      await editPage.fillOption(1, updatedValue);
      await editPage.clickSave();

      await page.waitForURL(/\/setting\/market-place\/installed\b/, { timeout: 30_000 });

      await viewPage.open(installedId);
      await viewPage.expectLoaded();
      expect((await viewPage.option1Value.innerText()).trim()).toBe(updatedValue);
    });

    test('Generate Token fills Option 2', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const editPage = new EditInstalledAppPage(page);

      await editPage.open(installedId);
      await editPage.expectLoaded();

      const before = await editPage.getOptionValue(2);
      await editPage.clickGenerateToken();

      await expect
        .poll(
          async () => {
            const val = await editPage.getOptionValue(2);
            return val.length > 0 && val !== before;
          },
          { timeout: 10_000 }
        )
        .toBeTruthy();
    });

    test('Cancel reverts unsaved changes', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const viewPage = new ViewInstalledAppPage(page);
      const editPage = new EditInstalledAppPage(page);

      // Navigate through view → Edit to build browser history so Cancel (back) works
      await viewPage.open(installedId);
      await viewPage.expectLoaded();
      await viewPage.clickEdit();
      await editPage.expectLoaded();

      await editPage.fillOption(1, 'should_not_be_saved');
      await editPage.clickCancel();

      await page.waitForURL(new RegExp(`/setting/market-place/installed/view/${installedId}`), {
        timeout: 15_000,
      });

      expect((await viewPage.option1Value.innerText()).trim()).not.toBe('should_not_be_saved');
    });
  });

  test.describe('Delete', () => {
    test('Cancel delete dialog keeps app on view page', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const viewPage = new ViewInstalledAppPage(page);

      await viewPage.open(installedId);
      await viewPage.expectLoaded();

      await viewPage.clickDelete();
      await expect(viewPage.deleteConfirmDialog).toBeVisible();

      await viewPage.cancelDelete();
      await expect(viewPage.deleteConfirmDialog).not.toBeVisible();
      await expect(viewPage.viewCard).toBeVisible();
    });

    test('Confirm delete removes app and redirects to installed list', async ({ page }) => {
      await loginViaApiAndSetCookies(page.context());
      const viewPage = new ViewInstalledAppPage(page);
      const installedAppsPage = new InstalledAppsPage(page);

      await viewPage.open(installedId);
      await viewPage.expectLoaded();

      await viewPage.clickDelete();
      await viewPage.confirmDelete();

      await page.waitForURL(/\/setting\/market-place\/installed\b/, { timeout: 30_000 });
      await installedAppsPage.expectLoaded();

      // Verify the deleted app no longer appears in the table
      await expect(
        installedAppsPage.tableRows.filter({
          has: page.locator('td', { hasText: new RegExp(`^${installedId}$`) }),
        })
      ).toHaveCount(0);

      installedId = 0; // prevent afterAll from trying to delete again
    });
  });
});
