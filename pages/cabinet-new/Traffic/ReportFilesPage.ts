import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../common/BasePage';


export class ReportFilesPage extends BasePage {

  readonly card: Locator;
  readonly tableRoot: Locator;

  constructor(page: Page) {
    super(page);
    this.card = this.getByDataTest('report-files-card');
    this.tableRoot = this.getByDataTest('report-files-table-root');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.card).toBeVisible();
    await expect(this.tableRoot).toBeVisible();
  }

  async verifyDownloadReportBtnVisible(visible = true) { //TODO
    // const l = this.getByDataTest('download-report-button').first();
    // if (visible) {
    //   await expect(l).toBeVisible();
    // } else {
    //   await expect(l).not.toBeVisible();
    // }
  }
}
