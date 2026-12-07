import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppConversationsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly card: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly phoneFilter: Locator;
  readonly senderSelect: Locator;
  readonly directionSelect: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  readonly phoneHeader: Locator;
  readonly totalPriceHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.card = this.getByDataTest('conversation-card');
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.phoneFilter = this.filtersPanel.locator('input[placeholder="Phone"]').first();
    this.senderSelect = this.filtersPanel.locator('.p-select').first();
    this.directionSelect = this.filtersPanel
      .locator('[data-test="multi-select-component"]')
      .first();
    this.tableRoot = this.getByDataTest('conversation-table-root');
    this.tableBody = this.getByDataTest('conversation-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest('conversation-table-page-report').first();
    this.phoneHeader = this.getByDataTest('whatsapp-conversation-table-phone-header-sort-cell');
    this.totalPriceHeader = this.getByDataTest(
      'whatsapp-conversation-table-total-price-header-sort-cell'
    );
  }

  async open() {
    await test.step('Open WhatsApp Conversations page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/traffic/conversation`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Conversations page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Conversations');
      await expect(this.helpButton).toBeVisible();
      await expect(this.card).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.phoneFilter).toBeVisible();
      await expect(this.senderSelect).toBeVisible();
      await expect(this.directionSelect).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async clickSearch() {
    await test.step('Search on WhatsApp Conversations page', async () => {
      await this.searchButton.click();
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset WhatsApp Conversations filters', async () => {
      await this.resetButton.click();
      await this.waitIdle();
    });
  }

  async setPhone(value: string) {
    await test.step('Set WhatsApp conversations phone filter', async () => {
      await this.phoneFilter.fill(value);
    });
  }

  async selectSender(sender: string) {
    await test.step('Select WhatsApp conversations sender filter', async () => {
      await this.senderSelect.click();
      const overlay = this.page.locator('.p-select-overlay:visible');
      await overlay.waitFor({ state: 'visible' });
      await overlay.locator('[role="option"]', { hasText: sender }).first().click();
    });
  }

  async selectDirection(direction: string) {
    await test.step('Select WhatsApp conversations direction filter', async () => {
      await this.directionSelect.click();
      const overlay = this.page.locator('.p-multiselect-overlay:visible');
      await overlay.waitFor({ state: 'visible' });
      await overlay.locator('.p-multiselect-filter').fill(direction);
      await overlay.locator('[role="option"]').first().waitFor({ state: 'visible' });
      await overlay.locator('[role="option"]').first().click();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp conversations rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp conversations page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowPhone(): Promise<string> {
    return test.step('Get first WhatsApp conversation phone', async () => {
      return this.getCellText(this.tableRows, 0, 1);
    });
  }

  async getFirstRowSender(): Promise<string> {
    return test.step('Get first WhatsApp conversation sender', async () => {
      return this.getCellText(this.tableRows, 0, 2);
    });
  }

  async getFirstRowDirection(): Promise<string> {
    return test.step('Get first WhatsApp conversation direction', async () => {
      return (
        await this.tableRows.first().locator('[data-test="direction-title"]').innerText()
      ).trim();
    });
  }

  async getFirstRowMessagesCount(): Promise<string> {
    return test.step('Get first WhatsApp conversation messages count', async () => {
      return this.getCellText(this.tableRows, 0, 4);
    });
  }

  async getFirstRowRepliesCount(): Promise<string> {
    return test.step('Get first WhatsApp conversation replies count', async () => {
      return (
        await this.tableRows.first().locator('[data-test="replies-count-value"]').innerText()
      ).trim();
    });
  }

  async getFirstRowTotalPriceText(): Promise<string> {
    return test.step('Get first WhatsApp conversation total price text', async () => {
      return (
        await this.tableRows
          .first()
          .locator('[data-test="whatsapp-conversation-table-total-price-cell-5"]')
          .innerText()
      ).trim();
    });
  }

  async sortByPhone() {
    await test.step('Sort WhatsApp conversations by phone', async () => {
      await this.phoneHeader.click();
      await this.waitIdle();
    });
  }

  async sortByTotalPrice() {
    await test.step('Sort WhatsApp conversations by total price', async () => {
      await this.totalPriceHeader.click();
      await this.waitIdle();
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp conversations summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.phoneFilter).toBeVisible();
      await expect(this.senderSelect).toBeVisible();
      await expect(this.directionSelect).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
      expect(await this.getFirstRowPhone()).not.toBe('');
      expect(await this.getFirstRowSender()).not.toBe('');
      expect(await this.getFirstRowDirection()).not.toBe('');
      expect(await this.getFirstRowMessagesCount()).toMatch(/^\d+$/);
      expect(await this.getFirstRowRepliesCount()).toMatch(/^\d+$/);
      expect(await this.getFirstRowTotalPriceText()).toMatch(/€\s*\d+(\.\d+)?/);
    });
  }

  async expectSortedByPhoneAsc() {
    await test.step('Expect WhatsApp conversations phone sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 0);
          const normalized = values.map((value) => value.replace(/\D/g, '')).filter(Boolean);
          const sorted = [...normalized].sort((left, right) =>
            left < right ? -1 : left > right ? 1 : 0
          );
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPhoneDesc() {
    await test.step('Expect WhatsApp conversations phone sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 0);
          const normalized = values.map((value) => value.replace(/\D/g, '')).filter(Boolean);
          const sorted = [...normalized].sort((left, right) =>
            left < right ? 1 : left > right ? -1 : 0
          );
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByTotalPriceAsc() {
    await test.step('Expect WhatsApp conversations total price sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 5);
          const normalized = values.map((value) => Number(value.replace(/[^\d.]/g, '')));
          const sorted = [...normalized].sort((left, right) => left - right);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByTotalPriceDesc() {
    await test.step('Expect WhatsApp conversations total price sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 5);
          const normalized = values.map((value) => Number(value.replace(/[^\d.]/g, '')));
          const sorted = [...normalized].sort((left, right) => right - left);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectPhoneSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp conversations search by phone works', async () => {
      const firstPhone = await this.getFirstRowPhone();
      const searchTerm = firstPhone.slice(0, Math.min(6, firstPhone.length));

      await this.clickReset();
      await this.setPhone(searchTerm);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getFirstRowPhone()).toContain(searchTerm);
    });
  }

  async expectSenderSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp conversations search by sender works', async () => {
      const firstSender = await this.getFirstRowSender();

      await this.clickReset();
      await this.selectSender(firstSender);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowSender()).toLowerCase()).toContain(firstSender.toLowerCase());
    });
  }

  async expectDirectionSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp conversations search by direction works', async () => {
      const firstDirection = await this.getFirstRowDirection();

      await this.clickReset();
      await this.selectDirection(firstDirection);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowDirection()).toLowerCase()).toContain(
        firstDirection.toLowerCase()
      );
    });
  }
}
