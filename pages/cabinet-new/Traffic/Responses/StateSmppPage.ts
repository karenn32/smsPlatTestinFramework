import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../../common/BasePage';
import { webBaseUrl } from '../../../../config';

export class StateSmppPage extends BasePage {
  readonly columns = {
    id: 1,
    sender: 2,
    direction: 3,
    phone: 4,
    content: 5,
    status: 6,
    timeSubmit: 7,
    parts: 8,
    numSend: 9,
  } as const;

  private readonly tableSortColumns = {
    id: 0,
    sender: 1,
    direction: 2,
    phone: 3,
    content: 4,
    status: 5,
    timeSubmit: 6,
    parts: 7,
    numSend: 8,
  } as const;

  // Column headers
  readonly columnIdHeader: Locator;
  readonly columnPhoneHeader: Locator;
  readonly columnContentHeader: Locator;
  readonly columnTimeSubmitHeader: Locator;

  // Main container
  readonly content: Locator;
  readonly card: Locator;

  // Filters panel
  readonly filtersPanel: Locator;
  readonly primitiveFiltersSearchBtn: Locator;
  readonly primitiveFiltersResetBtn: Locator;
  readonly primitiveFiltersToggleIcon: Locator;

  // Action buttons
  readonly actionResendAllBtn: Locator;

  // Filter fields
  readonly filterSender: Locator;
  readonly filterDirectionSelect: Locator;
  readonly filterPhone: Locator;
  readonly filterContent: Locator;
  readonly filterStatus: Locator;

  // Table
  readonly tableRoot: Locator;
  readonly tableBody: Locator;

  // Paginator (top/bottom exist, so use .first())
  readonly paginatorRoot: Locator;
  readonly paginatorContent: Locator;
  readonly firstPageBtn: Locator;
  readonly prevPageBtn: Locator;
  readonly pagesContainer: Locator;
  readonly nextPageBtn: Locator;
  readonly lastPageBtn: Locator;
  readonly pageButtons: Locator;
  readonly pageReport: Locator;
  readonly rowsPerPageDropdown: Locator;

