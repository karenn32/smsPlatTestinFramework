import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { WaitingPage } from '../Traffic/WaitingPage';
import { BlockedPage } from '../Traffic/BlockedPage';
import { webBaseUrl } from '../../../config';

export class ComposePage extends BasePage {
  readonly campaignNameInput: Locator;
  readonly lifetimeSelectLabel: Locator;
  readonly senderSelectLabel: Locator;
  readonly createSenderButton: Locator;
  readonly datePickers: Locator;
  readonly phoneListTextarea: Locator;
  readonly smsTextarea: Locator;
  readonly templateSelectLabel: Locator;
  readonly sendButton: Locator;
  readonly resetButton: Locator;
  readonly toastMessage: Locator;
  readonly campaignNameError: Locator;
  readonly phoneListError: Locator;
  readonly smsError: Locator;
  readonly senderName: Locator;
  readonly saveSenderButton: Locator;
  readonly variablesHeader: Locator;
  readonly variablesContent: Locator;
  readonly previousCampaignsList: Locator;

  constructor(page: Page) {
    super(page);
    this.campaignNameInput = this.getByDataTest('send-form-name-input').locator(
      'input[data-test="input-text"]'
    );
    this.lifetimeSelectLabel = this.getByDataTest('send-form-lifetime-hours-select').locator(
      '.p-select-label'
    );
    this.senderSelectLabel = this.getByDataTest('sender-select').locator('.p-select-label');
    this.createSenderButton = this.getByDataTest('create-sender-button');
    this.datePickers = this.getByDataTest('date-picker-input');
    this.phoneListTextarea = this.getByDataTest('send-form-phone-textarea').locator(
      '[data-test="textarea-input"]'
    );
    this.smsTextarea = this.getByDataTest('sms-textarea').locator('[data-test="textarea-input"]');
    this.templateSelectLabel = this.getByDataTest('template-select').locator('.p-select-label');
    this.sendButton = this.getByDataTest('send-form-submit-button');
    this.resetButton = this.getByDataTest('send-form-reset-button');
    this.toastMessage = this.getByDataTest('flash-alert-0');
    this.campaignNameError = this.getByDataTest('send-form-name-input').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.phoneListError = this.getByDataTest('send-form-phone-textarea').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.smsError = this.getByDataTest('sms-textarea').locator(
      '[data-test="input-layout-error-message-0"]'
    );
    this.senderName = this.getByDataTest('input-text').nth(1);
    this.saveSenderButton = this.page.locator('button[aria-label="Save"]');
    this.variablesHeader = this.getByDataTest('accordion-header-variables');
    this.variablesContent = this.getByDataTest('accordion-content-variables');
    this.previousCampaignsList = this.getByDataTest('compose-last-campaigns-table-tbody');
  }

  async expectLoaded() {
    await expect(this.campaignNameInput).toBeVisible();
  }

  async open() {
    await this.goto(`${webBaseUrl}/sms/send`);
    await this.expectLoaded();
  }

  async getCampaignName(): Promise<string> {
    return await test.step('Get campaign name', async () => {
      return this.campaignNameInput.inputValue();
    });
  }

  /**
   * Get the start time value (HH:MM format) from the "Start from" picker.
   */
  async getStartFromTime(): Promise<string> {
    const picker = this.datePickers.nth(1);
    const input = picker.locator('input');
    return input.inputValue();
  }

  /**
   * Get the end time value (HH:MM format) from the "Start to" picker.
   */
  async getStartToTime(): Promise<string> {
    const picker = this.datePickers.nth(2);
    const input = picker.locator('input');
    return input.inputValue();
  }

  /**
   * Extract time (HH:MM:SS) from campaign name.
   * Campaign name format: "SMS Campaign DD.MM.YYYY HH:MM:SS"
   */
  async getTimeFromCampaignName(): Promise<string | null> {
    const name = await this.getCampaignName();
    if (!name) return null;
    // Match time pattern HH:MM:SS at the end
    const match = name.match(/(\d{2}:\d{2}:\d{2})$/);
    return match ? match[1] : null;
  }

