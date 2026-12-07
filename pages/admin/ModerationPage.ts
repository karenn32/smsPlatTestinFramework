import { BasePage } from '../common/BasePage';
import { expect, test } from '@playwright/test';

export class ModerationPage extends BasePage {

  async approveSender(senderName: string) {
    const row = this.page.locator('tr', { hasText: senderName });
    const approveBtn = row.locator('a', { hasText: 'Approve' });
    await approveBtn.click();
    await this.page.getByRole('button', { name: 'Ok' }).click();
  }
}
