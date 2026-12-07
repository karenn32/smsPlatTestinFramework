import { Page, Locator, expect, test } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  protected constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string) {
    await this.page.goto(path);
  }

  getByDataTest(id: string): Locator {
    return this.page.locator(`[data-test="${id}"]`);
  }

  async expectUrlContains(part: RegExp | string) {
    await expect(this.page).toHaveURL(part instanceof RegExp ? part : new RegExp(part));
  }

  async expectUrlNotContains(part: RegExp | string) {
    await expect(this.page).not.toHaveURL(part instanceof RegExp ? part : new RegExp(part));
  }

  async waitIdle(timeout = 10_000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  protected async getTableColumnValues(
    rowsLocator: Locator,
    columnIndex: number
  ): Promise<string[]> {
    const rows = await rowsLocator.all();
    if (!rows.length) return [];

    const values = await Promise.all(
      rows.map(async (row) => {
        const cell = row.locator('td').nth(columnIndex);
        return (await cell.innerText()).trim();
      })
    );

    return values;
  }

  protected async waitForTableColumnValuesChange(
    rowsLocator: Locator,
    columnIndex: number,
    previousValues: string[],
    timeout = 10_000
  ): Promise<void> {
    await expect
      .poll(async () => this.getTableColumnValues(rowsLocator, columnIndex), { timeout })
      .not.toEqual(previousValues);
  }

  private assertSortedNumeric(values: number[], direction: 'asc' | 'desc'): void {
    const sorted = [...values].sort((a, b) => a - b);
    if (direction === 'desc') {
      sorted.reverse();
    }
    expect(values).toEqual(sorted);
  }

  private assertSortedLexical(values: string[], direction: 'asc' | 'desc'): void {
    const normalized = values.map((v) => v.toLowerCase());
    const sorted = [...normalized].sort((a, b) => a.localeCompare(b));
    if (direction === 'desc') {
      sorted.reverse();
    }
    expect(normalized).toEqual(sorted);
  }

  protected async expectNumericColumnSorted(
    rowsLocator: Locator,
    columnIndex: number,
    direction: 'asc' | 'desc'
  ): Promise<void> {
    const raw = await this.getTableColumnValues(rowsLocator, columnIndex);
    const numbers = raw.map((v) => Number(v)).filter((v) => !Number.isNaN(v));
    this.assertSortedNumeric(numbers, direction);
  }

  protected async expectTextColumnSorted(
    rowsLocator: Locator,
    columnIndex: number,
    direction: 'asc' | 'desc'
  ): Promise<void> {
    const values = await this.getTableColumnValues(rowsLocator, columnIndex);
    this.assertSortedLexical(values, direction);
  }

  protected async waitForTableReload(apiUrlPart: string): Promise<void> {
    const request = await this.page.waitForRequest(
      (r) => r.url().includes(apiUrlPart) && r.method() === 'GET'
    );
    const response = await request.response();
    if (!response) {
      throw new Error(`waitForTableReload: no response for ${apiUrlPart}`);
    }
    if (response.status() !== 200) {
      throw new Error(`waitForTableReload: ${apiUrlPart} responded ${response.status()}`);
    }
    await this.page.waitForTimeout(50);
  }

  protected async waitForTableReloadAndIdle(
    apiUrlPart: string,
    idleTimeout = 10_000
  ): Promise<void> {
    await this.waitForTableReload(apiUrlPart);
    await this.waitIdle(idleTimeout);
  }

  /**
   * Helper to verify sorting by header toggle.
   * Clicks header twice and verifies aria-sort attribute changes.
   */
  async expectSortToggle(header: Locator): Promise<void> {
    const before = await header.getAttribute('aria-sort');
    await header.click();
    const after1 = await header.getAttribute('aria-sort');
    expect(after1).not.toBe(before);

    await header.click();
    const after2 = await header.getAttribute('aria-sort');
    expect(after2).not.toBe(after1);
  }

  /**
   * Helper to get cell text from a specific row and column (1-based column index).
   */
  async getCellText(
    rowLocator: Locator,
    rowIndex: number,
    colIndex1Based: number
  ): Promise<string> {
    const row = rowLocator.nth(rowIndex);
    const text = await row.locator(`td:nth-child(${colIndex1Based})`).innerText();
    return text.trim();
  }

  async reload(timeout: number = 500){
    await this.page.waitForTimeout(timeout);
    await this.page.reload();
  }

  async verifyMessageIsVisible(phone: string, text: string, n = 1): Promise<void> {
    await test.step(`Verify ${text} #${n} is visible`, async () => {
      const row = this.page.locator('tr', { hasText: phone }).nth(n-1);
      const l = row.getByText(text);
      const maxRetries = 10;
      const retryInterval = 3000;

      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          await expect(l).toBeVisible();
          return;
        } catch {
          if (attempt < maxRetries - 1) {
            await this.page.waitForTimeout(retryInterval);
            await this.page.reload();
          } else {
            throw new Error(`Failed to verify '${text}' after ${maxRetries} attempts.`);
          }
        }
      }
      await this.page.waitForTimeout(1000);
    });
  }

  async verifyMessageIsNotVisible(phone: string, text: string, n = 1): Promise<void> {
    await test.step(`Verify ${text} #${n} is Not visible`, async () => {
      const row = this.page.locator('tr', { hasText: phone }).nth(n-1);
      const l = row.getByText(text);
      const maxRetries = 10;
      const retryInterval = 3000;

      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          await expect(l).not.toBeVisible();
          return;
        } catch {
          if (attempt < maxRetries - 1) {
            await this.page.waitForTimeout(retryInterval);
            await this.page.reload();
          } else {
            throw new Error(`Failed to verify '${text}' after ${maxRetries} attempts.`);
          }
        }
      }
      await this.page.waitForTimeout(1000);
    });
  }

  async verifyMenuItemVisible(id: string, visible = false) {
    if (visible) {
      await expect(this.getByDataTest(id).first()).toBeVisible();
    }else
    {
      await expect(this.getByDataTest(id).first()).not.toBeVisible();
    }
  }
}
