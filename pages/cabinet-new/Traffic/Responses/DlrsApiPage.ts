import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../../common/BasePage';
import { webBaseUrl } from '../../../../config';

export class DlrsApiPage extends BasePage {
  // Column headers (explicit data-test)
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

  // Filter fields
  readonly filterSender: Locator;
  readonly filterPhone: Locator;
  readonly filterContent: Locator;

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
    this.card = this.getByDataTest('state-api-page-card');

    this.filtersPanel = this.getByDataTest('state-api-filters');
    this.primitiveFiltersSearchBtn = this.getByDataTest('primitive-filters-search-btn');
    this.primitiveFiltersResetBtn = this.getByDataTest('primitive-filters-reset-btn');

    this.filterSender = this.getByDataTest('filter-sender');
    this.filterPhone = this.getByDataTest('filter-phone');
    this.filterContent = this.getByDataTest('filter-content');

    this.tableRoot = this.getByDataTest('state-api-table-root');
    this.tableBody = this.getByDataTest('state-api-table-tbody');

    this.columnIdHeader = this.getByDataTest('column-id-state');
    this.columnPhoneHeader = this.getByDataTest('column-phone');
    this.columnContentHeader = this.getByDataTest('column-content');
    this.columnTimeSubmitHeader = this.getByDataTest('column-time-submit');

    this.paginatorRoot = this.getByDataTest('state-api-table-paginator-root').first();
    this.firstPageBtn = this.getByDataTest('state-api-table-first-page').first();
    this.prevPageBtn = this.getByDataTest('state-api-table-prev-page').first();
    this.nextPageBtn = this.getByDataTest('state-api-table-next-page').first();
    this.lastPageBtn = this.getByDataTest('state-api-table-last-page').first();
    this.pageButtons = this.getByDataTest('state-api-table-page-button');
    this.pageReport = this.getByDataTest('state-api-table-page-report').first();
  }

  async gotoDlrsApi(): Promise<void> {
    await this.goto(`${webBaseUrl}/traffic/responses/state-api`);
    await this.tableRoot.waitFor();
  }

  async open(): Promise<void> {
    await this.gotoDlrsApi();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.content).toBeVisible();
    await expect(this.card).toBeVisible();
    await expect(this.filtersPanel).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
    await expect(this.paginatorRoot).toBeVisible();
  }

  get tableRows(): Locator {
    return this.tableBody.locator('tr');
  }

  getTableRow(index: number): Locator {
    return this.getByDataTest(`state-api-table-row-${index}`);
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

  private assertSortedLexicalNormalized(
    values: string[],
    direction: 'asc' | 'desc',
    normalize: (value: string) => string
  ): void {
    const collator = new Intl.Collator(undefined, { sensitivity: 'base' });
    const normalized = values.map((v) => normalize(v));
    const sorted = [...normalized].sort((a, b) => collator.compare(a, b));
    if (direction === 'desc') {
      sorted.reverse();
    }
    expect(normalized).toEqual(sorted);
  }

  private normalizePhoneForSort(value: string): string {
    return value.replace(/\D+/g, '').trim();
  }

  private normalizeContentForSort(value: string): string {
    // The UI often shows a separate "Show more" affordance; remove it from comparisons.
    const cleaned = value
      .replace(/\s*show more\s*$/i, '')
      .replace(/\s+/g, ' ')
      .trim();

    // Make comparisons stable across locales/diacritics (Turkish dotted/dotless i, etc.).
    return cleaned
      .toLowerCase()
      .replace(/ı/g, 'i')
      .normalize('NFKD')
      .replace(/\p{M}+/gu, '')
      .trim();
  }

  private async getPhoneValuesForSort(): Promise<string[]> {
    const rows = await this.tableRows.all();
    if (!rows.length) return [];
    return Promise.all(
      rows.map(async (row) => (await row.locator('[data-test="phone-value"]').innerText()).trim())
    );
  }

  private async getContentValuesForSort(): Promise<string[]> {
    const rows = await this.tableRows.all();
    if (!rows.length) return [];
    return Promise.all(
      rows.map(async (row) =>
        (await row.locator('[data-test="text-sms-content"]').innerText()).trim()
      )
    );
  }

  private async expectPhoneSorted(direction: 'asc' | 'desc'): Promise<void> {
    const values = await this.getPhoneValuesForSort();
    this.assertSortedLexicalNormalized(values, direction, (v) => this.normalizePhoneForSort(v));
  }

  private async expectContentSorted(direction: 'asc' | 'desc'): Promise<void> {
    const values = await this.getContentValuesForSort();
    this.assertSortedLexicalNormalized(values, direction, (v) => this.normalizeContentForSort(v));
  }

  async ensureSortedByPhone(direction: 'asc' | 'desc'): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnPhoneHeader);

    for (let attempt = 0; attempt < 3; attempt++) {
      await this.waitIdle();
      try {
        await this.expectPhoneSorted(direction);
        return;
      } catch (e) {
        if (attempt === 2) throw e;
        await this.clickHeaderAndWaitColumnChange(this.columnPhoneHeader, idx);
      }
    }
  }

  async ensureSortedByContent(direction: 'asc' | 'desc'): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnContentHeader);

    for (let attempt = 0; attempt < 3; attempt++) {
      await this.waitIdle();
      try {
        await this.expectContentSorted(direction);
        return;
      } catch (e) {
        if (attempt === 2) throw e;
        await this.clickHeaderAndWaitColumnChange(this.columnContentHeader, idx);
      }
    }
  }

  // ====================== Sorting Methods ======================

  async sortById(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnIdHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnIdHeader, idx);
  }

  async sortByPhone(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnPhoneHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnPhoneHeader, idx);
  }

  async sortByContent(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnContentHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnContentHeader, idx);
  }

  async sortByTimeSubmit(): Promise<void> {
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnTimeSubmitHeader);
    await this.clickHeaderAndWaitColumnChange(this.columnTimeSubmitHeader, idx);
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

  async expectSortedByPhoneAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectPhoneSorted('asc');
  }

  async expectSortedByPhoneDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectPhoneSorted('desc');
  }

  async expectSortedByContentAsc(): Promise<void> {
    await this.waitIdle();
    await this.expectContentSorted('asc');
  }

  async expectSortedByContentDesc(): Promise<void> {
    await this.waitIdle();
    await this.expectContentSorted('desc');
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
    const idx = await this.getColumnIndex0BasedFromHeader(this.columnTimeSubmitHeader);
    const raw = await this.getTableColumnValues(this.tableRows, idx);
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

  // ====================== Row Helpers ======================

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
    const text = await row0.locator('[data-test="text-sms-content"]').innerText();
    return text.trim();
  }

  // ====================== Pagination ======================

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

  // ====================== Filters ======================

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
