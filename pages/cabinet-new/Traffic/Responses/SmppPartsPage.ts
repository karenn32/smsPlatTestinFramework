import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from '../../../common/BasePage';
import { webBaseUrl } from '../../../../config';

type SortDirection = 'asc' | 'desc';

export class SmppPartsPage extends BasePage {
  readonly page: Page;

  readonly pageCard: Locator;
  readonly filtersRoot: Locator;
  readonly tableRoot: Locator;
  readonly tableBody: Locator;
  readonly paginatorRoot: Locator;
  readonly pageReport: Locator;
  readonly nextPageBtn: Locator;
  readonly prevPageBtn: Locator;

  readonly phoneFilter: Locator;
  readonly senderFilter: Locator;
  readonly sequenceFilter: Locator;
  readonly searchBtn: Locator;
  readonly resetBtn: Locator;

  readonly idStateHeader: Locator;
  readonly senderHeader: Locator;
  readonly textSmsHeader: Locator;
  readonly partsHeader: Locator;
  readonly sequenceHeader: Locator;
  readonly createdAtHeader: Locator;

  readonly senderCell: Locator;
  readonly phoneCell: Locator;
  readonly textSmsCell: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.pageCard = this.getByDataTest('smpp-parts-page-card');
    this.filtersRoot = this.getByDataTest('smpp-parts-filters');
    this.tableRoot = this.getByDataTest('smpp-parts-table-root');
    this.tableBody = this.getByDataTest('smpp-parts-table-tbody');

    this.paginatorRoot = this.getByDataTest('smpp-parts-table-paginator-root').first();
    this.pageReport = this.getByDataTest('smpp-parts-table-page-report').first();
    this.nextPageBtn = this.getByDataTest('smpp-parts-table-next-page').first();
    this.prevPageBtn = this.getByDataTest('smpp-parts-table-prev-page').first();

    this.phoneFilter = this.getByDataTest('filter-phone');
    this.senderFilter = this.getByDataTest('filter-sender');
    this.sequenceFilter = this.getByDataTest('filter-sequence');
    this.searchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.resetBtn = this.getByDataTest('primitive-filters-reset-btn');

    this.idStateHeader = this.getByDataTest('column-id-turn-parts');
    this.senderHeader = this.getByDataTest('column-sender');
    this.textSmsHeader = this.getByDataTest('column-text-sms');
    this.partsHeader = this.getByDataTest('column-parts');
    this.sequenceHeader = this.getByDataTest('column-sequence');
    this.createdAtHeader = this.getByDataTest('column-created-at');