  constructor(page: Page) {
    super(page);

    this.content = this.getByDataTest('content');
    this.card = this.getByDataTest('state-smpp-index-page-card');

    this.filtersPanel = this.getByDataTest('state-smpp-filters');
    this.primitiveFiltersSearchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.primitiveFiltersResetBtn = this.getByDataTest('primitive-filters-reset-btn');
    this.primitiveFiltersToggleIcon = this.getByDataTest('primitive-filters-toggle-icon');

    this.actionResendAllBtn = this.getByDataTest('action-button-resendAll');

    this.filterSender = this.getByDataTest('filter-sender');
    this.filterDirectionSelect = this.getByDataTest('filter-direction-select');
    this.filterPhone = this.getByDataTest('filter-phone');
    this.filterContent = this.getByDataTest('filter-content');
    this.filterStatus = this.getByDataTest('filter-status');

    this.tableRoot = this.getByDataTest('state-smpp-table-root');
    this.tableBody = this.getByDataTest('state-smpp-table-tbody');

    // Prefer explicit data-test for ID; other headers are addressed by column index.
    this.columnIdHeader = this.getByDataTest('column-id-state');
    this.columnPhoneHeader = this.getHeaderCell(this.columns.phone);
    this.columnContentHeader = this.getHeaderCell(this.columns.content);
    this.columnTimeSubmitHeader = this.getHeaderCell(this.columns.timeSubmit);

    this.paginatorRoot = this.getByDataTest('state-smpp-table-paginator-root').first();
    this.paginatorContent = this.getByDataTest('state-smpp-table-paginator-content').first();
    this.firstPageBtn = this.getByDataTest('state-smpp-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('state-smpp-table-prev-page').first();
    this.pagesContainer = this.getByDataTest('state-smpp-table-pages').first();
    this.nextPageBtn = this.getByDataTest('state-smpp-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('state-smpp-table-last-page').first();
    this.pageButtons = this.getByDataTest('state-smpp-table-page-button');
    this.pageReport = this.getByDataTest('state-smpp-table-page-report').first();
    this.rowsPerPageDropdown = this.getByDataTest(
      'state-smpp-table-rows-per-page-dropdown'
    ).first();
  }

  async gotoStateSmpp(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/responses/state-smpp`);
    await this.tableRoot.waitFor();
  }

  async open(): Promise<void> {
    await this.gotoStateSmpp();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.content).toBeVisible();
    await expect(this.card).toBeVisible();
    await expect(this.filtersPanel).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  get tableRows(): Locator {
    return this.tableBody.locator('tr');
  }

  private getHeaderCell(columnIndex1Based: number): Locator {
    return this.tableRoot
      .locator('thead tr')
      .first()
      .locator('th')
      .nth(columnIndex1Based - 1);
  }

  getTableRow(index: number): Locator {
    return this.getByDataTest(`state-smpp-table-row-${index}`);
  }

  async expectHasRows(): Promise<void> {
    await expect(this.getTableRow(0)).toBeVisible({ timeout: 10_000 });
  }

  async getFirstRowId(): Promise<string> {
    const row0 = this.getTableRow(0);
    const text = await row0.locator('td').first().innerText();
    return text.trim();
  }

  async getFirstRowSender(): Promise<string> {
    const row0 = this.getTableRow(0);
    const text = await row0.locator('[data-test="sender-value"]').innerText();
    return text.trim();
  }

  async getFirstRowPhone(): Promise<string> {
    const row0 = this.getTableRow(0);
    const text = await row0.locator('[data-test="phone-value"]').innerText();
    return text.trim();
  }

  async getFirstRowContent(): Promise<string> {
    const row0 = this.getTableRow(0);
    const text = await row0.locator('[data-test="content-value"]').innerText();
    return text.trim();
  }

  async getVisibleColumnTexts(columnIndex1Based: number): Promise<string[]> {
    const rows = await this.tableRows.all();
    if (!rows.length) return [];

    const values = await Promise.all(
      rows.map(async (row) => {
        const raw = await row
          .locator('td')
          .nth(columnIndex1Based - 1)
          .innerText();
        return raw.trim();
      })
    );

    return values;
  }

  // ====================== Sorting Methods (Incoming-style) ======================

  async sortById(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.id);
    await this.columnIdHeader.click();
    await this.maybeWaitAfterAction();
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.id, before);
  }

  async sortByPhone(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.phone);
    await this.columnPhoneHeader.click();
    await this.maybeWaitAfterAction();
    await this.waitForTableColumnValuesChange(this.tableRows, this.tableSortColumns.phone, before);
  }

  async sortByContent(): Promise<void> {
    const before = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.content);
    await this.columnContentHeader.click();
    await this.maybeWaitAfterAction();
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.content,
      before
    );
  }

  async sortByTimeSubmit(): Promise<void> {
    const before = await this.getTableColumnValues(
      this.tableRows,
      this.tableSortColumns.timeSubmit
    );
    await this.columnTimeSubmitHeader.click();
    await this.maybeWaitAfterAction();
    await this.waitForTableColumnValuesChange(
      this.tableRows,
      this.tableSortColumns.timeSubmit,
      before
    );
  }

  // ====================== Sort Expectations ======================

  async expectSortedByIdAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'asc');
  }

  async expectSortedByIdDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.id, 'desc');
  }

  async expectSortedByPhoneAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.phone, 'asc');
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectNumericColumnSorted(this.tableRows, this.tableSortColumns.phone, 'desc');
  }

  async expectSortedByContentAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.content, 'asc');
  }

  async expectSortedByContentDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTextColumnSorted(this.tableRows, this.tableSortColumns.content, 'desc');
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

  private async expectTimeSubmitSorted(direction: 'asc' | 'desc'): Promise<void> {
    const raw = await this.getTableColumnValues(this.tableRows, this.tableSortColumns.timeSubmit);
    const times = raw.map((v) => this.parseUiTimeToMs(v) ?? Number.NaN);
    expect(times.some((v) => !Number.isNaN(v))).toBeTruthy();
    this.assertSortedNumbersWithNaNLast(times, direction);
  }

  async expectSortedByTimeSubmitAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectTimeSubmitSorted('asc');
  }

  async expectSortedByTimeSubmitDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectTimeSubmitSorted('desc');
  }

  async getVisibleRowIds(): Promise<number[]> {
    const values = await this.getVisibleColumnTexts(this.columns.id);
    return values
      .map((raw) => {
        const n = Number(raw);
        return Number.isNaN(n) ? null : n;
      })
      .filter((v): v is number => v !== null);
  }

  private async waitForVisibleRowIdsChange(previous: number[], timeout = 10_000): Promise<void> {
    if (!previous.length) return;
    await expect.poll(async () => await this.getVisibleRowIds(), { timeout }).not.toEqual(previous);
  }

  private async waitForVisibleColumnTextsChange(
    columnIndex1Based: number,
    previous: string[],
    timeout = 10_000
  ): Promise<void> {
    if (!previous.length) return;
    await expect
      .poll(async () => await this.getVisibleColumnTexts(columnIndex1Based), { timeout })
      .not.toEqual(previous);
  }

  async clickColumnHeaderAndWaitReload(header: Locator, columnIndex1Based: number): Promise<void> {
    const before = await this.getVisibleColumnTexts(columnIndex1Based);
    await header.click();
    await this.maybeWaitAfterAction();
    await this.waitForVisibleColumnTextsChange(columnIndex1Based, before).catch(() => undefined);
  }

  async clickIdHeaderAndWaitReload(): Promise<void> {
    const before = await this.getVisibleRowIds();
    await this.columnIdHeader.click();
    await this.maybeWaitAfterAction();
    await this.waitForVisibleRowIdsChange(before).catch(() => undefined);
  }

  async goToNextPage(): Promise<void> {
    const before = await this.getVisibleRowIds();
    await this.nextPageBtn.click();
    await this.maybeWaitAfterAction();
    await this.waitForVisibleRowIdsChange(before).catch(() => undefined);
  }

  async goToPrevPage(): Promise<void> {
    const before = await this.getVisibleRowIds();
    await this.prevPageBtn.click();
    await this.maybeWaitAfterAction();
    await this.waitForVisibleRowIdsChange(before).catch(() => undefined);
  }

  private async maybeWaitAfterAction(): Promise<void> {
    await this.page.waitForLoadState('networkidle').catch(() => null);
    await this.page.waitForTimeout(150);
  }

  async clickSearch(): Promise<void> {
    await this.primitiveFiltersSearchBtn.click();
    await this.maybeWaitAfterAction();
  }

  async clickReset(): Promise<void> {
    await this.primitiveFiltersResetBtn.click();
    await this.maybeWaitAfterAction();
  }

  async setSender(value: string): Promise<void> {
    await this.filterSender.fill(value);
  }

  async setPhone(value: string): Promise<void> {
    await this.filterPhone.fill(value);
  }

  async setContent(value: string): Promise<void> {
    await this.filterContent.fill(value);
  }

  async expectFiltersCleared(): Promise<void> {
    await expect(this.filterSender).toHaveValue('');
    await expect(this.filterPhone).toHaveValue('');
    await expect(this.filterContent).toHaveValue('');
  }
}
