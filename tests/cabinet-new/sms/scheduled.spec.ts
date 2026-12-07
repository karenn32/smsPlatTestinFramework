import { test, expect } from '../../../fixtures/scheduled-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

import type { ScheduledPage } from '../../../pages/cabinet-new/SMS/ScheduledPage';
import { ddmmyyyyToYyyyMmDd, formatYYYYMMDD } from '../../../src/utils/date';

import {
  SeededSms,
  waitUntilRowWithCampaignVisible,
  selectCampaignInOverlay,
} from '../../../fixtures/helpers/scheduled';

test.describe('SMS / Scheduled @sms @scheduled', () => {
  let seeded: Record<string, SeededSms> = {};

  test.beforeAll(async ({ seedScheduled }) => {
    seeded = await seedScheduled();
  });

  test.afterAll(async ({ cleanScheduled }) => {
    await cleanScheduled();
  });

  async function waitForScheduledRows(
    scheduledPage: ScheduledPage,
    reapplyFilters: () => Promise<void>
  ) {
    await scheduledPage.waitForRows({
      min: 1,
      timeoutMs: 60_000,
      reapplyFilters,
    });
  }

  test('GATUM-110 Verify search by Sender @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(110);
    await scheduledPage.clickReset();
    await scheduledPage.setSender('Test sender');
    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.setSender('Test sender');
      await scheduledPage.clickSearch();
    });

    await scheduledPage.expectHasRows();

    await waitUntilRowWithCampaignVisible(page, seeded.sender.deliveryName);
  });

  test('GATUM-118 Verify search by Campaign @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(118);

    await scheduledPage.clickReset();

    await scheduledPage.campaignsSelect.click();
    await selectCampaignInOverlay(page, seeded.campaign.deliveryName);

    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.campaignsSelect.click();
      await selectCampaignInOverlay(page, seeded.campaign.deliveryName);
      await scheduledPage.clickSearch();
    });

    await waitUntilRowWithCampaignVisible(page, seeded.campaign.deliveryName);
    await scheduledPage.expectHasRows();
  });

  test('GATUM-119 Verify search by Phone @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(119);
    await scheduledPage.setPhone(seeded.phone.phone);
    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.setPhone(seeded.phone.phone);
      await scheduledPage.clickSearch();
    });

    await waitUntilRowWithCampaignVisible(page, seeded.phone.deliveryName);
    await scheduledPage.expectHasRows();
  });

  test('GATUM-120 Verify search by Put to turn date @sms @scheduled', async ({ scheduledPage }) => {
    qase.id(120);

    await scheduledPage.clickReset();

    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const range = `${formatYYYYMMDD(today)} - ${formatYYYYMMDD(tomorrow)}`;
    await scheduledPage.setPutToTurnDateRange(range);
    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.setPutToTurnDateRange(range);
      await scheduledPage.clickSearch();
    });

    await scheduledPage.expectHasRows();
  });

  test('GATUM-121 Verify search by SMS text @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(121);

    await scheduledPage.clickReset();

    const unique =
      seeded.smsText.text.split(' ').find((w) => w.startsWith('UNIQUE_CHUNK_')) ??
      seeded.smsText.text;

    await scheduledPage.setContent(unique);
    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.setContent(unique);
      await scheduledPage.clickSearch();
    });

    await waitUntilRowWithCampaignVisible(page, seeded.smsText.deliveryName);
    await scheduledPage.expectHasRows();
  });

  test('GATUM-122 Verify search by Scheduled time @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(122);

    await scheduledPage.clickReset();

    const ymd = ddmmyyyyToYyyyMmDd(seeded.campaign.dateStartDDMMYYYY);
    const range = `${ymd} - ${ymd}`;

    await scheduledPage.setScheduledDateRange(range);
    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.setScheduledDateRange(range);
      await scheduledPage.clickSearch();
    });

    await waitUntilRowWithCampaignVisible(page, seeded.campaign.deliveryName);
    await scheduledPage.expectHasRows();
  });

  test('GATUM-123 Verify search by Count SMS @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(123);

    await scheduledPage.clickReset();

    await scheduledPage.waitForRows({ min: 1, timeoutMs: 60_000 });
    await waitUntilRowWithCampaignVisible(page, seeded.count.deliveryName);

    const tbody = scheduledPage.tableBody;
    const row = tbody
      .locator('tr:not(.p-datatable-empty-message)', { hasText: seeded.count.deliveryName })
      .first();
    await expect(row).toBeVisible();

    const countCellText = (await row.locator('td').nth(7).innerText()).trim();
    expect(countCellText).not.toBe('');

    await scheduledPage.setSmsCount(countCellText);
    await scheduledPage.clickSearch();

    await waitForScheduledRows(scheduledPage, async () => {
      await scheduledPage.clickReset();
      await scheduledPage.setSmsCount(countCellText);
      await scheduledPage.clickSearch();
    });

    await waitUntilRowWithCampaignVisible(page, seeded.count.deliveryName);
    await scheduledPage.expectHasRows();
  });

  test('GATUM-112 Clear filter button @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(112);

    await scheduledPage.clickReset();

    await scheduledPage.setPhone(seeded.phone.phone);
    await scheduledPage.clickSearch();
    await waitUntilRowWithCampaignVisible(page, seeded.phone.deliveryName);

    await scheduledPage.clickReset();

    await scheduledPage.expectFiltersCleared();
    await scheduledPage.expectHasRows();
  });

  test('GATUM-124 Delete selected @sms @scheduled', async ({ scheduledPage, page }) => {
    qase.id(124);

    await scheduledPage.clickReset();

    await scheduledPage.waitForRows({ min: 1, timeoutMs: 60_000 });

    await waitUntilRowWithCampaignVisible(page, seeded.phone.deliveryName);

    // Remember the campaign name from the first row
    const firstRowText = await scheduledPage.tableBody
      .locator('tr:not(.p-datatable-empty-message)')
      .first()
      .innerText();
    const campaignName = firstRowText.split('\t')[1];

    await scheduledPage.selectRow(0);
    await scheduledPage.clickDeleteSelectedButtonAndConfirm();

    // Wait until the row with this campaign name is gone
    await expect
      .poll(async () => {
        const bodyText = await scheduledPage.tableBody.innerText();
        return !bodyText.includes(campaignName);
      })
      .toBeTruthy();

    await scheduledPage.expectHasRows();
  });

  test('GATUM-125 Delete all @sms @scheduled', async ({ scheduledPage }) => {
    qase.id(125);

    await scheduledPage.clickReset();
    await scheduledPage.waitForRows({ min: 1, timeoutMs: 60_000 });
    await scheduledPage.clickDeleteAllButtonAndConfirm();
    await scheduledPage.expectEmptyState();
  });
});