  private async selectOptionFromDropdown(label: Locator, optionText: string) {
    await label.click();
    const dropdown = this.page.locator('div.p-select-dropdown');
    await expect(dropdown).toBeVisible();
    // attempt to find option by text inside dropdown
    const option = dropdown.locator(`text="${optionText}"`);
    if ((await option.count()) === 0) {
      // try generic list items
      const generic = this.page.locator(`li:has-text("${optionText}")`);
      await generic.first().click();
    } else {
      await option.first().click();
    }
  }

  async selectLifetime(hours: string) {
    await this.selectOptionFromDropdown(this.lifetimeSelectLabel, hours);
    await expect(this.lifetimeSelectLabel).toContainText(hours);
  }

  async getSelectedLifetime(): Promise<string | null> {
    return this.lifetimeSelectLabel.textContent();
  }

  async selectSender(name: string) {
    await this.selectOptionFromDropdown(this.senderSelectLabel, name);
    await expect(this.senderSelectLabel).toContainText(name);
  }

async selectNewSender(optionName: string) {
  await this.page.locator('[data-test="send-form-sender-select"]').click();
  const option = this.page.getByRole('option', { name: optionName });
  await option.waitFor({ state: 'visible' });
  await option.click();
  }

//   TODO: does not work with all dropdowns due to different implementations
async selectNewOptionFromDropdown(label: string, optionName: string) {
  const container = this.page.locator('.input-layout', { has: this.page.locator('label', { hasText: label }) });
  const dropdown = container.locator('.p-select');
  await dropdown.click();
  await this.page.getByRole('option', { name: optionName }).click();
}

  async getSelectedSender(): Promise<string | null> {
    return this.senderSelectLabel.textContent();
  }

  async clickCreateSender() {
    await this.createSenderButton.click();
  }

  async clickCancel() {
    await this.page.locator('button[aria-label="Cancel"]').click();
  }

  async verifyCreateSenderNotVisible() {
    await expect(this.createSenderButton).not.toBeVisible()
  }

  async clickSaveSender() {
    await this.saveSenderButton.click();
  }

  async expandVariablesAccordion() {
    await this.variablesHeader.waitFor({ state: 'visible' });

    const expanded = await this.variablesHeader.getAttribute('aria-expanded');
    if (expanded !== 'true') {
      await this.variablesHeader.scrollIntoViewIfNeeded();
      await this.variablesHeader.click();
      await expect(this.variablesContent).toBeVisible();
      await expect(this.variablesContent).toHaveAttribute('data-p-active', 'true');
    }
  }

  async selectVariablesByNames(names: string[]) {
    await this.expandVariablesAccordion();
    const container = this.getByDataTest('accordion-content-variables');

    for (const name of names) {
      const variableButton = container.locator('[data-test="accordion-button-variable"]', {
        hasText: name,
      });
      await expect(variableButton).toBeVisible();
      await variableButton.click();
    }
  }

  /**
   * Set date or time pickers.
   * index: 0 = date (calendar), 1 = start time, 2 = end time
   */
  async setDatePicker(index: number, value: string) {
    const count = await this.datePickers.count();
    if (index < 0 || index >= count) throw new Error('datePicker index out of range');
    const picker = this.datePickers.nth(index);
    const input = picker.locator('input');
    await input.fill('');
    await input.fill(value);
    await expect(input).toHaveValue(value);
  }

  async setCampaignName(name: string) {
    await this.waitForValueStability(this.campaignNameInput, name);
    await this.campaignNameInput.fill('');
    await this.campaignNameInput.fill(name);
  }

  async clearCampaignName() {
    await test.step('Clear SMS campaign name', async () => {
      await this.campaignNameInput.fill('');
      await expect(this.campaignNameInput).toHaveValue('');
    });
  }

