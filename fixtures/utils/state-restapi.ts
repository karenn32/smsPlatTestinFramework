import type { Page } from '@playwright/test';
import { loginViaApiAndSetCookies } from './auth';
import { StateRestapiPage } from '../../pages/cabinet-new/Traffic/Responses/StateRestapiPage';

export async function openStateRestapiAsLoggedIn(page: Page): Promise<StateRestapiPage> {
  await loginViaApiAndSetCookies(page.context());

  const stateRestapiPage = new StateRestapiPage(page);
  await stateRestapiPage.open();
  await stateRestapiPage.expectLoaded();
  await stateRestapiPage.expectHasRows();

  return stateRestapiPage;
}
