import type { Page } from '@playwright/test';

import { loginViaApiAndSetCookies } from './auth';
import { SmppPartsPage } from '../../pages/cabinet-new/Traffic/Responses/SmppPartsPage';

export async function openSmppPartsAsLoggedIn(page: Page): Promise<SmppPartsPage> {
  await loginViaApiAndSetCookies(page.context());

  const smppPartsPage = new SmppPartsPage(page);
  await smppPartsPage.open();
  await smppPartsPage.expectLoaded();
  await smppPartsPage.expectHasRows();

  return smppPartsPage;
}
