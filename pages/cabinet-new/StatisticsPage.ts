import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../common/BasePage';

export class StatisticsPage extends BasePage {

  readonly card: Locator;
  readonly tableRoot: Locator;

  constructor(page: Page) {
    super(page);
    this.card = this.page.locator('div[data-test="statistics-filters"]');
    this.tableRoot = this.getByDataTest('statistics-table-root');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.card).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  async verifyExportBtnVisible(visible = true) {
    const l = this.getByDataTest('action-button-export').first();
    if (visible) {
      await expect(l).toBeVisible();
    } else {
      await expect(l).not.toBeVisible();
    }
  }

  async selectDateRange(url: string) {
    await this.page.goto(url)
    await this.page.waitForLoadState("networkidle")
  }

  async getTotal(sent: string): Promise<string> {
    const total = this.page.locator(`span[data-test="${sent}-total"]`);
    await expect(total).toBeVisible({ timeout: 15_000 });
    return (await total.textContent())!;
  }

}
