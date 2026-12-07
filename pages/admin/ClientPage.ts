import { BasePage } from '../common/BasePage';
import { test } from '@playwright/test';

export class ClientPage extends BasePage {

  async clickOnEditBtn() {
    await test.step(`Click Edit button`, async () => {
      const l = this.page.locator(`//a[normalize-space()='Edit']`);
      await l.click();
    });
  }

  async removeManager() {
    const l = this.page.locator(`button[title="Remove all items"]`);
    try {
      await l.first().click({ timeout: 5_000 });
    } catch {
      // No manager to remove or timeout
    }
  }

  async selectManager(manager: string) {
    await test.step(`Select manager ${manager}`, async () => {
      try {
        await this.page.getByRole('combobox', { name: 'Manager' }).click({ timeout: 5_000 });
        const l = this.page.locator('.select2-results__option', { hasText: manager });
        await l.click()
      } catch {
      }
    });
  }

  async save() {
    await test.step(`Click Save button`, async () => {
      const l = this.page.locator(`//button[text()='Save']`);
      await l.click();
      await this.page.waitForTimeout(3000)
    });
  }

  async clickOnDeleteBtn() {
    const l = this.page.locator(`//a[normalize-space()='Delete']`);
    await l.click();
  }

  async clickOnPaymentsTab() {
    const l = this.page.locator(`//a[normalize-space()='Payments']`);
    await l.click();
  }

  async clickOnCreatePaymentsLink() {
    const l = this.page.locator('a[href*="/clients/payment-create"]').nth(1);
    await l.click();
  }

  async createPaymentOfAmount(s: string) {
    const l = this.page.locator('input[name="SmsClientPayments[amount]"]');
    await l.fill(s);
    const saveBtn = this.page.locator('button[type="submit"].btn.btn-success');
    await saveBtn.click();
  }

  async clickOnCreatePaymentsLinkOnPaymentsPage() {
    const l = this.page.locator('a[href*="/clients/payment-create"]');
    await l.click();
  }
}
