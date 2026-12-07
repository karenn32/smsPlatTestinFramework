import type { Page } from '@playwright/test';
import { loginViaApiAndSetCookies } from './auth';
import { DlrsApiPage } from '../../pages/cabinet-new/Traffic/Responses/DlrsApiPage';

export async function openDlrsApiAsLoggedIn(page: Page): Promise<DlrsApiPage> {
  await loginViaApiAndSetCookies(page.context());

  const dlrsApiPage = new DlrsApiPage(page);
  await dlrsApiPage.open();
  await dlrsApiPage.expectLoaded();
  await dlrsApiPage.expectHasRows();

  return dlrsApiPage;
}
