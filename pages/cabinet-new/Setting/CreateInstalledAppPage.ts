import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';
import { webBaseUrl } from '../../../config';

export class CreateInstalledAppPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;

  // ====== FORM ======
  readonly formCard: Locator;

  // ====== STATUS ======
  readonly statusSelect: Locator;
  readonly statusLabel: Locator;
  readonly generateTokenButton: Locator;

  // ====== APP SELECTS ======
  readonly categorySelect: Locator;
  readonly appSelect: Locator;

  // ====== OPTIONS ======
  readonly option1Textarea: Locator;
  readonly option2Textarea: Locator;
  readonly option3Textarea: Locator;
  readonly option4Textarea: Locator;
  readonly option5Textarea: Locator;
  readonly option6Textarea: Locator;
  readonly option7Textarea: Locator;
  readonly option8Textarea: Locator;

  // ====== BUTTONS ======
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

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

    this.formCard = this.getByDataTest('form-create-market-place');

    this.statusSelect = this.getByDataTest('status-select');
    this.statusLabel = this.getByDataTest('status-label');
    this.generateTokenButton = this.getByDataTest('button-generate-token');

    this.categorySelect = this.getByDataTest('category-select');
    this.appSelect = this.getByDataTest('app-select');

    this.option1Textarea = this.getByDataTest('option-textarea-1');
    this.option2Textarea = this.getByDataTest('option-textarea-2');
    this.option3Textarea = this.getByDataTest('option-textarea-3');
    this.option4Textarea = this.getByDataTest('option-textarea-4');
    this.option5Textarea = this.getByDataTest('option-textarea-5');
    this.option6Textarea = this.getByDataTest('option-textarea-6');
    this.option7Textarea = this.getByDataTest('option-textarea-7');
    this.option8Textarea = this.getByDataTest('option-textarea-8');

    this.saveButton = this.getByDataTest('button-save');
    this.cancelButton = this.getByDataTest('button-cancel');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open(appId: number | string) {
    await this.goto(`${webBaseUrl}/setting/market-place/applications/create?id_app=${appId}`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/market-place\/applications\/create/, {
      timeout: 30_000,
    });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('Create Marketplace');
    await expect(this.formCard).toBeVisible();
    await expect(this.statusSelect).toBeVisible();
    await expect(this.saveButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  // ====== STATUS ======

  async selectStatus(status: string) {
    await this.statusSelect.click();
    const overlay = this.page.locator('.p-select-overlay');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]', { hasText: status }).click();
  }

  async getSelectedStatus() {
    return (await this.statusSelect.locator('.p-select-label').innerText()).trim();
  }

  // ====== CATEGORY & APP ======

  async selectCategory(category: string) {
    await this.categorySelect.click();
    const overlay = this.page.locator('.p-select-overlay');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]', { hasText: category }).click();
  }

  async getSelectedCategory() {
    return (await this.categorySelect.locator('.p-select-label').innerText()).trim();
  }

  async selectApp(app: string) {
    await this.appSelect.click();
    const overlay = this.page.locator('.p-select-overlay');
    await overlay.waitFor({ state: 'visible' });
    await overlay.locator('[role="option"]', { hasText: app }).click();
  }

  async getSelectedApp() {
    return (await this.appSelect.locator('.p-select-label').innerText()).trim();
  }

  // ====== OPTIONS ======

  async fillOption(num: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, value: string) {
    const textarea = this.getByDataTest(`option-textarea-${num}`);
    await textarea.fill(value);
  }

  async getOptionValue(num: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8) {
    const textarea = this.getByDataTest(`option-textarea-${num}`);
    return (await textarea.inputValue()).trim();
  }

  // ====== ACTIONS ======

  async clickSave() {
    await this.saveButton.click();
    await this.waitIdle();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async clickGenerateToken() {
    await this.generateTokenButton.click();
  }
}
