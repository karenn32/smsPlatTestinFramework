import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from '../../common/BasePage';

export class DatabasesCreatePage extends BasePage {
  // Roots
  readonly pageRoot: Locator;
  readonly mainFieldsRoot: Locator;
  readonly pageTitle: Locator;

  // Main fields
  readonly nameContainer: Locator;
  readonly nameInput: Locator;
  readonly nameErrorMessage: Locator;

  readonly timeContainer: Locator;
  readonly timeInput: Locator;
  readonly timeIcon: Locator;

  readonly languageContainer: Locator;
  readonly languageSelectLabel: Locator;
  readonly languageDropdown: Locator;

  readonly senderSelect: Locator;
  readonly senderSelectLabel: Locator;

  readonly localTimeCheckboxInput: Locator;
  readonly birthdayCheckboxInput: Locator;

  // Message
  readonly messageTextarea: Locator;

  // Variables / info
  readonly variablesAccordionHeader: Locator;
  readonly variablesContent: Locator;
  readonly encodingBadge: Locator;
  readonly smsPartsBadge: Locator;
  readonly charsUsedBadge: Locator;
  readonly charsInSmsBadge: Locator;

  readonly charsPreviewRoot: Locator;

  // Actions
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageRoot = this.getByDataTest('groups-create-form');
    this.mainFieldsRoot = this.pageRoot.locator('[data-test="group-form-main-fields"]');
    this.pageTitle = this.getByDataTest('page-title');
    this.nameContainer = this.mainFieldsRoot.locator('[data-test="group-form-name-input"]');
    this.nameInput = this.nameContainer.locator('input[data-test="input-text"]');
    this.nameErrorMessage = this.nameContainer.locator(
      '[data-test="input-layout-error-message-0"]'
    );

    this.timeContainer = this.mainFieldsRoot.locator('[data-test="group-form-birthday-time"]');
    this.timeInput = this.timeContainer.locator('[data-test="date-picker-input"] input');
    this.timeIcon = this.timeContainer.locator('[data-test="date-picker-icon"]');

    this.languageContainer = this.mainFieldsRoot.locator(
      '[data-test="group-form-language-select"]'
    );
    this.languageSelectLabel = this.languageContainer.locator(
      '[data-test="select-input"] .p-select-label'
    );
    this.languageDropdown = this.languageContainer.locator(
      '[data-test="select-input"] .p-select-dropdown'
    );

    this.senderSelect = this.mainFieldsRoot.locator('.p-select').nth(1);
    this.senderSelectLabel = this.senderSelect.locator('.p-select-label');

    this.localTimeCheckboxInput = this.mainFieldsRoot.locator(
      '[data-test="group-form-local-time-checkbox"] input[type="checkbox"]'
    );
    this.birthdayCheckboxInput = this.mainFieldsRoot.locator(
      '[data-test="group-form-birthday-checkbox"] input[type="checkbox"]'
    );

    this.messageTextarea = this.pageRoot.locator('[data-test="textarea-input"], #birthTextInput');

    this.variablesAccordionHeader = this.pageRoot.locator(
      '[data-test="accordion-header-variables"]'
    );
    this.variablesContent = this.getByDataTest('accordion-content-variables');

    this.encodingBadge = this.pageRoot.locator('[data-test="group-form-encoding-badge"]');
    this.smsPartsBadge = this.pageRoot.locator('[data-test="group-form-sms-parts-badge"]');
    this.charsUsedBadge = this.pageRoot.locator('[data-test="group-form-chars-used-badge"]');
    this.charsInSmsBadge = this.pageRoot.locator('[data-test="group-form-chars-in-sms-badge"]');

    this.charsPreviewRoot = this.pageRoot.locator('[data-test="group-form-single-sms-chars"]');