    this.senderCell = this.getByDataTest('sender-value');
    this.phoneCell = this.getByDataTest('phone-value');
    this.textSmsCell = this.getByDataTest('text-sms-content');
  }

  async gotoSmppParts() {
    await this.page.goto(`${webBaseUrl}/traffic/responses/state-smpp/smpp-parts`);
  }

  async open() {
    await this.gotoSmppParts();
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.pageCard).toBeVisible();
    await expect(this.filtersRoot).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
    await expect(this.paginatorRoot).toBeVisible();
    await this.waitIdle();
  }

  async expectHasRows() {
    const rows = this.tableBody.locator('tr');
    await expect(rows.first()).toBeVisible();
  }

  private isSorted<T>(values: T[], direction: SortDirection, compare: (a: T, b: T) => number) {
    for (let i = 1; i < values.length; i++) {
      const cmp = compare(values[i - 1], values[i]);
      if (direction === 'asc' && cmp > 0) return false;
      if (direction === 'desc' && cmp < 0) return false;
    }
    return true;
  }

  async sortByIdState() {
    await this.idStateHeader.click();
    await this.waitIdle();
  }

  async sortBySender() {
    await this.senderHeader.click();
    await this.waitIdle();
  }

  async sortByTextSms() {
    await this.textSmsHeader.click();
    await this.waitIdle();
  }

  async sortByParts() {
    await this.partsHeader.click();
    await this.waitIdle();
  }

  async sortBySequence() {
    await this.sequenceHeader.click();
    await this.waitIdle();
  }

  async sortByCreatedAt() {
    await this.createdAtHeader.click();
    await this.waitIdle();
  }

  async expectSortedByIdStateAsc() {
    await this.expectColumnSortedNumeric(0, 'asc');
  }

  async expectSortedByIdStateDesc() {
    await this.expectColumnSortedNumeric(0, 'desc');
  }

  async ensureSortedByIdState(direction: SortDirection) {
    await this.ensureNumericSorted(this.idStateHeader, 0, direction);
  }

  async expectSortedBySequenceAsc() {
    const sequenceIndex = 5; // ID State, Sender, Phone, Text SMS, Parts, Sequence, Created At
    await this.expectColumnSortedNumeric(sequenceIndex, 'asc');
  }

  async expectSortedBySequenceDesc() {
    const sequenceIndex = 5;
    await this.expectColumnSortedNumeric(sequenceIndex, 'desc');
  }

  async ensureSortedBySequence(direction: SortDirection) {
    const sequenceIndex = 5;
    await this.ensureNumericSorted(this.sequenceHeader, sequenceIndex, direction);
  }

  async expectSortedByCreatedAtAsc() {
    const createdAtIndex = 6;
    await this.expectColumnSortedDateTime(createdAtIndex, 'asc');
  }

  async expectSortedByCreatedAtDesc() {
    const createdAtIndex = 6;
    await this.expectColumnSortedDateTime(createdAtIndex, 'desc');
  }

  async ensureSortedByCreatedAt(direction: SortDirection) {
    const createdAtIndex = 6;
    await this.ensureDateTimeSorted(this.createdAtHeader, createdAtIndex, direction);
  }

  private parseUiDateTimeToMs(value: string): number {
    // Expected: YYYY-MM-DD HH:mm:ss
    const trimmed = value.trim();
    const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/);
    if (!match) return Number.NaN;
    const [, y, m, d, hh, mm, ss] = match;
    return Date.UTC(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss));
  }

  private async expectColumnSortedDateTime(columnIndex: number, direction: SortDirection) {
    const values = await this.getColumnValuesByIndex(columnIndex);
    const msValues = values.map((v) => this.parseUiDateTimeToMs(v)).filter((v) => !Number.isNaN(v));

    expect(msValues.length).toBeGreaterThan(1);

    const sorted = [...msValues].sort((a, b) => a - b);
    if (direction === 'desc') sorted.reverse();
    expect(msValues).toEqual(sorted);
  }

  private async ensureNumericSorted(
    header: Locator,
    columnIndex: number,
    direction: SortDirection
  ) {
    // Sorting can be async and the table may momentarily contain mixed old/new rows.
    // Strategy: try current state first, then click up to 3 times and poll until the data is truly sorted.
    const waitSorted = async () => {
      await expect
        .poll(
          async () => {
            const nums = await this.getNumericColumnValuesByIndex(columnIndex);
            if (nums.length < 2) return false;
            return this.isSorted(nums, direction, (a, b) => a - b);
          },
          { timeout: 5_000 }
        )
        .toBe(true);
    };

    try {
      await waitSorted();
      return;
    } catch {
      // ignore
    }

    for (let attempt = 0; attempt < 3; attempt++) {
      await header.click();
      await this.waitIdle();

      try {
        await waitSorted();
        return;
      } catch {
        // keep trying
      }
    }

    await this.expectColumnSortedNumeric(columnIndex, direction);
  }

  private async ensureDateTimeSorted(
    header: Locator,
    columnIndex: number,
    direction: SortDirection
  ) {
    const waitSorted = async () => {
      await expect
        .poll(
          async () => {
            const values = await this.getColumnValuesByIndex(columnIndex);
            const msValues = values
              .map((v) => this.parseUiDateTimeToMs(v))
              .filter((v) => !Number.isNaN(v));
            if (msValues.length < 2) return false;
            return this.isSorted(msValues, direction, (a, b) => a - b);
          },
          { timeout: 5_000 }
        )
        .toBe(true);
    };

    try {
      await waitSorted();
      return;
    } catch {
      // ignore
    }

    for (let attempt = 0; attempt < 3; attempt++) {
      await header.click();
      await this.waitIdle();

      try {
        await waitSorted();
        return;
      } catch {
        // keep trying
      }
    }

    await this.expectColumnSortedDateTime(columnIndex, direction);
  }

  private async getColumnValuesByIndex(columnIndex: number): Promise<string[]> {
    const rows = this.tableBody.locator('tr');
    const count = await rows.count();
    const values: string[] = [];
    for (let i = 0; i < count; i++) {
      values.push((await rows.nth(i).locator('td').nth(columnIndex).innerText()).trim());
    }
    return values;
  }

  private async getNumericColumnValuesByIndex(columnIndex: number): Promise<number[]> {
    const values = await this.getColumnValuesByIndex(columnIndex);
    return values
      .map((v) =>
        Number(
          String(v)
            .replace(/\s+/g, '')
            .replace(/[^0-9.-]/g, '')
        )
      )
      .filter((v) => Number.isFinite(v));
  }

  private async expectColumnSortedNumeric(columnIndex: number, direction: SortDirection) {
    const nums = await this.getNumericColumnValuesByIndex(columnIndex);
    expect(nums.length).toBeGreaterThan(1);
    const sorted = [...nums].sort((a, b) => a - b);
    if (direction === 'desc') sorted.reverse();
    expect(nums).toEqual(sorted);
  }

  async goToNextPage() {
    await this.nextPageBtn.click();
    await this.waitIdle();
  }

  async goToPrevPage() {
    await this.prevPageBtn.click();
    await this.waitIdle();
  }

  async getCurrentPageNumber(): Promise<number> {
    const currentBtn = this.paginatorRoot.locator('button[aria-current="page"]').first();
    const text = (await currentBtn.innerText()).trim();
    const n = Number(text);
    return Number.isFinite(n) ? n : Number.NaN;
  }

  async setPhone(value: string) {
    await this.phoneFilter.fill(value);
  }

  async setSender(value: string) {
    await this.senderFilter.fill(value);
  }

  async setSequence(value: string) {
    await this.sequenceFilter.fill(value);
  }

  async clickSearch() {
    await this.searchBtn.click();
    await this.waitIdle();
  }

  async clickReset() {
    await this.resetBtn.click();
    await this.waitIdle();
  }

  async expectFiltersCleared() {
    await expect(this.phoneFilter).toHaveValue('');
    await expect(this.senderFilter).toHaveValue('');
    await expect(this.sequenceFilter).toHaveValue('');
  }

  async getFirstRowIdState(): Promise<string> {
    const row = this.getByDataTest('smpp-parts-table-row-0');
    return (await row.locator('td').first().innerText()).trim();
  }

  async getFirstRowSender(): Promise<string> {
    const row = this.getByDataTest('smpp-parts-table-row-0');
    return (await row.locator('[data-test="sender-value"]').innerText()).trim();
  }

  async getFirstRowPhone(): Promise<string> {
    const row = this.getByDataTest('smpp-parts-table-row-0');
    return (await row.locator('[data-test="phone-value"]').innerText()).trim();
  }

  async getFirstRowSequence(): Promise<string> {
    const row = this.getByDataTest('smpp-parts-table-row-0');
    const sequenceIndex = 5;
    return (await row.locator('td').nth(sequenceIndex).innerText()).trim();
  }
}
