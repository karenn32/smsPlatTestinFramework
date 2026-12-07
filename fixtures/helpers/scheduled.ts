import { expect, type Page } from '@playwright/test';

export type SeededSms = {
  deliveryName: string;
  phone: string;
  text: string;
  dateStartDDMMYYYY: string;
  timeStart: string;
};

export async function waitUntilRowWithCampaignVisible(page: Page, deliveryName: string) {
  await expect
    .poll(
      async () => {
        const bodyText = await page.locator('[data-test="schedule-table-tbody"]').innerText();
        return bodyText.includes(deliveryName);
      },
      { timeout: 60_000, intervals: [500, 1000, 1500, 2000] }
    )
    .toBeTruthy();
}

export async function selectCampaignInOverlay(page: Page, name: string) {
  const overlay = page.locator('.p-multiselect-overlay:visible');
  await expect(overlay).toBeVisible();

  const search = overlay.locator('input.p-multiselect-filter');
  if (await search.count()) {
    await search.fill(name);
  }

  const option = overlay
    .locator('li.p-multiselect-option, [role="option"]', { hasText: name })
    .first();
  await expect(option).toBeVisible();
  await option.click();

  await page.keyboard.press('Escape');
}
