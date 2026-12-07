import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../common/BasePage';

export class ViewInstalledAppPage extends BasePage {
  // ====== LAYOUT ======
  readonly layoutMain: Locator;
  readonly generalData: Locator;
  readonly contentRoot: Locator;

  // ====== HEADER ======
  readonly breadcrumbs: Locator;
  readonly titleSection: Locator;
  readonly pageTitle: Locator;

  // ====== CARD ======
  readonly viewCard: Locator;
  readonly viewTable: Locator;
  readonly viewTableBody: Locator;

  // ====== VIEW VALUES ======
  readonly levelAccessValue: Locator;
  readonly statusValue: Locator;
  readonly commandValue: Locator;
  readonly option1Value: Locator;
  readonly option2Value: Locator;
  readonly option3Value: Locator;
  readonly option4Value: Locator;
  readonly option5Value: Locator;
  readonly option6Value: Locator;
  readonly option7Value: Locator;
  readonly option8Value: Locator;
  readonly createdAtValue: Locator;

  // ====== BUTTONS ======
  readonly editButton: Locator;
  readonly deleteButton: Locator;

  // ====== DELETE CONFIRM DIALOG ======
  readonly deleteConfirmDialog: Locator;
  readonly confirmDeleteButton: Locator;
  readonly cancelDeleteButton: Locator;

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

    this.viewCard = this.getByDataTest('view-page-card');
    this.viewTable = this.getByDataTest('view-table');
    this.viewTableBody = this.getByDataTest('view-table-body');

    this.levelAccessValue = this.getByDataTest('view-table-value-level_access');
    this.statusValue = this.getByDataTest('view-table-value-status');
    this.commandValue = this.getByDataTest('view-table-value-command');
    this.option1Value = this.getByDataTest('view-table-value-option1');
    this.option2Value = this.getByDataTest('view-table-value-option2');
    this.option3Value = this.getByDataTest('view-table-value-option3');
    this.option4Value = this.getByDataTest('view-table-value-option4');
    this.option5Value = this.getByDataTest('view-table-value-option5');
    this.option6Value = this.getByDataTest('view-table-value-option6');
    this.option7Value = this.getByDataTest('view-table-value-option7');
    this.option8Value = this.getByDataTest('view-table-value-option8');
    this.createdAtValue = this.getByDataTest('view-table-value-created_at');

    this.editButton = this.getByDataTest('button-update');
    this.deleteButton = this.getByDataTest('button-delete');

    this.deleteConfirmDialog = this.page.locator('.p-confirmdialog');
    this.confirmDeleteButton = this.deleteConfirmDialog.locator('.p-confirmdialog-accept-button');
    this.cancelDeleteButton = this.deleteConfirmDialog.locator('.p-confirmdialog-reject-button');

    this.footer = this.getByDataTest('footer-component');
    this.version = this.getByDataTest('version');
  }

  async open(id: number | string) {
    await this.goto(`/setting/market-place/installed/view/${id}`);
  }

  async expectLoaded() {
    await this.page.waitForURL(/\/setting\/market-place\/installed\/view\/\d+/, {
      timeout: 30_000,
    });
    await expect(this.layoutMain).toBeVisible();
    await expect(this.pageTitle).toHaveText('View Marketplace');
    await expect(this.viewCard).toBeVisible();
    await expect(this.editButton).toBeVisible();
    await expect(this.deleteButton).toBeVisible();
  }

  // ====== DATA ACCESS ======

  async getStatus() {
    return (await this.statusValue.innerText()).trim();
  }

  async getCommand() {
    return (await this.commandValue.innerText()).trim();
  }

  async getLevelAccess() {
    return (await this.levelAccessValue.innerText()).trim();
  }

  async getCreatedAt() {
    return (await this.createdAtValue.innerText()).trim();
  }

  // ====== ACTIONS ======

  async clickEdit() {
    await this.editButton.click();
  }

  async clickDelete() {
    await this.deleteButton.click();
  }

  async confirmDelete() {
    await expect(this.confirmDeleteButton).toBeVisible();
    await this.confirmDeleteButton.click();
    await this.waitIdle();
  }

  async cancelDelete() {
    await this.cancelDeleteButton.click();
  }
}
