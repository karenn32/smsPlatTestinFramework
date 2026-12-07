import { Locator, expect, test } from '@playwright/test';
import { BasePage } from '../common/BasePage';
import { ClientPage } from './ClientPage';
import { ModerationPage } from './ModerationPage';
import { EmailModerationPage } from './EmailModerationPage';

export class DashboardPage extends BasePage {
  readonly logo: Locator;
  readonly userInfo: Locator;
  readonly userName: Locator;
  readonly userRole: Locator;

  constructor(page: any) {
    super(page);
    this.logo = page.locator('img.img-fluid[src="/images/tadmin.gatum.io/logo_loginned.png"]');
    this.userInfo = page.locator('div.info.text-white.text-center');
    this.userName = this.userInfo.locator('h3');
    this.userRole = this.userInfo.locator('small.text-gray');
  }

  async expectLoaded() {
    await expect(this.logo).toBeVisible();
    await expect(this.userInfo).toBeVisible();
  }

  async expectUserNameEquals(expected: string) {
    const actual = (await this.userName.textContent())?.trim();
    expect(actual).toBe(expected);
  }

  async expectHasDefaultRoles() {
    await expect(this.userRole).toContainText('[Super administrator]');
    await expect(this.userRole).toContainText('[Administrator]');
  }

  async searchUser(username: string) {
    await test.step(`Search user: ${username}`, async () => {
      const searchInput = this.page.getByPlaceholder('Search');
      const searchButton = this.page
        .locator('button.btn-navbar[type="submit"]')
        .filter({ has: this.page.locator('svg[data-icon="magnifying-glass"]') });
      await searchInput.fill(username);
      await searchButton.click();
      await this.page.waitForTimeout(3_000);
    });
  }

  async openUserDetails(username: string){
    return await test.step(`Open user details ${username}`, async () => {
      const userLink = this.page.locator(`//a[strong[text()='${username}']]`);
      const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page'),
        userLink.click(),
      ]);
      return new ClientPage(newPage);
    });
  }

  async clickOnCurrentTrafficMenu() {
    const l = this.page.locator('a', { hasText: 'Current Traffic' });
    await l.click()
  }

  async openModerationPage() {
    return await test.step(`Open Moderation page`, async () => {
      const l = this.page.getByRole('link', { name: 'Moderation', exact: true });
      await l.click();
      const page = new ModerationPage(this.page);
      return page;
    });
  }

  async clickOnEmailMenu() {
    const l = this.page.getByRole('link', { name: 'Email', exact: true });
    await l.click();
  }
  async openEmailModerationPage() {
    return await test.step(`Open Moderation page`, async () => {
      const l = this.page.getByRole('link', { name: 'Moderation', exact: true }).first();
      await l.click();
      const page = new EmailModerationPage(this.page);
      return page;
    });
  }
}
