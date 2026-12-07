import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../common/BasePage';
import { ComposePage } from './SMS/ComposePage';
import { FulldataPage } from './Traffic/FulldataPage';
import { BlacklistPage } from './SMS/BlacklistPage';
import { DatabasesPage } from './SMS/DatabasesPage';
import { SendersPage } from './SMS/SendersPage';
import { TemplatesPage } from './SMS/TemplatesListPage';
import { CampaignsPage } from './Traffic/CampaignsPage';
import { ScheduledPage } from './SMS/ScheduledPage';
import { TopUpPage } from './TopUpPage';
import { StatisticsPage } from './StatisticsPage';
import { DashboardPage } from './DashboardPage';
import { PricesPage } from './Finance/PricesPage';
import { SubAccountsPage } from './Setting/SubAccountsPage';
import { WaitingPage } from './Traffic/WaitingPage';
import { BlockedPage } from './Traffic/BlockedPage';
import { ProfilePage } from './Setting/ProfilePage';
import { ReportFilesPage } from './Traffic/ReportFilesPage';
import { IncomingPage } from './Traffic/IncomingPage';
import { IncomingReportsPage } from './Traffic/IncomingReportsPage';
import { WhatsAppAccessPage } from './WhatsApp/WhatsAppAccessPage';
import { EmailActivationPage } from './Email/EmailActivationPage';
import { PalettePage } from './Setting/PalettePage';
import { FeedbackPage } from './FeedbackPage';
import { EmailSendPage } from './Email/EmailSendPage';
import { EmailMessagesPage } from './Email/EmailMessagesPage';
import { EmailCampaignsPage } from './Email/EmailCampaignsPage';
import { EmailStatisticsPage } from './Email/EmailStatisticsPage';

export class HomePage extends BasePage {
  readonly userLogin: Locator;

  constructor(page: Page) {
    super(page);
    this.userLogin = this.getByDataTest('user-login');
  }

  async expectLoaded() {
    try {
      await this.skipTutorial();
    }
    catch (e) {}
    await test.step(`Verify Home page is loaded`, async () => {
      await this.page.waitForURL(/\/home\b/, { timeout: 30_000 });
      await expect(this.userLogin).toBeVisible({ timeout: 15_000 });
    });
  }

  async expectUserLoginEquals(expectedLogin: string) {
    await test.step(`Verify user logged as ${expectedLogin}`, async () => {
      await this.page.waitForTimeout(10000)
      await expect(this.userLogin).toHaveText(expectedLogin, { timeout: 15_000 });
    });
  }

  async openSMSmenu() {
    await test.step(`Open SMS menu`, async () => {
    const smsMenuButton = this.getByDataTest('menu-group-header-sms');
    await smsMenuButton.click();
    });
  }

  async openTrafficMenu() {
    await test.step(`Open Traffic menu`, async () => {
    const smsMenuButton = this.getByDataTest('menu-group-header-traffic');
    await smsMenuButton.click();
    });
  }

  async openStatisticsMenu() {
    await test.step(`Open Statistics menu`, async () => {
      const smsMenuButton = this.getByDataTest('menu-group-header-statistic');
      await smsMenuButton.click();
    });
  }

  async openFinanceMenu() {
    await test.step(`Open Finance menu`, async () => {
      const smsMenuButton = this.getByDataTest('menu-group-header-finance');
      await smsMenuButton.click();
    });
  }

  async openSMSCompose() {
    return await test.step(`Open SMS Compose page`, async () => {
      const composeMenuButton = this.getByDataTest('menu-link-sms-send');
      await composeMenuButton.click();
      const compose = new ComposePage(this.page);
      await compose.expectLoaded();
      return compose;
    });
  }

