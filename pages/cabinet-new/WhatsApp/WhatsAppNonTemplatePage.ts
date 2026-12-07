import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppNonTemplatePage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly card: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly senderSelect: Locator;
  readonly phoneFilter: Locator;
  readonly typeSelect: Locator;
  readonly statusSelect: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  readonly idHeader: Locator;
  readonly phoneHeader: Locator;
  readonly sentTimeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.card = page.locator('.p-card').first();
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.senderSelect = this.getByDataTest('whatsapp-sender-select');
    this.phoneFilter = this.filtersPanel.locator('input[placeholder="Phone"]').first();
    this.typeSelect = this.filtersPanel.locator('.p-select').nth(1);
    this.statusSelect = this.filtersPanel.locator('.p-select').nth(2);
    this.tableRoot = this.getByDataTest('whatsapp-non-template-messages-table-root');
    this.tableBody = this.getByDataTest('whatsapp-non-template-messages-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest(
      'whatsapp-non-template-messages-table-page-report'
    ).first();
    this.idHeader = this.getByDataTest('whatsapp-non-template-messages-table-id-header-sort-cell');
    this.phoneHeader = this.getByDataTest(
      'whatsapp-non-template-messages-table-phone-header-sort-cell'
    );
    this.sentTimeHeader = this.getByDataTest(
      'whatsapp-non-template-messages-table-sent-time-header-sort-cell'
    );
  }

  async open() {
    await test.step('Open WhatsApp Non Template page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/traffic/whatsapp-non-template-messages`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Non Template page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Non Template Messages');
      await expect(this.helpButton).toBeVisible();
      await expect(this.card).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.senderSelect).toBeVisible();
      await expect(this.phoneFilter).toBeVisible();
      await expect(this.typeSelect).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
    });
  }

  async clickSearch() {
    await test.step('Search on WhatsApp Non Template page', async () => {
      await this.searchButton.click();
      await this.waitIdle();
    });
  }

  async clickReset() {
    await test.step('Reset WhatsApp Non Template filters', async () => {
      await this.resetButton.click();
      await this.waitIdle();
    });
  }

  async setPhone(value: string) {
    await test.step('Set WhatsApp non-template phone filter', async () => {
      await this.phoneFilter.fill(value);
    });
  }

  async selectSender(sender: string) {
    await test.step('Select WhatsApp non-template sender filter', async () => {
      await this.selectSingleOption(this.senderSelect, sender);
    });
  }

  async selectType(type: string) {
    await test.step('Select WhatsApp non-template type filter', async () => {
      await this.selectSingleOption(this.typeSelect, type);
    });
  }

  async selectStatus(status: string) {
    await test.step('Select WhatsApp non-template status filter', async () => {
      await this.selectSingleOption(this.statusSelect, status);
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp non-template rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp non-template page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowId(): Promise<string> {
    return test.step('Get first WhatsApp non-template row ID', async () => {
      return this.getCellText(this.tableRows, 0, 1);
    });
  }

  async getFirstRowSender(): Promise<string> {
    return test.step('Get first WhatsApp non-template row sender', async () => {
      return this.getCellText(this.tableRows, 0, 2);
    });
  }

  async getFirstRowPhone(): Promise<string> {
    return test.step('Get first WhatsApp non-template row phone', async () => {
      return this.getCellText(this.tableRows, 0, 3);
    });
  }

  async getFirstRowType(): Promise<string> {
    return test.step('Get first WhatsApp non-template row type', async () => {
      return this.getCellText(this.tableRows, 0, 4);
    });
  }

  async getFirstRowStatus(): Promise<string> {
    return test.step('Get first WhatsApp non-template row status', async () => {
      return this.getCellText(this.tableRows, 0, 5);
    });
  }

  async getFirstRowSentTime(): Promise<string> {
    return test.step('Get first WhatsApp non-template row sent time', async () => {
      return this.getCellText(this.tableRows, 0, 6);
    });
  }

  async getFirstRowCreatedAt(): Promise<string> {
    return test.step('Get first WhatsApp non-template row created at', async () => {
      return this.getCellText(this.tableRows, 0, 9);
    });
  }

  async sortById() {
    await test.step('Sort WhatsApp non-template table by ID', async () => {
      await this.idHeader.click();
      await this.waitIdle();
    });
  }

  async sortByPhone() {
    await test.step('Sort WhatsApp non-template table by phone', async () => {
      await this.phoneHeader.click();
      await this.waitIdle();
    });
  }

  async sortBySentTime() {
    await test.step('Sort WhatsApp non-template table by sent time', async () => {
      await this.sentTimeHeader.click();
      await this.waitIdle();
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp non-template summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.senderSelect).toBeVisible();
      await expect(this.phoneFilter).toBeVisible();
      await expect(this.typeSelect).toBeVisible();
      await expect(this.statusSelect).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
      expect(await this.getFirstRowId()).toMatch(/^\d+$/);
      expect(await this.getFirstRowSender()).not.toBe('');
      expect(await this.getFirstRowPhone()).toMatch(/^\d+$/);
      expect(await this.getFirstRowType()).not.toBe('');
      expect(await this.getFirstRowStatus()).not.toBe('');
      expect(await this.getFirstRowSentTime()).toMatch(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/);
      expect(await this.getFirstRowCreatedAt()).toMatch(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/);
    });
  }

  async expectSortedByIdAsc() {
    await test.step('Expect WhatsApp non-template ID sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 0);
          const normalized = values.filter(Boolean).map((value) => Number(value));
          const sorted = [...normalized].sort((left, right) => left - right);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByIdDesc() {
    await test.step('Expect WhatsApp non-template ID sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 0);
          const normalized = values.filter(Boolean).map((value) => Number(value));
          const sorted = [...normalized].sort((left, right) => right - left);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPhoneAsc() {
    await test.step('Expect WhatsApp non-template phone sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 2);
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => {
            const a = BigInt(left);
            const b = BigInt(right);
            return a < b ? -1 : a > b ? 1 : 0;
          });
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPhoneDesc() {
    await test.step('Expect WhatsApp non-template phone sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 2);
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => {
            const a = BigInt(left);
            const b = BigInt(right);
            return a < b ? 1 : a > b ? -1 : 0;
          });
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedBySentTimeAsc() {
    await test.step('Expect WhatsApp non-template sent time sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 5);
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedBySentTimeDesc() {
    await test.step('Expect WhatsApp non-template sent time sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 5);
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectPhoneSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp non-template search by phone works', async () => {
      const firstPhone = await this.getFirstRowPhone();
      const searchTerm = firstPhone.slice(0, Math.min(6, firstPhone.length));

      await this.clickReset();
      await this.setPhone(searchTerm);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getFirstRowPhone()).toContain(searchTerm);
    });
  }

  async expectTypeSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp non-template search by type works', async () => {
      const firstType = await this.getFirstRowType();

      await this.clickReset();
      await this.selectType(firstType);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowType()).toLowerCase()).toBe(firstType.toLowerCase());
    });
  }

  async expectStatusSearchWorksFromFirstRow() {
    await test.step('Expect WhatsApp non-template search by status works', async () => {
      const firstStatus = await this.getFirstRowStatus();

      await this.clickReset();
      await this.selectStatus(firstStatus);
      await this.clickSearch();

      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect((await this.getFirstRowStatus()).toLowerCase()).toBe(firstStatus.toLowerCase());
    });
  }

  private async selectSingleOption(selectRoot: Locator, optionText: string) {
    await expect(selectRoot).toBeVisible();
    await selectRoot.click();

    const overlay = this.page.locator('.p-select-overlay:visible');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]', { hasText: optionText }).first().click();
  }
}