    this.saveButton = this.pageRoot.locator('[data-test="group-form-save-button"]');
    this.cancelButton = this.pageRoot.locator('[data-test="group-form-cancel-button"]');
  }

  async expectLoaded(): Promise<void> {
    await test.step('Verify database create form is loaded', async () => {
      await expect(this.pageRoot).toBeVisible();
      await expect(this.nameInput).toBeVisible();
      await expect(this.messageTextarea).toBeVisible();
    });
  }

  // ===== Field actions =====
  async fillName(value: string): Promise<void> {
    await test.step(`Fill database name: ${value}`, async () => {
      await this.nameInput.fill(value);
    });
  }

  async getNameErrorText(): Promise<string> {
    return test.step('Get database name error text', async () => {
      if ((await this.nameErrorMessage.count()) === 0) return '';
      return (await this.nameErrorMessage.innerText()).trim();
    });
  }

  async expectNameError(text: string): Promise<void> {
    await test.step(`Verify database name error: ${text}`, async () => {
      await expect(this.nameErrorMessage).toBeVisible();
      await expect(this.nameErrorMessage).toHaveText(text);
    });
  }

  async expectPageTitleText(text: string): Promise<void> {
    await test.step(`Verify database form title: ${text}`, async () => {
      await expect(this.pageTitle).toHaveText(text);
    });
  }

  async setTime(value: string): Promise<void> {
    await test.step(`Set database birthday time: ${value}`, async () => {
      await this.timeInput.fill('');
      await this.timeInput.type(value);
    });
  }

  async openLanguageDropdown(): Promise<void> {
    await test.step('Open database language dropdown', async () => {
      await this.languageSelectLabel.click();
      await expect(this.languageDropdown).toBeVisible();
    });
  }

  async selectLanguageByLabel(label: string): Promise<void> {
    await test.step(`Select database language: ${label}`, async () => {
      await this.openLanguageDropdown();
      const option = this.languageDropdown.locator(`text="${label}"`);
      await expect(option).toBeVisible();
      await option.click();
    });
  }

  async fillSender(value: string): Promise<void> {
    await test.step(`Select sender: ${value}`, async () => {
      await expect(this.senderSelect).toBeVisible();
      await this.senderSelect.click();

      const overlay = this.page.locator('.p-select-overlay:visible');
      await overlay.waitFor({ state: 'visible' });

      const options = overlay.locator('[role="option"]');
      await expect
        .poll(
          async () => {
            const texts = await options.allInnerTexts();
            return texts.some((text: string) => text.trim() !== 'No results found');
          },
          { timeout: 15_000 }
        )
        .toBeTruthy();

      const filterInput = overlay.locator('.p-select-filter');
      await filterInput.fill('');
      await filterInput.pressSequentially(value, { delay: 25 });
      const option = overlay.locator('[role="option"]', { hasText: value }).first();
      await expect(option).toBeVisible();
      await option.click();
      await expect(overlay).toBeHidden();
    });
  }

  async setLocalTimeCheckbox(checked: boolean): Promise<void> {
    await test.step(`Set local time checkbox to ${checked}`, async () => {
      const isChecked = await this.localTimeCheckboxInput.isChecked();
      if (isChecked !== checked) {
        await this.localTimeCheckboxInput.setChecked(checked, { force: true });
      }
    });
  }

  async setBirthdayCheckbox(checked: boolean): Promise<void> {
    await test.step(`Set birthday checkbox to ${checked}`, async () => {
      const isChecked = await this.birthdayCheckboxInput.isChecked();
      if (isChecked !== checked) {
        await this.birthdayCheckboxInput.setChecked(checked, { force: true });
      }
    });
  }

  async setMessage(value: string): Promise<void> {
    await test.step('Fill database birthday message', async () => {
      await this.messageTextarea.fill(value);
    });
  }

  async expandVariablesAccordion(): Promise<void> {
    await test.step('Expand database variables accordion', async () => {
      await this.variablesAccordionHeader.waitFor({ state: 'visible' });

      const expanded = await this.variablesAccordionHeader.getAttribute('aria-expanded');
      if (expanded !== 'true') {
        await this.variablesAccordionHeader.scrollIntoViewIfNeeded();
        await this.variablesAccordionHeader.click();
        await expect(this.variablesContent).toBeVisible();
        await expect(this.variablesContent).toHaveAttribute('data-p-active', 'true');
      }
    });
  }

  async selectVariablesByNames(names: string[]): Promise<void> {
    await test.step(`Select database variables: ${names.join(', ')}`, async () => {
      await this.expandVariablesAccordion();
      const container = this.page.locator('[data-test="accordion-content-variables"]');

      for (const name of names) {
        const variableButton = container.locator('[data-test="accordion-button-variable"]', {
          hasText: name,
        });
        await expect(variableButton).toBeVisible();
        await variableButton.click();
      }
    });
  }

  async selectFirstVariable(): Promise<void> {
    await test.step('Select first database variable', async () => {
      await this.expandVariablesAccordion();
      const firstVar = this.variablesContent
        .locator('[data-test="accordion-button-variable"]')
        .first();
      if ((await firstVar.count()) === 0) return;
      await expect(firstVar).toBeVisible();
      await firstVar.click();
    });
  }

  // ===== Info getters =====
  async getEncoding(): Promise<string> {
    return test.step('Get database message encoding', async () => {
      return (await this.encodingBadge.innerText()).trim();
    });
  }

  async getSmsParts(): Promise<string> {
    return test.step('Get database SMS parts count', async () => {
      return (await this.smsPartsBadge.innerText()).trim();
    });
  }

  async getCharsUsed(): Promise<string> {
    return test.step('Get database chars used count', async () => {
      return (await this.charsUsedBadge.innerText()).trim();
    });
  }

  async getCharsInSms(): Promise<string> {
    return test.step('Get database chars in SMS count', async () => {
      return (await this.charsInSmsBadge.innerText()).trim();
    });
  }

  async getCharsPreviewText(): Promise<string> {
    return test.step('Get database chars preview text', async () => {
      return (await this.charsPreviewRoot.innerText()).trim();
    });
  }

  // ===== Actions =====
  async clickSave(): Promise<void> {
    await test.step('Click database form save', async () => {
      await expect(this.saveButton).toBeVisible();
      await this.saveButton.click();
      await this.waitIdle();
    });
  }

  async clickCancel(): Promise<void> {
    await test.step('Click database form cancel', async () => {
      await this.cancelButton.click();
    });
  }
}