  async openFullDataPage() {
    return await test.step(`Open SMS Full data page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-sms-full-data');
      await menuBtn.click();
      const fullData = new FulldataPage(this.page);
      await fullData.expectLoaded();
      return fullData;
    });
  }

  async openReportFiles() {
    return await test.step(`Open Report Files page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-report-files');
      await menuBtn.click();
      const p = new ReportFilesPage(this.page);
      await p.expectLoaded();
      return p;
    });
  }

  async openIncomingSMS() {
    return await test.step(`Open Report Files page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-incoming');
      await menuBtn.click();
      return new IncomingPage(this.page);
    });
  }

  async openIncomingReports() {
    return await test.step(`Open Report Files page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-incoming-reports');
      await menuBtn.click();
      return new IncomingReportsPage(this.page);
    });
  }

  async openSMSCampaigns() {
    return await test.step(`Open SMS Compose page`, async () => {
      const composeMenuButton = this.getByDataTest('menu-link-campaigns-sms');
      await composeMenuButton.click();
      const page = new CampaignsPage(this.page);
      await page.expectLoaded();
      return page;
    });
  }

  async openNewTab() {
    const newPage = await this.page.context().newPage();
    await newPage.waitForLoadState();
    await newPage.bringToFront();
    return newPage;
  }

  async openBlacklist() {
    return await test.step(`Open Blacklist page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-sms-blacklist');
      await menuBtn.click();
      const blacklistPage = new BlacklistPage(this.page);
      await blacklistPage.expectLoaded();
      return blacklistPage;
    });
  }

  async openDatabases() {
    return await test.step(`Open Databases page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-sms-databases');
      await menuBtn.first().click();
      const page = new DatabasesPage(this.page);
      await page.expectLoaded();
      return page;
    });
  }

  async openSenderPage() {
    return await test.step(`Open Sender IDs page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-sms-senders');
      await menuBtn.click();
      const page = new SendersPage(this.page);
      await page.expectLoaded();
      return page;
    });
  }

  async openTemplatesPage() {
    return await test.step(`Open Templates page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-sms-templates');
      await menuBtn.click();
      const page = new TemplatesPage(this.page);
      await page.expectLoaded();
      return page;
    });
  }

  async clickHamburgerMenu() {
    const menuBtn = this.getByDataTest('menu-toggle-button');
    await menuBtn.click();
  }

  async verifySMSmenuVisible() {
    await test.step(`Verify SMS menu is visible`, async () => {
      const smsMenuButton = this.page.locator('div[class*="layout-dekstop-inactive"]');
      await expect(smsMenuButton).not.toBeVisible();
    });
  }

  async verifySMSmenuNotVisible() {
    await test.step(`Verify SMS menu is Not visible`, async () => {
      const smsMenuButton = this.page.locator('div[class*="layout-dekstop-inactive"]');
      await expect(smsMenuButton).toBeVisible();
    });
  }

  async clickOnUserNameLink() {
    await this.userLogin.click();
  }

  async clickOnBalanceWidget() {
      const balanceWidget = this.getByDataTest('wallet-button');
      await balanceWidget.click();
  }

  async verifyBalanceWidgetNotVisible() {
    const balanceWidget = this.getByDataTest('wallet-button');
    await expect(balanceWidget).not.toBeVisible();
  }

  async verifyBalanceOnWidgetIs(_00: string) {
      const balance = this.page.locator(`button[aria-label="${_00}"]`);
      await expect(balance).toBeVisible();
  }

  async verifyBalanceOnModalIs(_00: string) {
    const balance = this.page.locator(`span[data-test="balance-info"]`);
    await expect(balance).toContainText(_00);
  }

  async getBalanceValue() {
    const balance = this.page.locator(`span[data-test="balance-info"]`);
    const balanceValue = await balance.textContent();
    const numericString = balanceValue ? balanceValue.trim().replace(/^\D+/, '') : '0';
    return parseFloat(parseFloat(numericString).toFixed(5));
  }

  async verifyBalanceAlertIs(_00: string) {
    const balance = this.page.locator(`span[data-test="notification-limit"]`);
    await expect(balance).toContainText(_00);
  }

  async clickOnTopUp() {
    const topUpLink = this.getByDataTest('top-up-link');
    await topUpLink.click();
    return new TopUpPage(this.page);
  }

  async verifyTopUpBtnNotVisible() {
    const topUpLink = this.getByDataTest('top-up-link');
    await expect(topUpLink).not.toBeVisible();
  }

  async verifyThemeChanging() {
    const darkThemeBtn = this.page.locator('span[class*="fa-moon"]');
    const lightThemeBtn = this.page.locator('span[class*="fa-sun"]');

    try {
      await darkThemeBtn.click({timeout: 5000});
      await expect(lightThemeBtn).toBeVisible();
    } catch (e) {
      await lightThemeBtn.click();
      await expect(darkThemeBtn).toBeVisible();
    }
  }

  async changeLanguageTo(language: string) {
    const languageBtn = this.getByDataTest('language-button');
    await languageBtn.click();
    const lOption = this.page.locator(`[data-test="language-menu-item"]:has-text("${language}")`);
    await lOption.click()
  }

  async verifyLanguageIs(language: string) {
    const l = this.page.locator(`img[alt="${language}"]`);
    await expect(l).toBeVisible();
  }

  async logOut() {
    const logoutBtn = this.getByDataTest('logout-button');
    await logoutBtn.click();
  }

  async verifyBalanceDecreasedBy(newBalance: number, balance: number, price: number) {
    const expectedBalance = balance - price;
    expect(newBalance).toBeCloseTo(expectedBalance, 5);
  }

  async openScheduledPage() {
    return await test.step(`Open Scheduled page`, async () => {
      const menuBtn = this.getByDataTest('menu-link-sms-scheduled');
      await menuBtn.click();
      const page = new ScheduledPage(this.page);
      await page.expectLoaded();
      return page;
    });
  }

  async openStatistics() {
    return await test.step(`Open Statistics page`, async () => {
      const composeMenuButton = this.getByDataTest('menu-link-sms-general-statistic');
      await composeMenuButton.click();
      return new StatisticsPage(this.page);
    });
  }

  async openPrices() {
    return await test.step(`Open Prices page`, async () => {
      const pricesMenuButton = this.getByDataTest('menu-link-finance-prices');
      await pricesMenuButton.click();
      return new PricesPage(this.page);
    });
  }

  async openDashboardPage() {
    return await test.step(`Open Statistics page`, async () => {
      const composeMenuButton = this.getByDataTest('left-menu-logo-img');
      await composeMenuButton.click();
      return  new DashboardPage(this.page);
    });
  }

  async verifyBalanceRefunded(refundBalance: number, balance: number) {
    expect(refundBalance).toBeCloseTo(balance, 5);
  }

  async openSettingsMenu() {
    await test.step(`Open Settings menu`, async () => {
      const btn = this.getByDataTest('menu-group-header-settings');
      await btn.click();
    });
  }

  async openDesignMenu() {
    await test.step(`Open Design menu`, async () => {
      const btn = this.getByDataTest('menu-group-header-design');
      await btn.click();
    });
  }

  async openChannelsMenu() {
    await test.step(`Open Channels menu`, async () => {
      const btn = this.getByDataTest('menu-group-header-channels');
      await btn.click();
    });
  }

  async openWhatsAppMenu() {
    await test.step(`Open WhatsApp menu`, async () => {
      const btn = this.getByDataTest('menu-group-header-whatsapp');
      await btn.click();
    });
  }

  async openEmailMenu() {
    await test.step(`Open Email menu`, async () => {
      const btn = this.getByDataTest('menu-group-header-email');
      await btn.click();
    });
  }

  async openSubAccounts() {
    return await test.step(`Open Sub Accounts page`, async () => {
      const subAccMenuButton = this.getByDataTest('menu-link-sub-account');
      await subAccMenuButton.click();
      return  new SubAccountsPage(this.page);
    });
  }

  async verifyDatabasesMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-sms-databases');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifySendersMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-sms-senders');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyBlacklistMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-sms-blacklist');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyFullDataMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-sms-full-data');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyReportFilesMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-report-files');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyCampaignsMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-campaigns-sms');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyResponsesMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-group-header-responses');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async selectFirstRow() {
    const l = this.getByDataTest('waiting-sms-table-row-checkbox-input');
      await l.first().click();
  }

  async verifyDeleteSelectedBtnVisible(visible = true) {
    await this.selectFirstRow();
    const l = this.getByDataTest('delete-selected-btn');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyExportBtnVisible(visible = true) {
    const l = this.getByDataTest('action-button-export');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifySubAccountMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-sub-account');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyMarketPlaceMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-group-header-market-place');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyStatisticsMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-group-header-statistic');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyFinanceMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-group-header-finance');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyChannelsMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-group-header-channels');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyFinanceReportMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-finance-report');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyFinanceInvoicesMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-finance-invoices');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyDeleteAllBtnVisible(visible = true) {
    const l = this.getByDataTest('action-button-deleteAll');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyIncomingSMSMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-incoming');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async verifyIncomingReportsMenuVisible(visible = true) {
    const l = this.getByDataTest('menu-link-incoming-reports');
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async openWaitingSMS() {
    return await test.step(`Open Waiting SMS page`, async () => {
      const l = this.getByDataTest('menu-link-waiting-sms');
      await l.click();
      return  new WaitingPage(this.page);
    });
  }

  async openBlockedSMS() {
    return await test.step(`Open Blocked SMS page`, async () => {
      const l = this.getByDataTest('menu-link-blocked-sms');
      await l.click();
      return  new BlockedPage(this.page);
    });
  }

  async openProfilePage() {
    return await test.step(`Open Profile page`, async () => {
      const l = this.getByDataTest('menu-link-profile');
      await l.click();
      return  new ProfilePage(this.page);
    });
  }

  async openPalettePage() {
    return await test.step(`Open Palette page`, async () => {
      const l = this.getByDataTest('menu-link-palette');
      await l.click();
      return  new PalettePage(this.page);
    });
  }

  async openFeedbackPage() {
    return await test.step(`Open Feedback page`, async () => {
      const l = this.getByDataTest('menu-link-feedbacks');
      await l.click();
      return  new FeedbackPage(this.page);
    });
  }

  async openWhatsAppAccessPage() {
    return await test.step(`Open WhatsApp access page`, async () => {
      const l = this.getByDataTest('menu-link-whatsapp-access');
      await l.click();
      return  new WhatsAppAccessPage(this.page);
    });
  }

  async openEmailActivationPage() {
    return await test.step(`Open Email registration page`, async () => {
      const l = this.getByDataTest('menu-link-email-account-activation');
      await l.click();
      return  new EmailActivationPage(this.page);
    });
  }

  async verifyUrlRestricted(url: string) {
    await this.page.goto(url, { waitUntil: 'networkidle' });
    expect(
      this.page.url(),
      `Expected to be redirected away from restricted URL: ${url}`
    ).not.toBe(url);
  }

  async verifyEmailMenuVisible(b: boolean) {
    const l = this.getByDataTest('menu-group-header-email');
    if (b) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async skipTutorial() {
    const checkbox = this.page.locator('input[id="onboarding-dont-show"]');
    const skipBtn = this.page.locator('button[aria-label="Skip"]');
      await checkbox.check({timeout:5000});
      await skipBtn.click();
  }

  async clickGoToHomePage() {
    await this.getByDataTest('go-home-button').click();
  }

  async openEmailCompose() {
    return await test.step(`Open Email Compose page`, async () => {
      const btn = this.getByDataTest('menu-link-email-send');
      await btn.click();
      const page = new EmailSendPage(this.page);
      return page;
    });
  }

  async openEmailTrafficMenu() {
    await test.step(`Open Email Traffic menu`, async () => {
      const smsMenuButton = this.getByDataTest('menu-group-header-email-traffic');
      await smsMenuButton.click();
    });
  }

  async openEmailMessages() {
    return await test.step(`Open Email Messages page`, async () => {
      const btn = this.getByDataTest('menu-link-email-message-statistics');
      await btn.click();
      const page = new EmailMessagesPage(this.page);
      await page.expectLoaded();
      return page;
    });
  }

  async openEmailCampaigns() {
    return await test.step(`Open Email Campaigns page`, async () => {
      const btn = this.getByDataTest('menu-link-email-message-campaigns');
      await btn.click();
      const page = new EmailCampaignsPage(this.page);
      return page;
    });
  }

  async openEmailStatisticsMenu() {
    await test.step(`Open Email Statistics menu`, async () => {
      const smsMenuButton = this.getByDataTest('menu-group-header-email-statistic');
      await smsMenuButton.click();
    });
  }

  async openEmailStatistics() {
    return await test.step(`Open Email Statistics page`, async () => {
      const btn = this.getByDataTest('menu-link-email-general-statistics');
      await btn.click();
      const page = new EmailStatisticsPage(this.page);
      return page;
    });
  }
}
