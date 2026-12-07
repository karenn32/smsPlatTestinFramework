import { BasePage } from '../common/BasePage';
import {test } from '@playwright/test';

export class EmailModerationPage extends BasePage {

  async approveEmailCampaign(campaignName: string) {
    const row = this.page.locator('tr', { hasText: campaignName });
    const approveBtn = row.locator('a[title="Allow"]');
    await approveBtn.click();
    await this.page.getByRole('button', { name: 'Ok' }).click();
  }
}
