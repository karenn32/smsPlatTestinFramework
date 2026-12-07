import { test, expect } from '../../../fixtures/waiting-sms-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';
import {
  SeededWaitingSms,
  waitUntilRowWithCampaignVisible,
  selectCampaignInOverlay,
} from '../../../fixtures/helpers/waiting';

test.describe('Traffic / Waiting SMS @traffic @waiting', () => {
  // seeded records
  let seeded: Record<string, SeededWaitingSms> = {};

  test.beforeAll(async ({ seedWaitingSms }) => {
    seeded = await seedWaitingSms();
  });

  test.afterAll(async ({ cleanWaitingSms }) => {
    await cleanWaitingSms();
  });

  test('GATUM-236 Verify empty state message', async ({
    waitingPage,
    cleanWaitingSms,
    seedWaitingSms,
  }) => {
    qase.id(236);

    // Delete all records first
    await cleanWaitingSms();
    await waitingPage.reloadAndWaitTable();

    // Verify empty state message is visible
    await expect(waitingPage.emptyStateMessage).toBeVisible();
    await expect(waitingPage.emptyStateMessage).toContainText('No records here yet');

    // Restore data for other tests
    seeded = await seedWaitingSms();
  });

  test('GATUM-237 Verify column sorting by ID', async ({ waitingPage }) => {
    qase.id(237);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.sortById();
    await waitingPage.expectSortedByIdAsc();
    await waitingPage.sortById();
    await waitingPage.expectSortedByIdDesc();
  });

  test('GATUM-245 Verify column sorting by Campaign', async ({ waitingPage }) => {
    qase.id(245);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.sortByCampaign();
    await waitingPage.expectSortedByCampaignAsc();
    await waitingPage.sortByCampaign();
    await waitingPage.expectSortedByCampaignDesc();
  });

  test('GATUM-239 Verify column sorting by Sender', async ({ waitingPage }) => {
    qase.id(239);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.sortBySender();
    await waitingPage.expectSortedBySenderAsc();
    await waitingPage.sortBySender();
    await waitingPage.expectSortedBySenderDesc();
  });

  test('GATUM-243 Verify column sorting by Phone', async ({ waitingPage }) => {
    qase.id(243);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.sortByPhone();
    await waitingPage.expectSortedByPhoneAsc();
    await waitingPage.sortByPhone();
    await waitingPage.expectSortedByPhoneDesc();
  });

  test.skip('GATUM-244 Verify column sorting by Time of addition to queue', async ({
    waitingPage,
  }) => {
    qase.id(244);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.sortByTimePutTurn();
    await waitingPage.expectSortedByTimePutTurnAsc();
    await waitingPage.sortByTimePutTurn();
    await waitingPage.expectSortedByTimePutTurnDesc();
  });

  test('GATUM-238 Verify column sorting by Text SMS', async ({ waitingPage }) => {
    qase.id(238);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.sortByTextSms();
    await waitingPage.expectSortedByTextSmsAsc();
    await waitingPage.sortByTextSms();
    await waitingPage.expectSortedByTextSmsDesc();
  });

  test('GATUM-241 Verify table pagination', async ({ waitingPage }) => {
    qase.id(241);

    await waitingPage.resetAndEnsureRows();
    await waitingPage.goNextPageIfPossible();
  });

  test('GATUM-242 Clear filter button', async ({ waitingPage }) => {
    qase.id(242);

    // Set some filters
    await waitingPage.setSmsId('12345');
    await waitingPage.setSender('WaitingTest');
    await waitingPage.clickSearch();

    // Click Reset button
    await waitingPage.clickReset();

    await waitingPage.expectFiltersCleared();
  });

  test('GATUM-247 Verify search by ID', async ({ waitingPage }) => {
    qase.id(247);

    await waitingPage.resetAndEnsureRows();
    const firstId = await waitingPage.getFirstRowId();

    // Search by this ID
    await waitingPage.setSmsId(firstId);
    await waitingPage.clickSearch();

    await waitingPage.expectHasRows();

    // Verify the ID is in the results
    const resultId = await waitingPage.getFirstRowId();
    expect(resultId).toContain(firstId);
  });

  test('GATUM-251 Verify search by SMS campaign', async ({ page, waitingPage }) => {
    qase.id(251);

    await waitingPage.clickReset();
    await waitingPage.reloadAndWaitTable();

    // Open campaign filter
    await waitingPage.campaignFilter.click();
    await selectCampaignInOverlay(page, seeded.campaign.deliveryName);

    await waitingPage.clickSearch();

    await waitUntilRowWithCampaignVisible(page, seeded.campaign.deliveryName);
    await waitingPage.expectHasRows();
  });

  test('GATUM-240 Verify search by Sender', async ({ waitingPage }) => {
    qase.id(240);

    await waitingPage.resetAndEnsureRows();

    // Set sender filter
    await waitingPage.setSender('Test');
    await waitingPage.clickSearch();

    await waitingPage.expectHasRows();

    const senderText = await waitingPage.getFirstRowSender();
    expect(senderText).toContain('Test');
  });

  test('GATUM-248 Verify search by Phone', async ({ waitingPage }) => {
    qase.id(248);

    await waitingPage.resetAndEnsureRows();

    // Search by phone
    await waitingPage.setPhone(seeded.phone.phone);
    await waitingPage.clickSearch();

    await waitingPage.expectHasRows();

    const phoneText = await waitingPage.getFirstRowPhone();
    expect(phoneText).toContain(seeded.phone.phone);
  });

  test('GATUM-249 Verify search by Date', async ({ waitingPage }) => {
    qase.id(249);

    await waitingPage.resetAndEnsureRows();

    await waitingPage.setDateFromTodayViaDatepicker();
    await waitingPage.clickSearch();

    await waitingPage.expectHasRows();
  });

  test('GATUM-250 Verify search by Text SMS', async ({ waitingPage }) => {
    qase.id(250);

    await waitingPage.resetAndEnsureRows();

    // Extract unique chunk from seeded text
    const textParts = seeded.smsText.text.split(' ');
    const uniqueChunk = textParts.find((part) => part.startsWith('UNIQUE_TEXT_')) || '';

    await waitingPage.setTextSms(uniqueChunk);
    await waitingPage.clickSearch();

    await waitingPage.expectHasRows();

    const textSmsContent = await waitingPage.getFirstRowTextSms();
    expect(textSmsContent).toContain(uniqueChunk);
  });

  test('GATUM-252 Resend all', async ({ waitingPage }) => {
    qase.id(252);

    await waitingPage.resetAndEnsureRows();

    await waitingPage.resendAllAndWaitSuccess();
  });

  test('GATUM-255 Delete selected', async ({ waitingPage }) => {
    qase.id(255);

    await waitingPage.clickReset();
    await waitingPage.reloadUntilHasRows();

    await waitingPage.selectRow(0);

    await waitingPage.clickDeleteSelected();

    await waitingPage.confirmDeleteSelected();

    await waitingPage.expectSuccessFlashAlert();
  });
});