  async clearRequiredFieldsForValidation() {
    await test.step('Clear required SMS compose fields', async () => {
      await this.campaignNameInput.fill('');
      await this.phoneListTextarea.fill('');
      await this.smsTextarea.fill('');

      const selectedBaseCheckboxes = this.getByDataTest('included-bases-table').locator(
        'tbody input[type="checkbox"]:checked'
      );
      while ((await selectedBaseCheckboxes.count()) > 0) {
        await selectedBaseCheckboxes.first().uncheck({ force: true });
      }

      await expect(this.campaignNameInput).toHaveValue('');
      await expect(this.phoneListTextarea).toHaveValue('');
      await expect(this.smsTextarea).toHaveValue('');
    });
  }

  //Method to ensure that the value of a locator is stable before proceeding
  private async waitForValueStability(
    locator: Locator,
    expectedValue: string,
    maxAttempts = 10,
    checkIntervalMs = 100
  ) {
    let stableCount = 0;
    let lastValue = '';

    for (let i = 0; i < maxAttempts; i++) {
      const currentValue = await locator.inputValue();
      if (currentValue === expectedValue) {
        if (currentValue === lastValue) {
          stableCount++;
          if (stableCount >= 2) return;
        } else {
          stableCount = 0;
        }
      } else {
        stableCount = 0;
      }
      lastValue = currentValue;
      await this.page.waitForTimeout(checkIntervalMs);
    }

    // final check
    const finalValue = await locator.inputValue();
    if (finalValue !== expectedValue) {
      // retry: clear and fill again
      await locator.fill('');
      await locator.fill(expectedValue);

      // wait for stability one more time
      stableCount = 0;
      lastValue = '';
      for (let i = 0; i < maxAttempts; i++) {
        const currentValue = await locator.inputValue();
        if (currentValue === expectedValue) {
          if (currentValue === lastValue) {
            stableCount++;
            if (stableCount >= 2) return; // value is stable
          } else {
            stableCount = 0;
          }
        } else {
          stableCount = 0;
        }
        lastValue = currentValue;
        await this.page.waitForTimeout(checkIntervalMs);
      }

      // final final check
      const retryValue = await locator.inputValue();
      if (retryValue !== expectedValue) {
        throw new Error(`Expected "${expectedValue}", but got "${retryValue}" after retry`);
      }
    }
  }

  async setDate(value: string) {
    await this.setDatePicker(0, value);
  }

  async setStartTime(value: string) {
    await this.setDatePicker(1, value);
  }

  async setEndTime(value: string) {
    await this.setDatePicker(2, value);
  }

  async setSenderName(name: string) {
    // await this.senderName.fill('');
    await this.senderName.fill(name);
    await this.waitForValueStability(this.senderName, name);
  }

  async setPhoneList(text: string) {
    await test.step(`Enter phone list: ${text}`, async () => {
      await this.phoneListTextarea.clear()
      await this.phoneListTextarea.fill(text);
      await this.waitForValueStability(this.phoneListTextarea, text);
    });
  }

  async selectBaseByName(baseName: string) {
    const row = this.getByDataTest('included-bases-table').locator('tbody tr', {
      hasText: baseName,
    });
    const checkbox = row.locator('input[type="checkbox"]');

    await expect(row).toBeVisible();
    await expect(checkbox).toBeVisible();
    await expect(checkbox).toBeEnabled();
    await checkbox.check();
  }

  async expectBaseSelected(baseName: string) {
    const row = this.getByDataTest('included-bases-table').locator('tbody tr', {
      hasText: baseName,
    });
    const checkbox = row.locator('input[type="checkbox"]');

    await expect(row).toBeVisible();
    await expect(checkbox).toBeChecked();
  }

  async setMessage(text: string) {
    await test.step(`Enter message: ${text}`, async () => {
      await this.smsTextarea.fill('');
      await this.smsTextarea.fill(text);
      await this.waitForValueStability(this.smsTextarea, text);
    });
  }

  async chooseTemplate(name: string) {
    await this.selectOptionFromDropdown(this.templateSelectLabel, name);
    await expect(this.templateSelectLabel).toContainText(name);
  }

