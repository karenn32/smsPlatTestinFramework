import { expect } from '@playwright/test';
import { BasePage } from '../common/BasePage';

export class DashboardPage extends BasePage {

  async verifySentIs(s: string) {
    const sent = this.page.locator(`span[data-test="kpi-card-value"]`).first();
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }

  async verifySentTrendIs(s: string) {
    const sent = this.page.locator(`b[data-test="kpi-card-percent"]`).first();
    await expect(sent).toBeVisible({ timeout: 15_000 });

    const t = (await sent.textContent()) ?? '';
    const cleaned = t.replace(/%/g, '').trim();
    const num = parseFloat(cleaned);
    const result = Number.isFinite(num) ? `${num.toFixed(2)}%` : '0.00%';

    await expect(result).toBe(s);
  }

  async verifyDeliveryRateIs(s: string) {
    const sent = this.page.locator(`span[data-test="kpi-card-value"]`).nth(1);
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }

  async verifyDeliveryTrendIs(s: string) {
    const sent = this.page.locator(`b[data-test="kpi-card-percent"]`).nth(1);
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }

  async verifyFailureRateIs(s: string) {
    const sent = this.page.locator(`span[data-test="kpi-card-value"]`).nth(2);
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }

  async verifyFailureTrendIs(s: string) {
    const sent = this.page.locator(`b[data-test="kpi-card-percent"]`).nth(2);
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }

  async verifyExpiredRateIs(s: string) {
    const sent = this.page.locator(`span[data-test="kpi-card-value"]`).nth(3);
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }

  async verifyExpiredTrendIs(s: string) {
    const sent = this.page.locator(`b[data-test="kpi-card-percent"]`).nth(3);
    await expect(sent).toBeVisible({ timeout: 15_000 });
    await expect(sent).toHaveText(s, { timeout: 15_000 });
  }
}
