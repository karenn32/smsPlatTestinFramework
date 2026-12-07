import { expect, test, type Download, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

type WhatsAppGeneralStatisticRowSummary = {
  index: string;
  period: string;
  sent: string;
  delivered: string;
  read: string;
  failed: string;
  price: string;
  timeFrom: string;
  timeTo: string;
};

type WhatsAppGeneralStatisticTotals = {
  sent: string;
  delivered: string;
  read: string;
  failed: string;
  price: string;
};

export class WhatsAppGeneralStatisticPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly card: Locator;
  readonly filtersPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly exportButton: Locator;
  readonly directionFilter: Locator;
  readonly timeRangeFilter: Locator;
  readonly daySelect: Locator;
  readonly groupingFilter: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly paginatorReport: Locator;
  readonly sentHeader: Locator;
  readonly deliveredHeader: Locator;
  readonly readHeader: Locator;
  readonly failedHeader: Locator;
  readonly priceHeader: Locator;
  readonly timeFromHeader: Locator;
  readonly timeToHeader: Locator;
  readonly totalSent: Locator;
  readonly totalDelivered: Locator;
  readonly totalRead: Locator;
  readonly totalFailed: Locator;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.card = page.locator('.p-card').first();
    this.filtersPanel = this.getByDataTest('panel-wrapper');
    this.searchButton = this.getByDataTest('primitive-filters-search-btn');
    this.resetButton = this.getByDataTest('primitive-filters-reset-btn');
    this.exportButton = this.getByDataTest('action-button-export');
    this.directionFilter = this.filtersPanel
      .locator('[data-test="multi-select-component"]')
      .first();
    this.timeRangeFilter = this.filtersPanel.locator('input[placeholder="Time range"]').first();
    this.daySelect = this.filtersPanel.locator('.p-select').first();
    this.groupingFilter = this.filtersPanel.locator('.p-multiselect').nth(1);
    this.tableRoot = this.getByDataTest('whatsapp-general-statistic-table-root');
    this.tableBody = this.getByDataTest('whatsapp-general-statistic-table-tbody');
    this.tableRows = this.tableBody.locator('tr:not(.p-datatable-empty-message)');
    this.paginatorReport = this.getByDataTest(
      'whatsapp-general-statistic-table-page-report'
    ).first();
    this.sentHeader = this.getByDataTest('whatsapp-general-statistic-table-sent-header-sort-cell');
    this.deliveredHeader = this.getByDataTest(
      'whatsapp-general-statistic-table-delivered-header-sort-cell'
    );
    this.readHeader = this.getByDataTest('whatsapp-general-statistic-table-read-header-sort-cell');
    this.failedHeader = this.getByDataTest(
      'whatsapp-general-statistic-table-failed-header-sort-cell'
    );
    this.priceHeader = this.getByDataTest(
      'whatsapp-general-statistic-table-price-header-sort-cell'
    );
    this.timeFromHeader = this.getByDataTest(
      'whatsapp-general-statistic-table-time-from-header-sort-cell'
    );
    this.timeToHeader = this.getByDataTest(
      'whatsapp-general-statistic-table-time-to-header-sort-cell'
    );
    this.totalSent = this.getByDataTest('whatsapp-general-statistic-sent-total');
    this.totalDelivered = this.getByDataTest('whatsapp-general-statistic-delivered-total');
    this.totalRead = this.getByDataTest('whatsapp-general-statistic-read-total');
    this.totalFailed = this.getByDataTest('whatsapp-general-statistic-failed-total');
    this.totalPrice = this.getByDataTest('whatsapp-general-statistic-price-total');
  }

  async open() {
    await test.step('Open WhatsApp General Statistic page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/statistics/general`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp General Statistic page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp General Statistic');
      await expect(this.helpButton).toBeVisible();
      await expect(this.card).toBeVisible();
      await expect(this.filtersPanel).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.exportButton).toBeVisible();
      await expect(this.directionFilter).toBeVisible();
      await expect(this.timeRangeFilter).toBeVisible();
      await expect(this.daySelect).toBeVisible();
      await expect(this.groupingFilter).toBeVisible();
      await expect(this.tableRoot).toBeVisible();
      await expect(this.tableRows.first()).toBeVisible();
      await expect(this.paginatorReport).toBeVisible();
      await expect(this.totalSent).toBeVisible();
      await expect(this.totalPrice).toBeVisible();
    });
  }

  async getRowsCount(): Promise<number> {
    return test.step('Get WhatsApp general statistic rows count', async () => {
      return this.tableRows.count();
    });
  }

  async getPageReport(): Promise<string> {
    return test.step('Get WhatsApp general statistic page report', async () => {
      return (await this.paginatorReport.innerText()).trim();
    });
  }

  async getFirstRowIndex(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row index', async () => {
      return this.getCellText(this.tableRows, 0, 1);
    });
  }

  async getFirstRowPeriod(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row period', async () => {
      return this.getCellText(this.tableRows, 0, 2);
    });
  }

  async getFirstRowSent(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row sent', async () => {
      return this.getCellText(this.tableRows, 0, 3);
    });
  }

  async getFirstRowDelivered(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row delivered', async () => {
      return this.getCellText(this.tableRows, 0, 4);
    });
  }

  async getFirstRowRead(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row read', async () => {
      return this.getCellText(this.tableRows, 0, 5);
    });
  }

  async getFirstRowFailed(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row failed', async () => {
      return this.getCellText(this.tableRows, 0, 6);
    });
  }

  async getFirstRowPrice(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row price', async () => {
      return this.getCellText(this.tableRows, 0, 8);
    });
  }

  async getFirstRowTimeFrom(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row time from', async () => {
      return this.getCellText(this.tableRows, 0, 9);
    });
  }

  async getFirstRowTimeTo(): Promise<string> {
    return test.step('Get first WhatsApp general statistic row time to', async () => {
      return this.getCellText(this.tableRows, 0, 10);
    });
  }

  async getFirstRowSummary(): Promise<WhatsAppGeneralStatisticRowSummary> {
    return test.step('Get first WhatsApp general statistic row summary', async () => {
      return {
        index: await this.getFirstRowIndex(),
        period: await this.getFirstRowPeriod(),
        sent: await this.getFirstRowSent(),
        delivered: await this.getFirstRowDelivered(),
        read: await this.getFirstRowRead(),
        failed: await this.getFirstRowFailed(),
        price: await this.getFirstRowPrice(),
        timeFrom: await this.getFirstRowTimeFrom(),
        timeTo: await this.getFirstRowTimeTo(),
      };
    });
  }

  async getTotals(): Promise<WhatsAppGeneralStatisticTotals> {
    return test.step('Get WhatsApp general statistic totals', async () => {
      return {
        sent: (await this.totalSent.innerText()).trim(),
        delivered: (await this.totalDelivered.innerText()).trim(),
        read: (await this.totalRead.innerText()).trim(),
        failed: (await this.totalFailed.innerText()).trim(),
        price: (await this.totalPrice.innerText()).trim(),
      };
    });
  }

  async sortBySent() {
    await test.step('Sort WhatsApp general statistic table by sent', async () => {
      await this.sentHeader.click();
      await this.waitIdle();
    });
  }

  async sortByDelivered() {
    await test.step('Sort WhatsApp general statistic table by delivered', async () => {
      await this.deliveredHeader.click();
      await this.waitIdle();
    });
  }

  async sortByRead() {
    await test.step('Sort WhatsApp general statistic table by read', async () => {
      await this.readHeader.click();
      await this.waitIdle();
    });
  }

  async sortByFailed() {
    await test.step('Sort WhatsApp general statistic table by failed', async () => {
      await this.failedHeader.click();
      await this.waitIdle();
    });
  }

  async sortByPrice() {
    await test.step('Sort WhatsApp general statistic table by price', async () => {
      await this.priceHeader.click();
      await this.waitIdle();
    });
  }

  async sortByTimeFrom() {
    await test.step('Sort WhatsApp general statistic table by time from', async () => {
      await this.timeFromHeader.click();
      await this.waitIdle();
    });
  }

  async sortByTimeTo() {
    await test.step('Sort WhatsApp general statistic table by time to', async () => {
      await this.timeToHeader.click();
      await this.waitIdle();
    });
  }

  async exportReport(): Promise<Download> {
    return test.step('Export WhatsApp general statistic report', async () => {
      const downloadPromise = this.page.waitForEvent('download');
      await this.exportButton.click();
      return downloadPromise;
    });
  }

  async expectSummaryDisplayed() {
    await test.step('Expect WhatsApp general statistic summary displayed', async () => {
      await expect(this.helpButton).toBeVisible();
      await expect(this.searchButton).toBeVisible();
      await expect(this.resetButton).toBeVisible();
      await expect(this.exportButton).toBeVisible();
      await expect(this.directionFilter).toBeVisible();
      await expect(this.timeRangeFilter).toBeVisible();
      await expect(this.daySelect).toBeVisible();
      await expect(this.groupingFilter).toBeVisible();
      expect(await this.getRowsCount()).toBeGreaterThan(0);
      expect(await this.getPageReport()).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const firstRow = await this.getFirstRowSummary();
      expect(firstRow.index).toMatch(/^\d+$/);
      expect(firstRow.period).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(firstRow.sent).toMatch(/^\d+$/);
      expect(firstRow.delivered).toMatch(/^\d+$/);
      expect(firstRow.read).toMatch(/^\d+$/);
      expect(firstRow.failed).toMatch(/^\d+$/);
      expect(firstRow.price).toMatch(/^€\s*\d+(\.\d+)?$/);
      expect(firstRow.timeFrom).toMatch(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/);
      expect(firstRow.timeTo).toMatch(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/);

      const totals = await this.getTotals();
      expect(totals.sent).toMatch(/^\d+$/);
      expect(totals.delivered).toMatch(/^\d+$/);
      expect(totals.read).toMatch(/^\d+$/);
      expect(totals.failed).toMatch(/^\d+$/);
      expect(totals.price).toMatch(/^€\s*\d+(\.\d+)?$/);
    });
  }

  async expectSortedBySentAsc() {
    await test.step('Expect WhatsApp general statistic sent sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 2);
          const normalized = values.map((value) => Number(value));
          const sorted = [...normalized].sort((left, right) => left - right);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedBySentDesc() {
    await test.step('Expect WhatsApp general statistic sent sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 2);
          const normalized = values.map((value) => Number(value));
          const sorted = [...normalized].sort((left, right) => right - left);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPriceAsc() {
    await test.step('Expect WhatsApp general statistic price sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 7);
          const normalized = values.map((value) => Number(value.replace(/[^\d.]/g, '')));
          const sorted = [...normalized].sort((left, right) => left - right);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByPriceDesc() {
    await test.step('Expect WhatsApp general statistic price sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 7);
          const normalized = values.map((value) => Number(value.replace(/[^\d.]/g, '')));
          const sorted = [...normalized].sort((left, right) => right - left);
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByTimeFromAsc() {
    await test.step('Expect WhatsApp general statistic time from sorting ascending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 8);
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => left.localeCompare(right));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectSortedByTimeFromDesc() {
    await test.step('Expect WhatsApp general statistic time from sorting descending', async () => {
      await expect
        .poll(async () => {
          const values = await this.getTableColumnValues(this.tableRows, 8);
          const normalized = values.filter(Boolean);
          const sorted = [...normalized].sort((left, right) => right.localeCompare(left));
          return JSON.stringify(normalized) === JSON.stringify(sorted);
        })
        .toBeTruthy();
    });
  }

  async expectExportFilename(downloadFilename: string) {
    await test.step('Expect WhatsApp general statistic export filename', async () => {
      expect(downloadFilename).toBe('whatsapp_general_statistic.csv');
    });
  }
}

export type { WhatsAppGeneralStatisticRowSummary, WhatsAppGeneralStatisticTotals };
