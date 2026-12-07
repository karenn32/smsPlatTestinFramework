import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../common/BasePage';
import { webBaseUrl } from '../../config';

export class FeedbackPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;
  readonly helpPopoverButton: Locator;

  // ====== FORM ======
  readonly feedbackTitle: Locator;
  readonly messageInputWrapper: Locator;
  readonly messageTextarea: Locator;
  readonly messageError: Locator;
  readonly submitButton: Locator;

  // ====== SUCCESS TOAST ======
  readonly successAlert: Locator;
  readonly successMessage: Locator;
  readonly successAlertClose: Locator;

  // ====== FOOTER ======
  readonly footer: Locator;
  readonly version: Locator;

  constructor(page: Page) {
    super(page);

    this.layoutMain = this.getByDataTest('layout-main');
    this.generalData = this.getByDataTest('general-data');
    this.contentRoot = this.getByDataTest('content');

    this.breadcrumbs = this.getByDataTest('breadcrumbs');
    this.titleSection = this.getByDataTest('title-section');
    this.pageTitle = this.getByDataTest('page-title');
    this.helpPopoverButton = this.getByDataTest('page-help-popover-button');

    this.feedbackTitle = this.getByDataTest('feedback-title');
    this.messageInputWrapper = this.getByDataTest('feedback-message-input');
    this.messageTextarea = this.getByDataTest('textarea-input');
    this.messageError = this.messageInputWrapper.locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.submitButton = this.getByDataTest('feedback-submit-button');

    this.successAlert = this.getByDataTest('flash-alert-0');
    this.successMessage = this.getByDataTest('flash-alert-message');
    this.successAlertClose = this.getByDataTest('flash-alert-close');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open() {
    await this.goto(`${webBaseUrl}/feedbacks`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/feedbacks\b/, { timeout: 30_000 });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Leave Feedbacks');
    await expect(this.messageTextarea).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  // ====== ACTIONS ======

  async fillMessage(text: string) {
    await this.messageTextarea.fill(text);
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async expectMessageError(text: string) {
    await expect(this.messageError).toBeVisible({ timeout: 5_000 });
    await expect(this.messageError).toHaveText(text);
  }

  async expectSuccessToast() {
    await expect(this.successAlert).toBeVisible({ timeout: 10_000 });
    await expect(this.successMessage).toHaveText(
      'Feedback sent successfully. Thank you for your input!'
    );
  }
}
