import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../../common/BasePage';
import { webBaseUrl } from '../../../../config';

export class StateRestapiPage extends BasePage {
  // Column headers (prefer explicit data-test)
  readonly columnIdHeader: Locator;
  readonly columnSenderHeader: Locator;
  readonly columnPhoneHeader: Locator;
  readonly columnTimeChangeStateHeader: Locator;
  readonly columnStatusHeader: Locator;

  // Main container
  readonly content: Locator;
  readonly card: Locator;

  // Table
  readonly tableRoot: Locator;
  readonly tableBody: Locator;

  // Paginator (top/bottom exist, so use .first())
  readonly paginatorRoot: Locator;
  readonly firstPageBtn: Locator;
  readonly prevPageBtn: Locator;
  readonly nextPageBtn: Locator;
  readonly lastPageBtn: Locator;
  readonly pageButtons: Locator;
  readonly pageReport: Locator;

  constructor(page: Page) {
    super(page);

    this.content = this.getByDataTest('content');
    this.card = this.getByDataTest('state-restapi-page-card');

    this.tableRoot = this.getByDataTest('state-restapi-table-root');
    this.tableBody = this.getByDataTest('state-restapi-table-tbody');

    this.columnIdHeader = this.getByDataTest('column-id-state');
    this.columnSenderHeader = this.getByDataTest('column-sender');
    this.columnPhoneHeader = this.getByDataTest('column-phone');
    this.columnTimeChangeStateHeader = this.getByDataTest('column-time-change-state');
    this.columnStatusHeader = this.getByDataTest('column-status');

    this.paginatorRoot = this.getByDataTest('state-restapi-table-paginator-root').first();
    this.firstPageBtn = this.getByDataTest('state-restapi-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('state-restapi-table-prev-page').first();
    this.nextPageBtn = this.getByDataTest('state-restapi-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('state-restapi-table-last-page').first();
    this.pageButtons = this.getByDataTest('state-restapi-table-page-button');
    this.pageReport = this.getByDataTest('state-restapi-table-page-report').first();
  }

  async gotoStateRestapi(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/responses/state-restapi`);
    await this.tableRoot.waitFor();
  }

  async open(): Promise<void> {
    await this.gotoStateRestapi();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.content).toBeVisible();
    await expect(this.card).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
    await expect(this.paginatorRoot).toBeVisible();
  }

  get tableRows(): Locator {
    return this.tableBody.locator('tr');
  }

  getTableRow(index: number): Locator {
    return this.getByDataTest(`state-restapi-table-row-${index}`);
  }

  async expectHasRows(): Promise<void> {
    await expect(this.getTableRow(0)).toBeVisible({ timeout: 10_000 });
  }

  private async maybeWaitAfterAction(): Promise<void> {
    await this.page.waitForLoadState('networkidle').catch(() => null);
    await this.page.waitForTimeout(150);
  }

  private async getColumnIndex0BasedFromHeader(header: Locator): Promise<number> {
    const idx = await header.evaluate((el) => {
      const th = el.closest('th') as HTMLTableCellElement | null;
      if (!th) return -1;
      return th.cellIndex;
    });
    if (idx < 0) {
      throw new Error('Unable to determine column index from header');
    }
    return idx;
  }

  private async clickHeaderAndWaitColumnChange(header: Locator, columnIndex0Based: number) {
    const before = await this.getTableColumnValues(this.tableRows, columnIndex0Based);
    await header.click();
    await this.maybeWaitAfterAction();
    await this.waitForTableColumnValuesChange(this.tableRows, columnIndex0Based, before).catch(
      () => undefined
    );
  }

  // ====================== Sorting Methods (POM-driven) ======================

  async sortById(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnIdHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnIdHeader, idx);
  }

  async sortBySender(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnSenderHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnSenderHeader, idx);
  }

  async sortByPhone(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnPhoneHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnPhoneHeader, idx);
  }

  async sortByStatus(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnStatusHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnStatusHeader, idx);
  }

  async sortByTimeChangeState(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnTimeChangeStateHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnTimeChangeStateHeader, idx);
  }

  // ====================== Sort Expectations ======================

  async expectSortedByIdAsc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnIdHeader);
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, idx, 'asc');
  }

  async expectSortedByIdDesc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnIdHeader);
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, idx, 'desc');
  }

  async expectSortedBySenderAsc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnSenderHeader);
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, idx, 'asc');
  }

  async expectSortedBySenderDesc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnSenderHeader);
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, idx, 'desc');
  }

  async expectSortedByPhoneAsc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnPhoneHeader);
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, idx, 'asc');
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnPhoneHeader);
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, idx, 'desc');
  }

  async expectSortedByStatusAsc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnStatusHeader);
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, idx, 'asc');
  }

  async expectSortedByStatusDesc(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnStatusHeader);
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, idx, 'desc');
  }

  private parseUiTimeToMs(value: string): number | null {
    const s = value.trim();
    if (!s) return null;

    // yyyy-mm-dd HH:mm:ss
    const isoLike = s.match(
      /^([0-9]{4})-([0-9]{2})-([0-9]{2})[ T]([0-9]{2}):([0-9]{2})(?::([0-9]{2}))?/
    );
    if (isoLike) {
      const [, yyyy, mm, dd, hh, mi, ss = '0'] = isoLike;
      const ms = Date.parse(`${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}`);
      return Number.isNaN(ms) ? null : ms;
    }

    // dd.mm.yyyy HH:mm:ss
    const ruLike = s.match(
      /^([0-9]{2})\.([0-9]{2})\.([0-9]{4})[ T]([0-9]{2}):([0-9]{2})(?::([0-9]{2}))?/
    );
    if (ruLike) {
      const [, dd, mm, yyyy, hh, mi, ss = '0'] = ruLike;
      const ms = Date.parse(`${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}`);
      return Number.isNaN(ms) ? null : ms;
    }

    const ms = Date.parse(s);
    return Number.isNaN(ms) ? null : ms;
  }

  private assertSortedNumbersWithNaNLast(values: number[], direction: 'asc' | 'desc'): void {
    const sorted = [...values].sort((a, b) => {
      const aNan = Number.isNaN(a);
      const bNan = Number.isNaN(b);
      if (aNan && bNan) return 0;
      if (aNan) return 1;
      if (bNan) return -1;
      return a - b;
    });
    if (direction === 'desc') {
      sorted.reverse();
    }
    expect(values).toEqual(sorted);
  }

  private async expectTimeChangeStateSorted(direction: 'asc' | 'desc'): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnTimeChangeStateHeader);
    const raw = await this.getTableColumnValues(this.tableRows, idx);
    const times = raw.map((v) => this.parseUiTimeToMs(v) ?? Number.NaN);
    expect(times.some((v) => !Number.isNaN(v))).toBeTruthy();
    this.assertSortedNumbersWithNaNLast(times, direction);
  }

  async expectSortedByTimeChangeStateAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTimeChangeStateSorted('asc');
  }

  async expectSortedByTimeChangeStateDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTimeChangeStateSorted('desc');
  }

  async getFirstRowId(): Promise<string> {
    const row0 = this.getTableRow(0);
    const text = await row0.locator('td').first().innerText();
    return text.trim();
  }

  async goToNextPage(): Promise<void> {
    const before = await this.getFirstRowId();
    await this.nextPageBtn.click();
    await this.maybeWaitAfterAction();
    await expect
      .poll(async () => await this.getFirstRowId(), { timeout: 10_000 })
      .not.toEqual(before);
  }

  async goToPrevPage(): Promise<void> {
    const before = await this.getFirstRowId();
    await this.prevPageBtn.click();
    await this.maybeWaitAfterAction();
    await expect
      .poll(async () => await this.getFirstRowId(), { timeout: 10_000 })
      .not.toEqual(before);
  }
}
