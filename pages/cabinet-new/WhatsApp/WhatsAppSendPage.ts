import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class WhatsAppSendPage extends BasePage {
  readonly pageTitle: Locator;
  readonly helpButton: Locator;
  readonly campaignNameInput: Locator;
  readonly phoneSelect: Locator;
  readonly phoneSelectLabel: Locator;
  readonly templateSelect: Locator;
  readonly templateSelectLabel: Locator;
  readonly startDateInput: Locator;
  readonly startFromInput: Locator;
  readonly startToInput: Locator;
  readonly phoneListTextarea: Locator;
  readonly includedBasesTable: Locator;
  readonly includedBaseRows: Locator;
  readonly excludedBasesTable: Locator;
  readonly excludedBaseRows: Locator;
  readonly sendButton: Locator;
  readonly resetButton: Locator;
  readonly toastMessage: Locator;
  readonly campaignNameError: Locator;
  readonly phoneError: Locator;
  readonly templateError: Locator;
  readonly phoneListError: Locator;
  readonly previewPhone: Locator;
  readonly previewPhoneNumber: Locator;
  readonly previewChatArea: Locator;
  readonly previewMessage: Locator;
  readonly previewMessageImage: Locator;
  readonly previewMessageHeader: Locator;
  readonly previewMessageBody: Locator;
  readonly previewMessageFooter: Locator;
  readonly previewMessageTime: Locator;
  readonly previewMessageButtons: Locator;
  readonly scrollToBottomButton: Locator;
  readonly lastCampaignsPanel: Locator;
  readonly lastCampaignRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByDataTest('page-title');
    this.helpButton = this.getByDataTest('page-help-popover-button');
    this.campaignNameInput = this.page
      .locator('[data-test="input-layout-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Campaign name' }),
      })
      .locator('[data-test="input-text"]');
    this.phoneSelect = this.page.locator('[data-test="select-layout-wrapper"]', {
      has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Phone' }),
    });
    this.phoneSelectLabel = this.phoneSelect.locator('.p-select-label');
    this.templateSelect = this.page.locator('[data-test="select-layout-wrapper"]', {
      has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Template' }),
    });
    this.templateSelectLabel = this.templateSelect.locator('.p-select-label');
    this.startDateInput = this.page
      .locator('[data-test="date-picker-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Start date' }),
      })
      .locator('input');
    this.startFromInput = this.page
      .locator('[data-test="date-picker-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Start from' }),
      })
      .locator('input');
    this.startToInput = this.page
      .locator('[data-test="date-picker-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Start to' }),
      })
      .locator('input');
    this.phoneListTextarea = this.getByDataTest('textarea-input').first();
    this.includedBasesTable = this.getByDataTest('included-bases-table');
    this.includedBaseRows = this.includedBasesTable.locator('tbody tr');
    this.excludedBasesTable = this.getByDataTest('excluded-bases-table');
    this.excludedBaseRows = this.excludedBasesTable.locator('tbody tr');
    this.sendButton = this.page.getByRole('button', { name: 'Send', exact: true });
    this.resetButton = this.page.getByRole('button', { name: 'Reset', exact: true });
    this.toastMessage = this.getByDataTest('flash-alert-0');
    this.campaignNameError = this.page
      .locator('[data-test="input-layout-wrapper"]', {
        has: this.page.locator('[data-test="input-layout-label"]', { hasText: 'Campaign name' }),
      })
      .locator('[data-test="input-layout-error-message-0"]');
    this.phoneError = this.phoneSelect.locator('[data-test="input-layout-error-message-0"]');
    this.templateError = this.templateSelect.locator('[data-test="input-layout-error-message-0"]');
    this.phoneListError = this.getByDataTest('textarea-layout-wrapper')
      .first()
      .locator('[data-test="input-layout-error-message-0"]');
    this.previewPhone = this.getByDataTest('whatsapp-dialog-phone');
    this.previewPhoneNumber = this.getByDataTest('whatsapp-dialog-phone-number');
    this.previewChatArea = this.getByDataTest('whatsapp-dialog-phone-chat-area');
    this.previewMessage = this.getByDataTest('whatsapp-message');
    this.previewMessageImage = this.previewMessage.locator('img').first();
    this.previewMessageHeader = this.getByDataTest('custom-message-header-text');
    this.previewMessageBody = this.getByDataTest('custom-message-text');
    this.previewMessageFooter = this.getByDataTest('custom-message-footer');
    this.previewMessageTime = this.getByDataTest('whatsapp-message-time');
    this.previewMessageButtons = this.page.locator('[data-test^="whatsapp-button-"]');
    this.scrollToBottomButton = this.getByDataTest('scroll-to-bottom-button');
    this.lastCampaignsPanel = this.page.locator('.p-panel', {
      has: this.page.locator('.p-panel-title', { hasText: 'Last Campaigns' }),
    });
    this.lastCampaignRows = this.lastCampaignsPanel.locator('tbody tr');
  }

  async open() {
    await test.step('Open WhatsApp Compose page', async () => {
      await this.goto(`${webBaseUrl}/whatsapp/whatsapp-send`);
    });
  }

  async expectLoaded() {
    await test.step('Expect WhatsApp Compose page loaded', async () => {
      await expect(this.pageTitle).toHaveText('WhatsApp Compose');
      await expect(this.campaignNameInput).toBeVisible();
      await expect(this.phoneSelect).toBeVisible();
      await expect(this.templateSelect).toBeVisible();
      await expect(this.previewPhone).toBeVisible();
      await expect(this.lastCampaignsPanel).toBeVisible();
    });
  }

  private async selectOption(selectRoot: Locator, optionText: string) {
    await selectRoot.locator('.p-select-label').click();
    const option = this.page.locator('[role="option"]', { hasText: optionText }).first();
    await expect(option).toBeVisible();
    await option.click();
  }

  private async fillInput(input: Locator, value: string) {
    await input.fill('');
    await input.fill(value);
    await expect(input).toHaveValue(value);
  }

  private async clearInput(input: Locator) {
    await input.fill('');
    await expect(input).toHaveValue('');
  }

  private async clearSelect(selectRoot: Locator) {
    const selectInput = selectRoot.locator('[data-test="select-input"]');
    const clearIcon = selectRoot.locator(
      '.p-select-clear-icon, [data-pc-section="clearicon"], .pi-times-circle'
    );

    await selectRoot.hover();

    if (await clearIcon.first().isVisible()) {
      await clearIcon.first().click();
      return;
    }

    await selectInput.click();
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.press('Delete');
    await this.page.keyboard.press('Escape');
  }

  private async clearCheckedRows(table: Locator) {
    const checkedBoxes = table.locator('tbody input[type="checkbox"]:checked');
    const count = await checkedBoxes.count();

    for (let index = 0; index < count; index++) {
      await checkedBoxes.nth(index).uncheck();
    }
  }

  async setCampaignName(value: string) {
    await test.step(`Set campaign name: ${value}`, async () => {
      await this.fillInput(this.campaignNameInput, value);
    });
  }

  async selectPhone(phone: string) {
    await test.step(`Select phone: ${phone}`, async () => {
      await this.selectOption(this.phoneSelect.locator('[data-test="select-input"]'), phone);
      await expect(this.phoneSelectLabel).toContainText(phone);
    });
  }

  async selectTemplate(template: string) {
    await test.step(`Select template: ${template}`, async () => {
      await this.selectOption(this.templateSelect.locator('[data-test="select-input"]'), template);
      await expect(this.templateSelectLabel).toContainText(template);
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

  async setPhoneList(value: string) {
    await test.step(`Set phone list: ${value}`, async () => {
      await this.fillInput(this.phoneListTextarea, value);
    });
  }

  async clearForm() {
    await test.step('Clear WhatsApp compose form', async () => {
      await this.clearInput(this.campaignNameInput);
      await this.clearSelect(this.phoneSelect);
      await this.clearSelect(this.templateSelect);
      await this.clearInput(this.startDateInput);
      await this.clearInput(this.startFromInput);
      await this.clearInput(this.startToInput);
      await this.clearInput(this.phoneListTextarea);

      await this.clearCheckedRows(this.includedBasesTable);
      await this.clearCheckedRows(this.excludedBasesTable);
    });
  }

  async clickSend() {
    await test.step('Click Send button', async () => {
      await this.sendButton.click();
    });
  }

  async waitForToast(expectedText?: string, timeout = 10_000) {
    await test.step(`Wait for toast${expectedText ? `: ${expectedText}` : ''}`, async () => {
      await expect(this.toastMessage).toBeVisible({ timeout });
      if (expectedText) {
        await expect(this.toastMessage).toContainText(expectedText, { timeout });
      }
    });
  }

  private async setBaseSelection(table: Locator, baseName: string, selected: boolean) {
    const row = table.locator('tbody tr', { hasText: baseName }).first();
    const checkbox = row.locator('input[type="checkbox"]');
    await expect(row).toBeVisible();
    if (selected) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async selectIncludedBase(baseName: string) {
    await test.step(`Select included base: ${baseName}`, async () => {
      await this.setBaseSelection(this.includedBasesTable, baseName, true);
    });
  }

  async unselectIncludedBase(baseName: string) {
    await test.step(`Unselect included base: ${baseName}`, async () => {
      await this.setBaseSelection(this.includedBasesTable, baseName, false);
    });
  }

  async selectExcludedBase(baseName: string) {
    await test.step(`Select excluded base: ${baseName}`, async () => {
      await this.setBaseSelection(this.excludedBasesTable, baseName, true);
    });
  }

  async unselectExcludedBase(baseName: string) {
    await test.step(`Unselect excluded base: ${baseName}`, async () => {
      await this.setBaseSelection(this.excludedBasesTable, baseName, false);
    });
  }

  async getIncludedBaseNames(): Promise<string[]> {
    return test.step('Get included base names', async () => {
      return this.getTableColumnValues(this.includedBaseRows, 0);
    });
  }

  async getExcludedBaseNames(): Promise<string[]> {
    return test.step('Get excluded base names', async () => {
      return this.getTableColumnValues(this.excludedBaseRows, 0);
    });
  }

  async getLastCampaignNames(): Promise<string[]> {
    return test.step('Get last campaign names', async () => {
      return this.getTableColumnValues(this.lastCampaignRows, 0);
    });
  }

  async getLastCampaignStatuses(): Promise<string[]> {
    return test.step('Get last campaign statuses', async () => {
      return this.getTableColumnValues(this.lastCampaignRows, 1);
    });
  }

  async waitForCampaignInLastCampaigns(campaignName: string, timeout = 10_000) {
    await test.step(`Wait for campaign in Last Campaigns: ${campaignName}`, async () => {
      const campaignRow = this.lastCampaignRows.filter({ hasText: campaignName }).first();
      await expect(campaignRow).toBeVisible({ timeout });
    });
  }

  async getPreviewPhoneNumber(): Promise<string> {
    return test.step('Get preview phone number', async () => {
      return (await this.previewPhoneNumber.innerText()).trim();
    });
  }

  async getPreviewMessageHeader(): Promise<string> {
    return test.step('Get preview message header', async () => {
      return (await this.previewMessageHeader.innerText()).trim();
    });
  }

  async getPreviewMessageBody(): Promise<string> {
    return test.step('Get preview message body', async () => {
      return (await this.previewMessageBody.innerText()).trim();
    });
  }

  async getPreviewMessageFooter(): Promise<string> {
    return test.step('Get preview message footer', async () => {
      return (await this.previewMessageFooter.innerText()).trim();
    });
  }

  async getPreviewMessageTime(): Promise<string> {
    return test.step('Get preview message time', async () => {
      return (await this.previewMessageTime.innerText()).trim();
    });
  }

  async expectPreviewMessageTime(expected: string) {
    await test.step(`Expect preview message time: ${expected}`, async () => {
      await expect(this.previewMessageTime).toHaveText(expected);
    });
  }

  async expectPreviewMessageTimeFormat() {
    await test.step('Expect preview message time has HH:MM format', async () => {
      await expect(this.previewMessageTime).toHaveText(/^\d{2}:\d{2}$/);
    });
  }

  async getPreviewButtonLabels(): Promise<string[]> {
    return test.step('Get preview button labels', async () => {
      const buttons = await this.previewMessageButtons.all();
      return Promise.all(
        buttons.map(async (button) => {
          const text = await button.innerText();
          return text.trim();
        })
      );
    });
  }

  async expectPreviewTemplate(header: string, body: string, footer: string) {
    await test.step(`Expect preview template: ${header}`, async () => {
      await expect(this.previewMessageHeader).toHaveText(header);
      await expect(this.previewMessageBody).toHaveText(body);
      await expect(this.previewMessageFooter).toHaveText(footer);
    });
  }

  async expectPreviewImageVisible() {
    await test.step('Expect preview image visible', async () => {
      await expect(this.previewMessageImage).toBeVisible();
    });
  }

  async expectPreviewBody(body: string) {
    await test.step(`Expect preview body: ${body}`, async () => {
      await expect(this.previewMessageBody).toHaveText(body);
    });
  }

  async expectPreviewFooterHidden() {
    await test.step('Expect preview footer hidden', async () => {
      await expect(this.previewMessageFooter).toBeHidden();
    });
  }

  async expectPreviewButtons(labels: string[]) {
    await test.step(`Expect preview buttons: ${labels.join(', ')}`, async () => {
      await expect.poll(async () => this.getPreviewButtonLabels()).toEqual(labels);
    });
  }

  async expectCampaignNameError(expected: string) {
    await test.step(`Expect campaign name error: ${expected}`, async () => {
      await expect(this.campaignNameError).toHaveText(expected);
    });
  }

  async expectPhoneError(expected: string) {
    await test.step(`Expect phone error: ${expected}`, async () => {
      await expect(this.phoneError).toHaveText(expected);
    });
  }

  async expectTemplateError(expected: string) {
    await test.step(`Expect template error: ${expected}`, async () => {
      await expect(this.templateError).toHaveText(expected);
    });
  }

  async expectPhoneListError(expected: string) {
    await test.step(`Expect phone list error: ${expected}`, async () => {
      await expect(this.phoneListError).toHaveText(expected);
    });
  }
}
