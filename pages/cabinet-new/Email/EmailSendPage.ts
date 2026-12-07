import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class EmailSendPage extends BasePage {
  readonly campaignNameInput: Locator;
  readonly templateSelect: Locator;
  readonly templateSelectLabel: Locator;
  readonly fromNameInput: Locator;
  readonly fromEmailInput: Locator;
  readonly replyToNameInput: Locator;
  readonly replyToEmailInput: Locator;
  readonly startDateInput: Locator;
  readonly startFromInput: Locator;
  readonly startToInput: Locator;
  readonly emailListTextarea: Locator;
  readonly includedCollectionsTable: Locator;
  readonly includedCollectionRows: Locator;
  readonly excludedCollectionsTable: Locator;
  readonly excludedCollectionRows: Locator;
  readonly sendButton: Locator;
  readonly toastMessage: Locator;
  readonly campaignNameError: Locator;
  readonly templateError: Locator;
  readonly fromEmailError: Locator;
  readonly emailListError: Locator;

  constructor(page: Page) {
    super(page);
    this.campaignNameInput = this.inputByLabel('Campaign name');
    this.templateSelect = this.selectByLabel('Template');
    this.templateSelectLabel = this.templateSelect.locator('.p-select-label');
    this.fromNameInput = this.getByDataTest('sender-name-input').locator(
      '[data-test="input-text"]'
    );
    this.fromEmailInput = this.getByDataTest('sender-local-part-input').locator(
      '[data-test="input-text"]'
    );
    this.replyToNameInput = this.getByDataTest('reply-to-name-input').locator(
      '[data-test="input-text"]'
    );
    this.replyToEmailInput = this.getByDataTest('reply-to-local-part-input').locator(
      '[data-test="input-text"]'
    );
    this.startDateInput = this.dateInputByLabel('Start date');
    this.startFromInput = this.dateInputByLabel('Start from');
    this.startToInput = this.dateInputByLabel('Start to');
    this.emailListTextarea = this.getByDataTest('textarea-layout-wrapper')
      .first()
      .locator('[data-test="textarea-input"]');
    this.includedCollectionsTable = this.getByDataTest('included-bases-table');
    this.includedCollectionRows = this.includedCollectionsTable.locator(
      'tbody tr:not(.p-datatable-empty-message)'
    );
    this.excludedCollectionsTable = this.getByDataTest('excluded-bases-table');
    this.excludedCollectionRows = this.excludedCollectionsTable.locator(
      'tbody tr:not(.p-datatable-empty-message)'
    );
    this.sendButton = this.page.getByRole('button', { name: 'Send', exact: true });
    this.toastMessage = this.getByDataTest('flash-alert-0');
    this.campaignNameError = this.fieldErrorByLabel('Campaign name');
    this.templateError = this.templateSelect.locator('[data-test="input-layout-error-message-0"]');
    this.fromEmailError = this.getByDataTest('sender-local-part-input').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.emailListError = this.getByDataTest('textarea-layout-wrapper')
      .first()
      .locator('[data-test="input-layout-error-message-0"]');
  }

  async open() {
    await test.step('Open Email Send page', async () => {
      await this.goto(`${webBaseUrl}/email/email-send`);
    });
  }

  async expectLoaded() {
    await test.step('Expect Email Send page loaded', async () => {
      await expect(this.campaignNameInput).toBeVisible();
      await expect(this.templateSelect).toBeVisible();
      await expect(this.fromEmailInput).toBeVisible();
      await expect(this.emailListTextarea).toBeVisible();
      await expect(this.includedCollectionsTable).toBeVisible();
      await expect(this.excludedCollectionsTable).toBeVisible();
      await expect(this.sendButton).toBeVisible();
    });
  }

  async setCampaignName(value: string) {
    await test.step(`Set campaign name: ${value}`, async () => {
      await this.fillInput(this.campaignNameInput, value);
    });
  }

  async selectTemplate(template: string) {
    await test.step(`Select template: ${template}`, async () => {
      await this.selectOption(this.templateSelect, template);
      await expect(this.templateSelectLabel).toContainText(template);
    });
  }

  async setFromName(value: string) {
    await test.step(`Set from name: ${value}`, async () => {
      await this.fillInput(this.fromNameInput, value);
    });
  }

  async setFromEmail(value: string) {
    await test.step(`Set from email: ${value}`, async () => {
      await this.fillInput(this.fromEmailInput, value);
    });
  }

  async setReplyToName(value: string) {
    await test.step(`Set reply-to name: ${value}`, async () => {
      await this.fillInput(this.replyToNameInput, value);
    });
  }

  async setReplyToEmail(value: string) {
    await test.step(`Set reply-to email: ${value}`, async () => {
      await this.fillInput(this.replyToEmailInput, value);
    });
  }

  async setStartDate(value: string) {
    await test.step(`Set start date: ${value}`, async () => {
      await this.fillInput(this.startDateInput, value);
    });
  }

  async setStartFrom(value: string) {
    await test.step(`Set start from: ${value}`, async () => {
      await this.fillInput(this.startFromInput, value);
    });
  }

  async setStartTo(value: string) {
    await test.step(`Set start to: ${value}`, async () => {
      await this.fillInput(this.startToInput, value);
    });
  }

  async setEmailList(value: string) {
    await test.step(`Set email list: ${value}`, async () => {
      await this.fillInput(this.emailListTextarea, value);
    });
  }

  async clickSend() {
    await test.step('Click Send button', async () => {
      await this.sendButton.click();
    });
  }

  async waitForSendResponse(timeout = 30_000) {
    const sendResponseP = this.page.waitForResponse(
      (r) => r.url().includes('/email/send') && r.status() === 223,
      { timeout }
    );
    await this.clickSend();
    const sendResponse = await sendResponseP;
    expect(sendResponse.ok()).toBeTruthy();
    return sendResponse;
  }

  async waitForToast(expectedText?: string, timeout = 10_000) {
    await test.step(`Wait for toast${expectedText ? `: ${expectedText}` : ''}`, async () => {
      await expect(this.toastMessage).toBeVisible({ timeout });
      if (expectedText) {
        await expect(this.toastMessage).toContainText(expectedText, { timeout });
      }
    });
  }

  async selectIncludedCollectionByName(collectionName: string) {
    await test.step(`Select included collection: ${collectionName}`, async () => {
      await this.setCollectionSelection(this.includedCollectionsTable, collectionName, true);
    });
  }

  async expectIncludedCollectionSelected(collectionName: string) {
    await test.step(`Expect included collection selected: ${collectionName}`, async () => {
      const checkbox = this.collectionCheckbox(this.includedCollectionsTable, collectionName);
      await expect(checkbox).toBeChecked();
    });
  }

  async getFirstIncludedCollectionName(): Promise<string> {
    return test.step('Get first included collection name', async () => {
      const firstRow = this.includedCollectionRows.first();
      await expect(firstRow).toBeVisible();
      return (await firstRow.locator('td').nth(1).innerText()).trim();
    });
  }

  async expectCampaignNameError(expected: string) {
    await test.step(`Expect campaign name error: ${expected}`, async () => {
      await expect(this.campaignNameError).toHaveText(expected);
    });
  }

  async expectTemplateError(expected: string) {
    await test.step(`Expect template error: ${expected}`, async () => {
      await expect(this.templateError).toHaveText(expected);
    });
  }

  async expectFromEmailError(expected: string) {
    await test.step(`Expect from email error: ${expected}`, async () => {
      await expect(this.fromEmailError).toHaveText(expected);
    });
  }

  async expectEmailListError(expected: string) {
    await test.step(`Expect email list error: ${expected}`, async () => {
      await expect(this.emailListError).toHaveText(expected);
    });
  }

  async expectTemplateSelected(template: string) {
    await test.step(`Expect template selected: ${template}`, async () => {
      await expect(this.templateSelectLabel).toContainText(template);
    });
  }

  private inputByLabel(label: string): Locator {
    return this.page
      .locator('[data-test="input-layout-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: label }),
      })
      .locator('[data-test="input-text"]');
  }

  private selectByLabel(label: string): Locator {
    return this.page.locator('[data-test="select-layout-wrapper"]', {
      has: this.page.locator('[data-test="input-layout-label"]', { hasText: label }),
    });
  }

  private dateInputByLabel(label: string): Locator {
    return this.page
      .locator('[data-test="date-picker-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: label }),
      })
      .locator('input');
  }

  private fieldErrorByLabel(label: string): Locator {
    return this.page
      .locator('[data-test="input-layout-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: label }),
      })
      .locator('[data-test="input-layout-error-message-0"]');
  }

  private async fillInput(input: Locator, value: string) {
    await input.fill('');
    await input.fill(value);
    await expect(input).toHaveValue(value);
  }

  private async selectOption(selectRoot: Locator, optionText: string) {
    await selectRoot.locator('[data-test="select-input"]').click();
    const option = this.page.locator('[role="option"]', { hasText: optionText }).first();
    await expect(option).toBeVisible();
    await option.click();
  }

  private collectionCheckbox(table: Locator, collectionName: string): Locator {
    const row = table.locator('tbody tr', { hasText: collectionName }).first();
    return row.locator('input[type="checkbox"]');
  }

  private async setCollectionSelection(table: Locator, collectionName: string, selected: boolean) {
    const row = table.locator('tbody tr', { hasText: collectionName }).first();
    const checkbox = row.locator('input[type="checkbox"]');

    await expect(row).toBeVisible();
    await expect(checkbox).toBeEnabled();

    if (selected) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async getCampaignName(): Promise<string> {
    return test.step('Get campaign name', async () => {
      return this.campaignNameInput.inputValue();
    });
  }

  async verifyCampaign(
    name: string,
    status: string,
    messages: string,
    sent: string,
    blocked: string,
    progress: string
  ) {
    await expect(this.getByDataTest('last-campaigns-table-name-cell-0').first()).toHaveText(name);
    await expect(this.getByDataTest('last-campaigns-table-status-cell-1').first()).toHaveText(
      status
    );
    await expect(this.getByDataTest('last-campaigns-table-messages-cell-2').first()).toHaveText(
      messages
    );
    await expect(this.getByDataTest('last-campaigns-table-sent-cell-3').first()).toHaveText(sent);
    await expect(this.getByDataTest('last-campaigns-table-blocked-cell-4').first()).toHaveText(
      blocked
    );

    const cell = this.getByDataTest('last-campaigns-table-progress-cell-5').first();
    const progressBarValue = cell.locator('.p-progressbar-value');
    await expect(progressBarValue).toHaveAttribute(
      'style',
      expect.stringContaining(`width: ${progress}%`)
    );
  }
}