  async clickSend() {
    await test.step(`Click Send SMS button`, async () => {
      await this.sendButton.click();
    });
  }

  async clickReset() {
    await this.waitIdle();
    await this.resetButton.click();
  }

  async waitForToast(expectedText?: string, timeout = 10_000) {
    await test.step(`Verify toast message is displayed: ${expectedText}`, async () => {
      const toast = this.toastMessage;
      await expect(toast).toBeVisible({ timeout });
      if (expectedText) {
        await expect(toast).toContainText(expectedText, { timeout });
      }
    });
  }

  async expectSmsErrorEquals(expected: string) {
    await expect(this.smsError).toHaveText(expected);
  }

  async expectPhoneListErrorEquals(expected: string) {
    await expect(this.phoneListError).toHaveText(expected);
  }

  async expectCampaignNameErrorEquals(expected: string) {
    await expect(this.campaignNameError).toHaveText(expected);
  }

  async expectSmsTextEquals(expectedText: string) {
    const actualText = await this.smsTextarea.inputValue();
    await expect(actualText).toBe(expectedText);
  }

  async clickResendForCampaign(campaignName: string) {
    const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
    await expect(campaignRow).toBeVisible();
    const resendButton = campaignRow.locator('[data-test="restore-button"]');
    await resendButton.click();
  }

  async getPhoneListValue(): Promise<string> {
    return this.phoneListTextarea.inputValue();
  }

  async getMessageValue(): Promise<string> {
    return this.smsTextarea.inputValue();
  }

  async expectCampaignNameEquals(expected: string) {
    await expect(this.campaignNameInput).toHaveValue(expected);
  }

  async expectPhoneListContains(expected: string) {
    const value = await this.phoneListTextarea.inputValue();
    expect(value).toContain(expected);
  }

  async expectMessageEquals(expected: string) {
    await expect(this.smsTextarea).toHaveValue(expected);
  }

  async waitForCampaignInList(campaignName: string, timeout = 10_000) {
    await test.step(`Verify toast message is displayed: ${campaignName}`, async () => {
      const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
      await expect(campaignRow).toBeVisible({ timeout });
    });
  }

  async verifyCampaignDeliveryPercentageIs(campaignName: string, expectedPercentage: string): Promise<void> {
    await test.step(`Verify ${campaignName} delivery is: ${expectedPercentage}`, async () => {
      const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
      await expect(campaignRow.locator('td', { hasText: expectedPercentage })).toBeVisible();
    });
  }
  async verifyWaitErrorIsVisible(campaignName: string): Promise<void> {
    await test.step(`Verify 'wait' error link is visible`, async () => {
      const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
      await expect(campaignRow.locator('td', { hasText: 'wait: 1' })).toBeVisible();
    });
  }

  async verifyErrorIsVisible(campaignName: string): Promise<void> {
    await test.step(`Verify error link is visible`, async () => {
      const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
      await expect(campaignRow.locator('td', { hasText: 'error: 1' })).toBeVisible();
    });
  }

  async verifyWaitErrorIsNotVisible(campaignName: string): Promise<void> {
    await test.step(`Verify 'wait' error link is NOT visible`, async () => {
      const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
      await expect(campaignRow.locator('td', { hasText: 'wait: 1' })).not.toBeVisible();
    });
  }

  async clickOnWaitErrorLink(campaignName: string) {
      const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
      const waitLink = campaignRow.locator('a[data-test="waiting-sms-link"]');
      await waitLink.click();
      return new WaitingPage(this.page);
  }

  async clickOnErrorLink(campaignName: string) {
    const campaignRow = this.previousCampaignsList.locator('tr', { hasText: campaignName });
    const blockedSMSLink = campaignRow.locator('a[data-test="blocked-sms-link"]');
    await blockedSMSLink.click();

    const blocked = new BlockedPage(this.page);
    await blocked.expectLoaded();
    return blocked;
  }



