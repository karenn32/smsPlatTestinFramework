import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';


export class WhatsAppAccessPage extends BasePage {
  readonly requestBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.requestBtn = this.getByDataTest('send-request-button');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.requestBtn).toBeVisible();
  }
}
