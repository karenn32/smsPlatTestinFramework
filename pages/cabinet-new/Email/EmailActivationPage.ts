import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';


export class EmailActivationPage extends BasePage {
  readonly card: Locator;

  constructor(page: Page) {
    super(page);
    this.card = this.getByDataTest('registration-info-panel');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.card).toBeVisible();
  }
}
