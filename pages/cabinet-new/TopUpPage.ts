import { expect } from '@playwright/test';
import { BasePage } from '../common/BasePage';

export class TopUpPage extends BasePage {

  async verifyIsOpen() {
    const l = this.page.locator(`[data-test="page-title"]:has-text('Top Up Balance')`);
    await expect(l).toBeVisible();
  }

  async clickOnCapitalistPM() {
    const l = this.page.locator('li[title="Capitalist payments"]');
    await l.click();
  }

  async fillPayment() {
    const amountInput = this.page.locator('input[placeholder="Or enter amount"]');
    await amountInput.click()
    await amountInput.press('5')
    await amountInput.press('0')
  }

  async verifyTopUpAmountIs(s: string) {
    const amount = this.page.locator(`p[data-test="top-up-amount-value"]:has-text('${s}')`);
    await expect(amount).toBeVisible()
  }

  async verifyTotalTpPay(s: string) {
    const amount = this.page.locator(`span[data-test="total-to-pay-value"]:has-text('€ ${s}')`);
    await expect(amount).toBeVisible()
  }

  async getCommissionValue() {
    const commission = this.page.locator(`span[data-test="commission-label"]`);
    const commissionText = await commission.textContent();
    const numericString = commissionText ? commissionText.trim().replace(/^\D+/, '') : '0';
    return parseFloat(parseFloat(numericString).toFixed(2));
  }

  async clickPay() {
    const payBtn = this.page.locator(`button[data-test="proceed-to-payment-button"]`);
    await payBtn.click();
  }

  async verifyToast(s: string) {
    const toast = this.page.locator(`span[data-test="flash-alert-message"]:has-text("${s}")`);
    await expect(toast).toBeVisible();
  }

  async clickOnAmount(s: string) {
    const amountBtn = this.page.locator(`button[data-test="preset-amount-${s}"]`);
    await amountBtn.click();
  }

  async verifyCapitalistPMisOpen() {
    const l = this.page.locator(`img[alt="Capitalist Logo"]`);
    await expect(l).toBeVisible({timeout: 15_000});
  }

  async verifyTextIsVisible(s: string) {
    const l = this.page.locator(`h5:has-text("${s}")`);
    await expect(l).toBeVisible();
  }
}
