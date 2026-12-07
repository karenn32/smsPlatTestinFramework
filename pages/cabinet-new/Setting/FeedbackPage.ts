import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';


export class FeedbackPage extends BasePage {
  readonly card: Locator;

  constructor(page: Page) {
    super(page);
    this.card = this.getByDataTest('feedback-title');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.card).toBeVisible();
  }
}