  /**
   * Wait for send SMS response and verify it's successful.
   * Returns the response object.
   */
  async waitForSendResponse(timeout = 30_000) {
    const sendResponseP = this.page.waitForResponse(
      (r) => r.url().includes('/send/sms') && r.status() === 223,
      { timeout }
    );
    await this.clickSend();
    const sendResponse = await sendResponseP;
    expect(sendResponse.ok()).toBeTruthy();
    return sendResponse;
  }

  /**
   * Verify that time fields match expected timezone.
   * @param timezoneOffset - offset in minutes (e.g. 120 for UTC+2, -300 for UTC-5)
   * @param toleranceMinutes - allowed difference in minutes (default 2)
   */
  async expectTimesMatchTimezone(timezoneOffset: number, toleranceMinutes = 2): Promise<void> {
    await this.waitIdle();

    const expectedDate = this.getTimeInTimezone(timezoneOffset);
    const expectedTime = this.formatTimeHHMM(expectedDate);

    const startFromTime = await this.getStartFromTime();
    const startToTime = await this.getStartToTime();

    const tzLabel = `UTC${timezoneOffset >= 0 ? '+' : ''}${timezoneOffset / 60}`;

    expect(
      this.isTimeWithinTolerance(startFromTime, expectedTime, toleranceMinutes),
      `Start from time ${startFromTime} should be close to ${expectedTime} for ${tzLabel}`
    ).toBeTruthy();

    expect(
      this.isTimeWithinTolerance(startToTime, expectedTime, toleranceMinutes),
      `Start to time ${startToTime} should be close to ${expectedTime} for ${tzLabel}`
    ).toBeTruthy();

    const campaignNameTime = await this.getTimeFromCampaignName();
    if (campaignNameTime) {
      const campaignTimeHHMM = campaignNameTime.substring(0, 5);
      expect(
        this.isTimeWithinTolerance(campaignTimeHHMM, expectedTime, toleranceMinutes),
        `Campaign name time ${campaignTimeHHMM} should be close to ${expectedTime}`
      ).toBeTruthy();
    }
  }

  private getTimeInTimezone(timezoneOffsetMinutes: number): Date {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
    const localMs = utcMs + timezoneOffsetMinutes * 60 * 1000;
    return new Date(localMs);
  }

  private formatTimeHHMM(date: Date): string {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  private isTimeWithinTolerance(
    actualTime: string,
    expectedTime: string,
    toleranceMinutes: number
  ): boolean {
    const [actualH, actualM] = actualTime.split(':').map(Number);
    const [expectedH, expectedM] = expectedTime.split(':').map(Number);

    const actualTotalMinutes = actualH * 60 + actualM;
    const expectedTotalMinutes = expectedH * 60 + expectedM;

    let diff = Math.abs(actualTotalMinutes - expectedTotalMinutes);
    if (diff > 12 * 60) {
      diff = 24 * 60 - diff;
    }

    return diff <= toleranceMinutes;
  }

  async selectTemplate(optionName: string) {
    await this.page.locator('[data-test="template-select"]').click();
    const option = this.page.getByRole('option', { name: optionName });
    await option.waitFor({ state: 'visible' });
    await option.click();

  }

  async clickOnSendFromInput() {
    await this.datePickers.nth(1).click();
  }

  async clickOnSendToInput() {
    await this.page.waitForTimeout(2000);
    await this.datePickers.nth(2).click();
  }

  async addMHours(number: number) {
    for (let i = 0; i < number; i++) {
      await this.page.locator('button[aria-label="Next Hour"]').click();
    }
  }

  async addMinutes(number: number) {
    for (let i = 0; i < number; i++) {
      await this.page.locator('button[aria-label="Next Minute"]').click();
    }
  }

  async checkWithDuplicates() {
    const checkbox = this.page.locator('div[data-test="checkbox-input"] input');
    await checkbox.check();
  }

  async uncheckWithDuplicates() {
    const checkbox = this.page.locator('div[data-test="checkbox-input"] input');
    await checkbox.uncheck();
  }
}
