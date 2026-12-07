import type { Page } from '@playwright/test';
import { loginViaApiAndSetCookies } from './auth';
import { StateSmppPage } from '../../pages/cabinet-new/Traffic/Responses/StateSmppPage';

export async function openStateSmppAsLoggedIn(page: Page): Promise<StateSmppPage> {
  await loginViaApiAndSetCookies(page.context());

  const stateSmppPage = new StateSmppPage(page);
  await stateSmppPage.open();
  await stateSmppPage.expectLoaded();
  await stateSmppPage.expectHasRows();

  return stateSmppPage;
}
